import { ChevronDown } from "lucide-react";

/**
 * قائمة أسئلة شائعة بـ <details> — بدون JavaScript، وكل الأسئلة والإجابات موجودة في الـ HTML
 * (مطلوب علشان FAQPage schema يكون مطابق للمحتوى الظاهر).
 */
export default function FaqList({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-title" className="border-b-4 border-emerald-500 bg-white px-4 py-24 md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 id="faq-title" className="mb-12 text-center text-3xl font-bold text-slate-900 md:text-5xl">
          {title}
        </h2>
        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border-2 border-emerald-500/70 bg-white shadow-sm open:border-emerald-600 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-bold text-slate-900 transition-colors hover:text-emerald-700 md:p-6 md:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown aria-hidden className="size-5 shrink-0 text-emerald-600 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="border-t border-emerald-100 px-5 pb-6 pt-4 leading-8 text-slate-700 md:px-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
