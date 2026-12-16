export type SegmentKind = "text" | "rich" | "html";

export type Segment = { id: string; kind: SegmentKind; text: string };

type Span = { _type: "span"; _key: string; text: string; marks?: string[] };
type Block = { _type: string; _key: string; children?: Span[]; [k: string]: unknown };

export type PostDoc = {
  _id: string;
  _type: "post";
  language?: string;
  title?: string;
  slug?: { _type: "slug"; current: string };
  excerpt?: string;
  mainImage?: { alt?: string; title?: string; [k: string]: unknown };
  localizedImages?: Record<string, { asset?: unknown; [k: string]: unknown } | undefined>;
  htmlImagesGallery?: { _key: string; alt?: string; [k: string]: unknown }[];
  fullHtmlCode?: string;
  body?: Block[];
  bottomRelatedPosts?: { _key: string; _ref: string; _type: "reference"; [k: string]: unknown }[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  faqs?: { _key: string; question?: string; answer?: string; [k: string]: unknown }[];
  [k: string]: unknown;
};

const MARK_TAG = /<m(\d+)>([\s\S]*?)<\/m\1>/g;

export function encodeBlock(children: Span[]): string {
  return children.map((s, i) => (s.marks?.length ? `<m${i}>${s.text}</m${i}>` : s.text)).join("");
}

export function decodeBlock(text: string, original: Span[], newKey: () => string): Span[] {
  const spans: Span[] = [];
  const push = (t: string, marks: string[]) => {
    const clean = t.replace(/<\/?m\d+>/g, "");
    if (clean) spans.push({ _type: "span", _key: newKey(), text: clean, marks });
  };
  let last = 0;
  for (const m of text.matchAll(MARK_TAG)) {
    push(text.slice(last, m.index), []);
    const source = original[Number(m[1])];
    push(m[2], source?.marks ?? []);
    last = m.index! + m[0].length;
  }
  push(text.slice(last), []);
  return spans.length ? spans : [{ _type: "span", _key: newKey(), text: "", marks: [] }];
}

const has = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

export function extractSegments(doc: PostDoc): Segment[] {
  const out: Segment[] = [];
  const add = (id: string, kind: SegmentKind, text: unknown) => {
    if (has(text)) out.push({ id, kind, text });
  };

  add("title", "text", doc.title);
  add("excerpt", "text", doc.excerpt);
  add("mainImage.alt", "text", doc.mainImage?.alt);
  add("mainImage.title", "text", doc.mainImage?.title);
  add("seoTitle", "text", doc.seoTitle);
  add("seoDescription", "text", doc.seoDescription);
  doc.seoKeywords?.forEach((k, i) => add(`seoKeywords.${i}`, "text", k));
  doc.faqs?.forEach((f) => {
    add(`faqs.${f._key}.question`, "text", f.question);
    add(`faqs.${f._key}.answer`, "text", f.answer);
  });
  doc.htmlImagesGallery?.forEach((g) => add(`gallery.${g._key}.alt`, "text", g.alt));
  add("fullHtmlCode", "html", doc.fullHtmlCode);

  doc.body?.forEach((b) => {
    if (b._type === "block" && b.children?.length) add(`body.${b._key}.rich`, "rich", encodeBlock(b.children));
    else if (b._type === "image") {
      add(`body.${b._key}.alt`, "text", b.alt);
      add(`body.${b._key}.caption`, "text", b.caption);
    } else if (b._type === "customHtml") add(`body.${b._key}.html`, "html", b.html);
    else if (b._type === "inlineRelatedPosts") add(`body.${b._key}.sectionTitle`, "text", b.sectionTitle);
  });

  return out;
}

export function applySegments(
  doc: PostDoc,
  translated: Map<string, string>,
  newKey: () => string
): PostDoc {
  const t = (id: string, fallback: unknown) => (translated.has(id) ? translated.get(id)! : fallback);
  const copy: PostDoc = structuredClone(doc);

  copy.title = t("title", doc.title) as string | undefined;
  copy.excerpt = doc.excerpt && shorten(t("excerpt", doc.excerpt) as string, 250);
  if (copy.mainImage) {
    copy.mainImage.alt = t("mainImage.alt", doc.mainImage?.alt) as string | undefined;
    copy.mainImage.title = t("mainImage.title", doc.mainImage?.title) as string | undefined;
  }
  copy.seoTitle = t("seoTitle", doc.seoTitle) as string | undefined;
  copy.seoDescription = t("seoDescription", doc.seoDescription) as string | undefined;
  copy.seoKeywords = doc.seoKeywords?.map((k, i) => t(`seoKeywords.${i}`, k) as string);
  copy.faqs = doc.faqs?.map((f) => ({
    ...f,
    question: t(`faqs.${f._key}.question`, f.question) as string | undefined,
    answer: t(`faqs.${f._key}.answer`, f.answer) as string | undefined,
  }));
  copy.htmlImagesGallery = doc.htmlImagesGallery?.map((g) => ({ ...g, alt: t(`gallery.${g._key}.alt`, g.alt) as string | undefined }));
  copy.fullHtmlCode = t("fullHtmlCode", doc.fullHtmlCode) as string | undefined;

  copy.body = doc.body?.map((b) => {
    if (b._type === "block" && b.children?.length) {
      const id = `body.${b._key}.rich`;
      return translated.has(id) ? { ...b, children: decodeBlock(translated.get(id)!, b.children, newKey) } : b;
    }
    if (b._type === "image") return { ...b, alt: t(`body.${b._key}.alt`, b.alt), caption: t(`body.${b._key}.caption`, b.caption) };
    if (b._type === "customHtml") return { ...b, html: t(`body.${b._key}.html`, b.html) };
    if (b._type === "inlineRelatedPosts") return { ...b, sectionTitle: t(`body.${b._key}.sectionTitle`, b.sectionTitle) };
    return b;
  });

  return copy;
}

const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "j", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

export function shorten(input: string, max: number): string {
  if (input.length <= max) return input;
  return input.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:.]+$/, "") + "…";
}

export function toSlug(input: string): string {
  return input
    .replace(/[а-яё]/gi, (c) => CYRILLIC[c.toLowerCase()] ?? "")
    .replace(/['’]/g, " ")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .split("-")
    .slice(0, 10)
    .join("-")
    .slice(0, 96)
    .replace(/-+$/g, "");
}
