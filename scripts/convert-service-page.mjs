import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import ts from "typescript";

const [, , name, dir, clientFile, href, breadcrumb] = process.argv;
if (!name || !dir || !clientFile || !href) {
  console.error("usage: node scripts/convert-service-page.mjs <name> <dir> <ClientFile.tsx> <href> [breadcrumb]");
  process.exit(1);
}

const run = (script, ...args) => execFileSync(process.execPath, [script, ...args], { stdio: "inherit" });
const pagePath = path.join(dir, "page.tsx");
const faqPath = path.join(dir, "faqs.ts");
const clientPath = path.join(dir, clientFile);
const tmpT = path.join(process.env.TEMP || ".", `${name}-t.json`);
if (fs.existsSync(tmpT)) fs.unlinkSync(tmpT);

const pageSrc = fs.readFileSync(pagePath, "utf8");
const sf = ts.createSourceFile(pagePath, pageSrc, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const STUBS = { SITE_NAME: "Amr Salem Studio", SITE_URL: "https://amrsalm.com", ORG_ID: "ORG", PERSON_ID: "PERSON", FAQS: [] };
const evalObject = (node) => {
  const code = node.getText(sf).replace(/organizationNode\(\)/g, "null").replace(/personNode\([^)]*\)/g, "null");
  return Function(...Object.keys(STUBS), `return (${code});`)(...Object.values(STUBS));
};

let metadata = null;
let service = null;
const visit = (node) => {
  if (ts.isVariableDeclaration(node) && node.name.getText(sf) === "metadata" && node.initializer) metadata = evalObject(node.initializer);
  if (ts.isObjectLiteralExpression(node)) {
    const typeProp = node.properties.find((p) => ts.isPropertyAssignment(p) && /^["']?@type["']?$/.test(p.name.getText(sf)));
    if (typeProp && /^["']Service["']$/.test(typeProp.initializer.getText(sf)) && !service) service = evalObject(node);
  }
  ts.forEachChild(node, visit);
};
visit(sf);
if (!metadata) throw new Error("metadata not found");

const faqSrc = fs.readFileSync(faqPath, "utf8").replace(/^export const FAQS[^=]*=\s*/m, "").replace(/;\s*$/, "");
const faq = Function(`return (${faqSrc});`)();

const offers = service?.hasOfferCatalog?.itemListElement?.map((o) => o.itemOffered?.name ?? o.name).filter(Boolean) ?? [];
const meta = {
  title: metadata.title?.absolute ?? metadata.title,
  description: metadata.description,
  keywords: metadata.keywords ?? [],
  ogTitle: metadata.openGraph?.title ?? metadata.title,
  ogDescription: metadata.openGraph?.description ?? metadata.description,
  schemaName: service?.name ?? metadata.title,
  schemaDescription: service?.description ?? metadata.description,
  ...(service?.serviceType ? { schemaServiceType: service.serviceType } : {}),
  ...(service?.hasOfferCatalog?.name ? { offerCatalog: service.hasOfferCatalog.name } : {}),
  ...(offers.length ? { offers } : {}),
  breadcrumb: breadcrumb ?? metadata.title,
};

run("scripts/extract-page-text.mjs", clientPath, tmpT);
run("scripts/restyle-dark.mjs", clientPath);
run("scripts/wire-page.mjs", clientPath);
const t = JSON.parse(fs.readFileSync(tmpT, "utf8"));

fs.mkdirSync(`content/pages/${name}`, { recursive: true });
fs.writeFileSync(`content/pages/${name}/ar.json`, JSON.stringify({ meta, faq, t }, null, 2) + "\n");

const component = clientFile.replace(/\.tsx$/, "");
const routeType = `/[locale]${dir.replace(/^app\/\[locale\]/, "").replace(/\\/g, "/")}`;
fs.writeFileSync(
  pagePath,
  `import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { contentMetadata, contentStaticParams, serviceJsonLd } from "@/lib/content-page";
import { loadPageContent } from "@/lib/page-content";
import ${component} from "./${component}";

const PAGE = "${name}";
const HREF = "${href}";

export const dynamicParams = false;
export function generateStaticParams() {
  return contentStaticParams(HREF);
}

export async function generateMetadata({ params }: PageProps<"${routeType}">): Promise<Metadata> {
  return contentMetadata(PAGE, HREF, (await params).locale as Locale);
}

export default async function Page({ params }: PageProps<"${routeType}">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [content, tn, th] = await Promise.all([loadPageContent(PAGE, locale), getTranslations("Nav"), getTranslations("Hero")]);
  return (
    <>
      <JsonLd data={serviceJsonLd(content, HREF, locale, tn("home"))} />
      <${component}
        c={content.t}
        faq={content.faq}
        contactHref={localizedPath(locale, "/contact")}
        portraitAlt={content.meta.portraitAlt ?? th("portraitAlt")}
      />
    </>
  );
}
`
);
fs.unlinkSync(faqPath);
const checks = [meta.title, meta.description, meta.ogTitle].filter((v) => !v || !pageSrc.includes(v));
console.log(`${name}: meta ok=${!checks.length}, faq=${faq.length}, t=${Object.keys(t).length}, offers=${offers.length}`);
