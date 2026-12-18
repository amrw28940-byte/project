import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronDown, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { setRequestLocale } from "next-intl/server";
import { AREAS, COUNTRIES, REGIONS, areaBySlug, areaPath, areaSegment, findArea, type Area } from "@/content/areas";
import { PRICES } from "@/lib/pricing";
import { absoluteUrl } from "@/lib/site";
import { ORG_ID, WEBSITE_ID, breadcrumbNode, organizationNode } from "@/lib/schema";
import { whatsappLink } from "@/lib/nav";
import { ButtonLink, Container, Eyebrow, ForwardArrow, SectionHeading } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import Tilt3D from "@/components/Tilt3D";
import LocalShowcase from "@/components/LocalShowcase";
import Process from "@/components/home/Process";
import Contact from "@/components/Contact";
import FloatingSocials from "@/components/FloatingSocials";

export const dynamicParams = false;
export function generateStaticParams() {
  return AREAS.map((a) => ({ locale: "ar", area: areaSegment(a) }));
}

const titleOf = (a: Area) => `شركة تصميم مواقع الكترونية في ${a.name}`;

function sharedFaq(a: Area) {
  const p = PRICES.ar;
  const country = REGIONS[a.region].country;
  const local = a.region === "alex";
  const abroad = country !== "eg";
  return [
    {
      q: `كم سعر تصميم موقع الكتروني في ${a.name}؟`,
      a: `أسعارنا ثابتة ومعلنة بالدولار الأمريكي لكل عملائنا في ${a.name}: الباقة الأساسية بـ $${p.basic} (حتى 3 صفحات وتسليم خلال 3–5 أيام)، وباقة الأعمال بـ $${p.business} (حتى 7 صفحات مع لوحة تحكم وتسليم خلال 7–10 أيام)، والباقة المتقدمة أو المتجر الإلكتروني بـ $${p.advanced} (تسليم خلال 12–18 يوماً).`,
    },
    {
      q: local ? `هل يمكن مقابلتكم وجهاً لوجه في ${a.name}؟` : `هل لديكم مكتب في ${a.name}؟`,
      a: local
        ? `مقر استوديو عمرو سالم في الإسكندرية، لذلك يمكننا ترتيب مقابلة مع عملائنا في ${a.name} عند الحاجة، وتتم معظم المتابعة أونلاين عبر واتساب ومكالمات الفيديو لتوفير وقتك.`
        : abroad
          ? `لا، مقرنا في الإسكندرية بمصر، ونخدم عملاءنا في ${a.name} و${COUNTRIES[country].name} أونلاين بالكامل عبر واتساب ومكالمات الفيديو في أوقات تناسب يوم عملك، وتتعامل مباشرة مع المطور الذي يصمم موقعك من أول مكالمة حتى الإطلاق والدعم.`
          : `لا، مقرنا في الإسكندرية ونخدم عملاءنا في ${a.name} أونلاين بالكامل عبر واتساب ومكالمات الفيديو، وتتعامل مباشرة مع المطور الذي يصمم موقعك من أول مكالمة حتى الإطلاق والدعم.`,
    },
    {
      q: `هل يظهر موقعي في خرائط جوجل لعملاء ${a.name}؟`,
      a: `نعم. نجهز ملف النشاط التجاري على Google Business Profile ونربطه بالموقع، ونضيف البيانات المنظمة (Schema) للعنوان ومنطقة الخدمة، ونكتب محتوى الصفحات بالكلمات التي يبحث بها عملاء ${a.name} فعلاً.`,
    },
  ];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[area]">): Promise<Metadata> {
  const { locale, area: segment } = await params;
  const a = locale === "ar" ? findArea(segment) : undefined;
  if (!a) return {};
  const path = areaPath(a);
  const title = a.metaTitle ?? (titleOf(a).length <= 46 ? `${titleOf(a)} | عمرو سالم` : titleOf(a));
  return {
    title: { absolute: title },
    description: a.lead,
    keywords: [
      titleOf(a),
      `تصميم مواقع ${a.name}`,
      `شركة برمجة مواقع في ${a.name}`,
      `تصميم متجر الكتروني ${a.name}`,
      `شركة سيو في ${a.name}`,
      `أسعار تصميم المواقع في ${a.name}`,
    ],
    alternates: { canonical: path },
    openGraph: { title, description: a.lead, url: path, locale: "ar_SA", type: "website" },
  };
}

export default async function AreaPage({ params }: PageProps<"/[locale]/[area]">) {
  const { locale, area: segment } = await params;
  const a = locale === "ar" ? findArea(segment) : undefined;
  if (!a) notFound();
  setRequestLocale(locale);

  const region = REGIONS[a.region];
  const country = COUNTRIES[region.country];
  const url = absoluteUrl(areaPath(a));
  const faq = [...a.faq, ...sharedFaq(a)];
  const nearby = a.nearby.map(areaBySlug).filter((x): x is Area => Boolean(x));
  const message = `مرحباً م. عمرو، أرغب في تصميم موقع إلكتروني لنشاطي في ${a.name}.`;
  const place = a.nameEn.endsWith(country.nameEn) ? a.nameEn : `${a.nameEn}, ${country.nameEn}`;
  const crumbs = [
    { name: "الرئيسية", path: "/ar" },
    { name: `تصميم مواقع في ${country.name}`, path: country.path },
    ...(region.parentPath !== country.path ? [{ name: `تصميم مواقع في ${region.parentName}`, path: region.parentPath }] : []),
    { name: a.name, path: areaPath(a) },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: titleOf(a),
        description: a.lead,
        inLanguage: "ar",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `تصميم مواقع الكترونية في ${a.name}`,
        serviceType: "Web design and development",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Place", name: place },
        offers: (["basic", "business", "advanced"] as const).map((k) => ({
          "@type": "Offer",
          price: PRICES.ar[k],
          priceCurrency: PRICES.ar.currency,
          url: `${url}#pricing`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbNode(crumbs),
    ],
  };

  return (
    <div className="bg-night-950 text-white">
      <JsonLd data={jsonLd} />

      <section className="grain relative isolate overflow-hidden pb-20 pt-[68px]">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div aria-hidden className="absolute -top-48 start-1/4 -z-10 size-[42rem] bg-[radial-gradient(closest-side,rgb(16_185_129/0.16),transparent)]" />
        <Container className="grid items-end gap-10 pt-16 sm:pt-24 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="flex flex-col items-start gap-7">
            <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-subtle">
              {crumbs.slice(0, -1).map((c) => (
                <span key={c.path} className="flex items-center gap-2">
                  <Link href={c.path} className="hover:text-white">{c.name}</Link>
                  <span aria-hidden>/</span>
                </span>
              ))}
              <span className="text-white/70">{a.name}</span>
            </nav>
            <Eyebrow>{region.label}</Eyebrow>
            <h1 className="text-[2.3rem] font-bold leading-[1.15] tracking-tight text-balance sm:text-6xl">
              شركة تصميم مواقع الكترونية في <span className="text-gradient">{a.name}</span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{a.lead}</p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={whatsappLink(message)} external size="lg">
                <FaWhatsapp aria-hidden className="size-5" />
                اطلب عرض سعر لموقعك
              </ButtonLink>
              <ButtonLink href="#pricing" variant="ghost" size="lg">
                الأسعار والباقات
                <ForwardArrow />
              </ButtonLink>
            </div>
          </div>
          <Tilt3D className="relative mx-auto hidden h-[560px] w-[205px] sm:block lg:h-[600px] lg:w-[220px]" max={8}>
            <div aria-hidden className="absolute -inset-x-24 bottom-0 top-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(52_211_153/0.28),transparent)] [transform:translateZ(-60px)]" />
            <div aria-hidden className="absolute -inset-x-16 bottom-6 h-10 rounded-[100%] border border-brand-400/30 [transform:rotateX(70deg)_translateZ(-10px)]" />
            <Image
              src="/amr/amr-standing.webp"
              alt={`م. عمرو سالم - تصميم مواقع في ${a.name}`}
              fill
              sizes="230px"
              className="object-contain object-bottom drop-shadow-[0_25px_35px_rgb(0_0_0/0.55)] [transform:translateZ(40px)]"
            />
          </Tilt3D>
        </Container>
      </section>

      <section aria-labelledby="market-title" className="py-16 sm:py-20">
        <Container className="max-w-5xl">
          <SectionHeading id="market-title" title={`لماذا يحتاج نشاطك في ${a.name} إلى موقع مختلف؟`} />
          <div className="mt-8 grid gap-6 text-base leading-8 text-white/80 sm:text-lg sm:leading-9 lg:grid-cols-2">
            {a.intro.map((p) => (
              <p key={p} className="reveal">{p}</p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="sectors-title" className="bg-night-900 py-20 sm:py-28">
        <Container>
          <SectionHeading id="sectors-title" title={`مواقع مصممة لأنشطة ${a.name}`} lead={`لكل نشاط في ${a.name} عميل مختلف وطريقة بحث مختلفة، وعلى ذلك نبني هيكل الموقع ومحتواه.`} />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {a.sectors.map((s, i) => (
              <li key={s.title} className="reveal flex gap-5 rounded-card border border-white/[0.08] bg-night-950/60 p-7">
                <span className="font-mono text-sm text-brand-300/80" dir="ltr">0{i + 1}</span>
                <div>
                  <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm leading-7 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="why-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="why-title" title={`لماذا تختار استوديو عمرو سالم لموقعك في ${a.name}؟`} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "سرعة تحميل أقل من ثانيتين", text: `نبني بـ Next.js وووردبريس محسّن، فيفتح موقعك بسرعة على هواتف عملائك في ${a.name}، والسرعة عامل أساسي في ترتيب جوجل ونسبة الشراء.` },
              { title: "SEO محلي من أول سطر كود", text: `هيكل صفحات وعناوين وبيانات منظمة وربط بخرائط جوجل، لتظهر عندما يبحث أحد عن خدمتك في ${a.name} والمناطق المحيطة.` },
              { title: `دفع وشحن جاهزان لـ${country.market}`, text: `ربط مع ${country.payments}، وشركات الشحن مثل ${country.shipping}، لتستقبل الطلبات وتحصّل المدفوعات بسهولة.` },
            ].map((w) => (
              <li key={w.title} className="reveal rounded-card border border-white/[0.08] bg-white/[0.02] p-7">
                <h3 className="mb-3 text-lg font-semibold">{w.title}</h3>
                <p className="text-sm leading-7 text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="local-title" className="bg-night-900 py-20 sm:py-24">
        <Container className="max-w-5xl">
          <SectionHeading
            id="local-title"
            title={`خطة تصدر بحث جوجل في ${a.name}`}
            lead={`يكتب عميلك "${a.name}" أو اسم الشارع أو المَعلم القريب منه في البحث، لذلك نستهدف هذه المناطق والمعالم في محتوى الموقع وملف خرائط جوجل:`}
          />
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {a.landmarks.map((l) => (
              <li key={l} className="flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm text-white/80">
                <MapPin aria-hidden className="size-4 text-brand-300" />
                {l}
              </li>
            ))}
          </ul>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "بحث الكلمات المحلية", text: `نحدد الكلمات التي يستخدمها عملاء ${a.name} فعلاً، مثل "اسم الخدمة + ${a.name}"، ونبني عليها صفحات الموقع.` },
              { title: "خرائط جوجل والتقييمات", text: "نجهز ملف النشاط التجاري ونربطه بالموقع، ونضع لك طريقة بسيطة لطلب التقييمات من عملائك بعد كل عملية بيع." },
              { title: "محتوى وروابط محلية", text: `صفحات خدمات ومقالات تتناول احتياجات عملاء ${a.name}، مع تسجيل نشاطك في الأدلة المحلية الموثوقة.` },
            ].map((s, i) => (
              <li key={s.title} className="reveal rounded-card border border-white/[0.08] bg-night-950/60 p-6">
                <span className="font-mono text-sm text-brand-300/80" dir="ltr">0{i + 1}</span>
                <h3 className="mb-2 mt-2 font-semibold">{s.title}</h3>
                <p className="text-sm leading-7 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <LocalShowcase pricingHeading={`أسعار تصميم المواقع في ${a.name}`} />
      <Process />

      <section aria-labelledby="faq-title" className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeading id="faq-title" align="center" title={`أسئلة شائعة عن تصميم المواقع في ${a.name}`} />
          <div className="mt-10 flex flex-col gap-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 open:border-brand-400/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-brand-300 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="nearby-title" className="bg-night-900 py-16 sm:py-20">
        <Container>
          <SectionHeading id="nearby-title" title="نخدم أيضاً المناطق القريبة" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={areaPath(n)} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-night-950/60 p-4 text-sm font-medium transition-colors hover:border-brand-400/40">
                  <span>تصميم مواقع في {n.name}</span>
                  <ForwardArrow group="card" />
                </Link>
              </li>
            ))}
            <li>
              <Link href={region.parentPath} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-brand-400/30 bg-brand-400/[0.06] p-4 text-sm font-medium text-brand-200">
                <span>تصميم مواقع في {region.parentName}</span>
                <ForwardArrow group="card" />
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <Contact />
      <FloatingSocials />
    </div>
  );
}
