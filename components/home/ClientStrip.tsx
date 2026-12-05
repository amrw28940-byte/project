import { PROJECTS } from "@/lib/nav";

/** شريط أسماء العملاء — النسخة التانية aria-hidden علشان قارئات الشاشة ما تكررش */
export default function ClientStrip() {
  const items = PROJECTS.map((p) => p.domain);

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-14 pe-14">
      {items.map((d) => (
        <li key={d} className="whitespace-nowrap font-mono text-sm tracking-wide text-white/40 transition hover:text-white/80">
          {d}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="عملاء وثقوا في الاستوديو" className="border-b border-white/[0.06] bg-night-950 py-9">
      <p className="mb-6 text-center text-xs font-medium text-subtle">علامات تجارية في مصر والخليج وثقت في الاستوديو</p>
      <div className="mask-fade-x overflow-hidden" dir="ltr">
        <div className="marquee-track flex w-max animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
