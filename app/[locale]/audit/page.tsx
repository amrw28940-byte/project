import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import AuditTool from "@/components/audit/AuditTool";
import { localizedPath } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";
import { breadcrumbNode, organizationNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const HREF = "/audit";
const TITLE = "فحص الموقع مجانًا: السيو والسرعة وجاهزية الذكاء الاصطناعي";
const DESCRIPTION =
  "اكتب رابط موقعك واحصل على تقرير عربي واضح في ثوانٍ: مشاكل السيو، سرعة الصفحة، وجاهزية المحتوى لمحركات البحث وللذكاء الاصطناعي. من غير تسجيل.";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "ar" }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/audit">): Promise<Metadata> {
  const { locale } = await params;
  const path = localizedPath(locale as Locale, HREF);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: path },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: path,
      type: "website",
      locale: "ar_SA",
    },
  };
}

export default async function AuditPage({ params }: PageProps<"/[locale]/audit">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const path = localizedPath(locale as Locale, HREF);
  const url = absoluteUrl(path);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: "فاحص الموقع",
        url,
        applicationCategory: "SEOApplication",
        operatingSystem: "Web",
        inLanguage: "ar",
        isAccessibleForFree: true,
        description: DESCRIPTION,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EGP" },
        provider: { "@id": `${absoluteUrl("/")}#organization` },
      },
      breadcrumbNode([
        { name: "الرئيسية", path: "/" },
        { name: "فاحص الموقع", path },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AuditTool locale={locale} contactHref={localizedPath(locale as Locale, "/contact")} />
    </>
  );
}
