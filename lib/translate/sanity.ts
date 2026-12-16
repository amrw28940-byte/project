import { createClient, type SanityClient } from "@sanity/client";
import { randomUUID } from "node:crypto";
import { applySegments, extractSegments, toSlug, type PostDoc } from "./post";
import { translateSegments } from "./google";
import type { TargetLocale } from "./glossary";

export const SOURCE_LANGUAGE = "ar";
const METADATA_TYPE = "translation.metadata";

export function writeClient(token = process.env.SANITY_API_WRITE_TOKEN): SanityClient {
  if (!token) throw new Error("SANITY_API_WRITE_TOKEN is not set");
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "xcrcr109",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2025-01-01",
    token,
    useCdn: false,
    perspective: "raw",
  });
}

const publishedId = (id: string) => id.replace(/^drafts\./, "");
const newKey = () => randomUUID().replace(/-/g, "").slice(0, 12);

type Metadata = { _id: string; translations: { language: string; ref: string }[] } | null;

async function getMetadata(client: SanityClient, id: string): Promise<Metadata> {
  return client.fetch(
    `*[_type == $type && references($id)][0]{ _id, "translations": translations[]{ language, "ref": value._ref } }`,
    { type: METADATA_TYPE, id }
  );
}

async function getSource(client: SanityClient, id: string): Promise<{ doc: PostDoc; ids: string[] }> {
  const base = publishedId(id);
  const [draft, published] = await Promise.all([
    client.getDocument<PostDoc>(`drafts.${base}`),
    client.getDocument<PostDoc>(base),
  ]);
  const doc = published ?? draft;
  if (!doc || doc._type !== "post") throw new Error(`Post ${base} not found`);
  if (doc.language && doc.language !== SOURCE_LANGUAGE) throw new Error(`Post ${base} is a ${doc.language} translation, translate from the Arabic original`);
  const ids = [draft && `drafts.${base}`, published && base].filter((x): x is string => Boolean(x));
  return { doc: { ...doc, _id: base }, ids };
}

const currentSlug = (client: SanityClient, id: string) =>
  client.fetch<string | null>(`*[_id == $id][0].slug.current`, { id });

async function uniqueSlug(client: SanityClient, slug: string, locale: string, selfId: string) {
  const base = toSlug(slug) || `post-${newKey()}`;
  for (let i = 0; i < 20; i++) {
    const candidate = i ? `${base}-${i + 1}` : base;
    const taken = await client.fetch<number>(
      `count(*[_type == "post" && slug.current == $slug && language == $locale && !(_id in [$id, $draft])])`,
      { slug: candidate, locale, id: selfId, draft: `drafts.${selfId}` }
    );
    if (!taken) return candidate;
  }
  return `${base}-${newKey()}`;
}

async function mapReferences(client: SanityClient, doc: PostDoc, locale: string): Promise<PostDoc> {
  const refs = new Set<string>();
  doc.bottomRelatedPosts?.forEach((r) => refs.add(r._ref));
  doc.body?.forEach((b) => {
    if (b._type === "inlineRelatedPosts") (b.posts as { _ref: string }[] | undefined)?.forEach((r) => refs.add(r._ref));
  });
  if (!refs.size) return doc;

  const rows = await client.fetch<{ from: string; to: string }[]>(
    `*[_type == $type && count(translations[value._ref in $refs]) > 0]{
      "from": translations[value._ref in $refs][0].value._ref,
      "to": translations[language == $locale][0].value._ref
    }`,
    { type: METADATA_TYPE, refs: [...refs], locale }
  );
  const map = new Map(rows.filter((r) => r.to).map((r) => [r.from, r.to]));
  const remap = <T extends { _ref: string }>(list?: T[]) =>
    list?.filter((r) => map.has(r._ref)).map((r) => ({ ...r, _ref: map.get(r._ref)!, _weak: true }));

  return {
    ...doc,
    bottomRelatedPosts: remap(doc.bottomRelatedPosts),
    body: doc.body?.map((b) =>
      b._type === "inlineRelatedPosts" ? { ...b, posts: remap(b.posts as { _ref: string }[] | undefined) } : b
    ),
  };
}

function reference(language: string, ref: string) {
  return {
    language,
    _key: newKey(),
    _type: "internationalizedArrayReferenceValue",
    value: { _type: "reference", _ref: ref, _weak: true },
  };
}

export type LocaleResult =
  | { locale: TargetLocale; ok: true; documentId: string; slug: string; created: boolean; preview?: PostDoc }
  | { locale: TargetLocale; ok: false; error: string };

export async function translatePost(
  sourceId: string,
  locales: readonly TargetLocale[],
  options: { dryRun?: boolean; client?: SanityClient } = {}
): Promise<LocaleResult[]> {
  const client = options.client ?? writeClient();
  const { doc: source, ids: sourceIds } = await getSource(client, sourceId);
  if (!options.dryRun && !sourceIds.includes(source._id)) throw new Error("انشر المقال العربي الأول وبعدها ترجمه");
  const segments = extractSegments(source);
  const results: LocaleResult[] = [];

  for (const locale of locales) {
    try {
      const { slug, translated } = await translateSegments(locale, segments);
      const metadata = await getMetadata(client, source._id);
      const existing = metadata?.translations.find((t) => t.language === locale)?.ref;
      const targetId = existing ? publishedId(existing) : randomUUID();

      let doc = applySegments(source, translated, newKey);
      doc = await mapReferences(client, doc, locale);
      const image = source.localizedImages?.[locale];
      if (image?.asset) doc.mainImage = { ...image, alt: doc.mainImage?.alt ?? doc.title, title: doc.mainImage?.title };
      const finalSlug = options.dryRun ? toSlug(slug) : (await currentSlug(client, targetId)) ?? (await uniqueSlug(client, slug, locale, targetId));

      const rest = Object.fromEntries(
        Object.entries(doc).filter(([k]) => !["_rev", "_createdAt", "_updatedAt", "author", "categories", "localizedImages"].includes(k))
      ) as PostDoc;
      const post: PostDoc = {
        ...rest,
        publishedAt: source.publishedAt ?? source._createdAt,
        _id: targetId,
        _type: "post",
        language: locale,
        slug: { _type: "slug", current: finalSlug },
      };

      if (options.dryRun) {
        results.push({ locale, ok: true, documentId: post._id, slug: finalSlug, created: !existing, preview: post });
        continue;
      }

      const tx = client.transaction();
      if (!source.language) for (const id of sourceIds) tx.patch(id, (p) => p.setIfMissing({ language: SOURCE_LANGUAGE }));
      tx.createOrReplace(post);
      tx.delete(`drafts.${targetId}`);
      if (!existing) {
        const sourceRef = reference(SOURCE_LANGUAGE, source._id);
        const metadataId = metadata?._id ?? randomUUID();
        if (!metadata) tx.createIfNotExists({ _id: metadataId, _type: METADATA_TYPE, schemaTypes: ["post"], translations: [sourceRef] });
        tx.patch(metadataId, (p) =>
          p.setIfMissing({ translations: [sourceRef] }).insert("after", "translations[-1]", [reference(locale, targetId)])
        );
      }
      await tx.commit();

      results.push({ locale, ok: true, documentId: post._id, slug: finalSlug, created: !existing });
    } catch (error) {
      results.push({ locale, ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }

  return results;
}
