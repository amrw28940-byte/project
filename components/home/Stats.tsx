import { Container } from "@/components/ui";
import CountUp from "./CountUp";

// أرقام موجودة بالفعل في محتوى الموقع (منذ 2016، +150 موقع ومتجر)
const STATS = [
  { to: 10, prefix: "+", label: "سنوات خبرة في هندسة الويب", note: "منذ 2016" },
  { to: 150, prefix: "+", label: "موقع ومتجر إلكتروني تم إطلاقه", note: "من الصفر للإطلاق" },
  { to: 6, prefix: "", label: "خدمات تخصصية متكاملة", note: "تصميم · تطوير · SEO" },
  { to: 4, prefix: "", label: "أسواق رئيسية", note: "مصر · السعودية · الإمارات · الكويت" },
];

export default function Stats() {
  return (
    <section aria-label="أرقام الاستوديو" className="relative bg-night-950 pb-24 pt-8 text-white sm:pb-32">
      <Container>
        <dl className="grid overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.02] sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`reveal relative flex flex-col gap-2 p-7 sm:p-8 ${i > 0 ? "border-t border-white/[0.08] sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-s sm:border-white/[0.08]" : ""
              } ${i >= 2 ? "sm:border-t sm:border-white/[0.08] lg:border-t-0" : ""} ${i === 2 ? "lg:border-s lg:border-white/[0.08]" : ""}`}
            >
              <dt className="order-2 text-sm font-medium text-white/85">{s.label}</dt>
              <dd className="order-1 font-mono text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                <CountUp to={s.to} prefix={s.prefix} />
              </dd>
              <dd className="order-3 text-xs text-subtle">{s.note}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
