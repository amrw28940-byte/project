import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LOCALES, type Locale } from "@/i18n/routing";
import { i18nAlternates, localizedPath } from "@/i18n/seo";
import { CONTACT_EMAIL, INTL_PHONE, OWNER_CITY, OWNER_NAME } from "@/lib/nav";
import LegalPage from "@/components/LegalPage";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { WEBSITE_ID, breadcrumbNode } from "@/lib/schema";
import { GA_ID, GTM_ID } from "@/components/consent/state";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const GA = Boolean(GTM_ID || GA_ID);
const YM = Boolean(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID);

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const { alternates, openGraph } = i18nAlternates(locale, "/privacy");
  // The H1 is the full branded string, so the tab needs its own line: the leading segment
  // alone was under 30 characters and read as thin in a crawl. metaTitle says what the page
  // is and whose it is, and stays different from the H1.
  const metaTitle = t("metaTitle");
  return { title: metaTitle, description: t("metaDescription"), alternates, openGraph: { ...openGraph, title: metaTitle } };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const [t, tl] = await Promise.all([getTranslations("Privacy"), getTranslations("Legal")]);
  const sections = t.raw("sections") as { title: string; body: string; list?: string[] }[];
  const emailLink = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

  const tn = await getTranslations("Nav");
  const path = localizedPath(locale, "/privacy");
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
    <LegalPage title={t("title")} updated={t("updated")}>
      <JsonLd data={jsonLd} />
      <p>{t("intro")}</p>
      <section>
        <h2>{t("controllerTitle")}</h2>
        <p>
          {t("controllerText")}
          <br />
          {OWNER_NAME}, {OWNER_CITY}, {tl("country")}
          <br />
          {tl("email")}: {emailLink}
          <br />
          {tl("phone")}: <span dir="ltr">{INTL_PHONE}</span>
        </p>
      </section>
      {sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <p>{s.body}</p>
          {s.list ? (
            <ul>
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <section>
        <h2>{t("analyticsTitle")}</h2>
        {!GA && !YM ? <p>{t("analyticsNone")}</p> : null}
        {GA ? <p>{t("analyticsGa")}</p> : null}
        {YM ? <p>{t("analyticsYm")}</p> : null}
      </section>
      <section>
        <h2>{t("ads.title")}</h2>
        {(t.raw("ads.body") as string[]).map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>
          {t("ads.optOut")}{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer nofollow">{t("ads.optOutLink")}</a>.{" "}
          {t("ads.learn")}{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer nofollow">{t("ads.learnLink")}</a>.
        </p>
      </section>
      <section>
        <h2>{t("gsc.title")}</h2>
        {(t.raw("gsc.body") as string[]).map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>
      <section>
        <h2>{t("rightsTitle")}</h2>
        <p>{t("rights", { email: CONTACT_EMAIL })}</p>
      </section>
      <section>
        <h2>{t("retentionTitle")}</h2>
        <p>{t("retention")}</p>
      </section>
    </LegalPage>
  );
}
