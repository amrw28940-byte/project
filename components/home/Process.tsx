import { Compass, LifeBuoy, PenTool, Rocket, Search } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

const STEPS = [
  {
    icon: Compass,
    title: "الاكتشاف والاستشارة",
    text: "نفهم نشاطك وعملاءك ومنافسيك، ونحدد أهداف واضحة للموقع قبل أي تصميم.",
  },
  {
    icon: Search,
    title: "الاستراتيجية والكلمات المفتاحية",
    text: "بحث كلمات مفتاحية وهيكلة صفحات تخدم السيو ورحلة العميل من أول زيارة لحد الشراء.",
  },
  {
    icon: PenTool,
    title: "التصميم وتجربة المستخدم",
    text: "واجهات حديثة متجاوبة مع الجوال، مبنية على هويتك ومصممة لرفع معدل التحويل.",
  },
  {
    icon: Rocket,
    title: "التطوير والإطلاق",
    text: "كود نظيف وسريع، ربط الدفع والشحن والتتبع، واختبار الأداء والسيو التقني قبل الإطلاق.",
  },
  {
    icon: LifeBuoy,
    title: "المتابعة والنمو",
    text: "تدريب على إدارة الموقع، ملكية كاملة 100% لك، ودعم فني مباشر وتحسين مستمر.",
  },
];

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden bg-night-900 py-24 text-white sm:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <Container className="relative">
        <SectionHeading
          id="process-title"
          align="center"
          eyebrow="طريقة الشغل"
          title={
            <>
              خطوات واضحة من الفكرة <span className="text-gradient">لحد الإطلاق</span>
            </>
          }
          lead="تعامل مباشر مع المطور بدون وسطاء، وشفافية كاملة في كل مرحلة."
        />

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-5 lg:gap-0">
          {/* الخط الواصل — ديسكتوب */}
          <div aria-hidden className="absolute inset-x-[10%] top-7 hidden h-px bg-gradient-to-l from-brand-400/0 via-brand-400/50 to-brand-400/0 lg:block" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal relative flex gap-5 lg:flex-col lg:items-center lg:px-4 lg:text-center">
              <div className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-brand-400/30 bg-night-900 text-brand-300 shadow-[0_0_30px_-8px_rgb(52_211_153/0.6)]">
                <s.icon aria-hidden className="size-6" strokeWidth={1.75} />
              </div>
              <div className="flex flex-col gap-2 pb-6 lg:pb-0">
                <span className="font-mono text-xs text-brand-300/70" dir="ltr">
                  0{i + 1}
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-7 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
