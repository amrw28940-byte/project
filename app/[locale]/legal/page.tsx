import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LOCALES, type Locale } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import { CONTACT_EMAIL, INTL_PHONE, OWNER_CITY, OWNER_NAME } from "@/lib/nav";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import LegalPage from "@/components/LegalPage";
import JsonLd from "@/components/JsonLd";
import { WEBSITE_ID, breadcrumbNode } from "@/lib/schema";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/legal">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Legal" });
  const { alternates, openGraph } = i18nAlternates(locale, "/legal");
  // The H1 is the full branded string, so the tab needs its own line: the leading segment
  // alone was under 30 characters and read as thin in a crawl. metaTitle says what the page
  // is and whose it is, and stays different from the H1.
  const metaTitle = t("metaTitle");
  return { title: metaTitle, description: t("metaDescription"), alternates, openGraph: { ...openGraph, title: metaTitle } };
}

export default async function LegalNoticePage({ params }: PageProps<"/[locale]/legal">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  const extra = t.raw("extra") as { title: string; body: string }[];

  const tn = await getTranslations("Nav");
  const path = localizedPath(locale, "/legal");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path), name: t("title"), inLanguage: locale, isPartOf: { "@id": WEBSITE_ID } },
      breadcrumbNode([
        { name: tn("home"), path: `/${locale}` },
        { name: t("title"), path },
      ]),
    ],
  };

  return (
    <LegalPage title={t("title")}>
      <JsonLd data={jsonLd} />
      <section>
        <h2>{t("provider")}</h2>
        <p>
          {OWNER_NAME} — {SITE_NAME}
          <br />
          {OWNER_CITY}, {t("country")}
        </p>
      </section>
      <section>
        <h2>{t("contact")}</h2>
        <p>
          {t("phone")}:{" "}
          <a href={`tel:${INTL_PHONE.replace(/\s/g, "")}`} dir="ltr">
            {INTL_PHONE}
          </a>
          <br />
          {t("email")}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
      {extra.map((e) => (
        <section key={e.title}>
          <h2>{e.title}</h2>
          <p>{e.body}</p>
        </section>
      ))}
      <section>
        <h2>{t("hosting")}</h2>
        <p dir="ltr" className="text-start">
          {t("hostingText")}
        </p>
      </section>
    </LegalPage>
  );
}
