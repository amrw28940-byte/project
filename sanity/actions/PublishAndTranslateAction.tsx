import { useToast } from "@sanity/ui/toast";
import { useClient, type DocumentActionComponent, type DocumentActionProps, type SanityClient } from "sanity";
import { apiVersion } from "../env";
import { TRANSLATION_LOCALES, isArabicPost, publishedId, requestTranslation } from "../lib/translateRequest";

type Toast = ReturnType<typeof useToast>;

const PUBLISH_TIMEOUT = 60000;
const jobs = new Map<string, { again: boolean }>();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault();

async function waitForPublish(client: SanityClient, id: string, previousRevision?: string) {
  const deadline = Date.now() + PUBLISH_TIMEOUT;
  while (Date.now() < deadline) {
    await wait(1000);
    const doc = await client.getDocument(id).catch(() => undefined);
    if (doc && doc._rev !== previousRevision) return true;
  }
  return false;
}

async function translateAll(client: SanityClient, id: string, toast: Toast) {
  const running = jobs.get(id);
  if (running) {
    running.again = true;
    return;
  }
  const job = { again: false };
  jobs.set(id, job);
  window.addEventListener("beforeunload", warnBeforeLeaving);
  const toastId = `translate-${id}`;
  try {
    let failed: string[] = [];
    do {
      job.again = false;
      failed = [];
      for (const [index, locale] of TRANSLATION_LOCALES.entries()) {
        toast.push({
          id: toastId,
          status: "info",
          title: `جاري الترجمة والنشر: ${locale.title} (${index + 1}/${TRANSLATION_LOCALES.length})`,
          description: "سيب الصفحة مفتوحة لحد ما تخلص",
          duration: 120000,
        });
        try {
          await requestTranslation(client, id, locale.id).catch(async () => {
            await wait(3000);
            return requestTranslation(client, id, locale.id);
          });
        } catch (error) {
          failed.push(`${locale.title}: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
    } while (job.again);
    toast.push(
      failed.length
        ? {
            id: toastId,
            status: "error",
            title: `في ${failed.length} لغات ماتترجمتش`,
            description: `${failed.join(" · ")}. جرب من زرار "ترجم المقال"`,
            duration: 60000,
            closable: true,
          }
        : { id: toastId, status: "success", title: "المقال اتترجم واتنشر بكل اللغات", duration: 10000, closable: true }
    );
  } finally {
    jobs.delete(id);
    if (!jobs.size) window.removeEventListener("beforeunload", warnBeforeLeaving);
  }
}

// Google shows about 70 characters of an H1 and 155 of a meta description, and a
// repeated H2 or an image with no alt is a defect a crawl reports on every page it
// touches. The six articles published on 19 Dec went out in seven languages with all
// four, so the check now sits in front of the publish button instead of after it.
const TITLE_MAX = 70;
const DESCRIPTION_MAX = 155;

function findSeoIssues(doc: Record<string, any> | null): string[] {
  if (!doc) return [];
  const issues: string[] = [];
  const title = String(doc.title ?? "").trim();
  if (title.length > TITLE_MAX) issues.push(`عنوان المقال ${title.length} حرف، والحد ${TITLE_MAX}`);

  const description = String(doc.seoDescription || doc.excerpt || "").trim();
  if (description.length > DESCRIPTION_MAX)
    issues.push(`وصف السيو ${description.length} حرف، والحد ${DESCRIPTION_MAX}`);

  const seen = new Set<string>();
  for (const block of Array.isArray(doc.body) ? doc.body : []) {
    if (block?._type === "image" && !String(block.alt ?? "").trim()) issues.push("صورة داخل المقال بدون نص بديل");
    if (block?._type !== "block" || block.style !== "h2") continue;
    const text = (Array.isArray(block.children) ? block.children : [])
      .map((child: any) => String(child?.text ?? ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) continue;
    if (text.length > TITLE_MAX) issues.push(`عنوان فرعي ${text.length} حرف: ${text.slice(0, 40)}…`);
    const key = text.toLowerCase();
    if (seen.has(key)) issues.push(`عنوان فرعي مكرر: ${text.slice(0, 40)}…`);
    seen.add(key);
  }
  return issues;
}

export function createPublishAndTranslateAction(publishAction: DocumentActionComponent): DocumentActionComponent {
  const PublishAndTranslateAction: DocumentActionComponent = (props: DocumentActionProps) => {
    const client = useClient({ apiVersion });
    const toast = useToast();
    const original = publishAction(props);
    const doc = (props.draft ?? props.published) as { language?: string } | null;
    if (!original?.onHandle || props.release || props.version || !isArabicPost(doc)) return original;

    return {
      ...original,
      onHandle: () => {
        const issues = findSeoIssues(doc as Record<string, any> | null);
        if (issues.length) {
          toast.push({
            id: `seo-block-${props.id}`,
            status: "error",
            title: "المقال مش هيتنشر: فيه حاجات لازم تتظبط الأول",
            description: issues.join(" · "),
            duration: 30000,
            closable: true,
          });
          return;
        }
        const id = publishedId(props.id);
        const previousRevision = props.published?._rev;
        original.onHandle?.();
        void waitForPublish(client, id, previousRevision).then((published) => {
          if (published) return translateAll(client, id, toast);
        });
      },
    };
  };
  PublishAndTranslateAction.action = publishAction.action;
  PublishAndTranslateAction.displayName = "PublishAndTranslateAction";
  return PublishAndTranslateAction;
}
