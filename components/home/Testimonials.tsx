import { Quote } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

// الآراء الموجودة حالياً في الموقع — بدون إضافة أو تعديل
const TESTIMONIALS = [
  { name: "أحمد علي", role: "صاحب متجر إلكتروني", text: "تجربة رائعة! فريق محترف جداً، التصميم كان مذهلاً والنتائج تجاوزت توقعاتي." },
  { name: "سارة محمود", role: "مديرة تسويق", text: "احترافية في التعامل، سرعة في التنفيذ، ونتائج ملموسة في تحسين ترتيب موقعنا بـ SEO." },
  { name: "خالد إبراهيم", role: "مؤسس شركة ناشئة", text: "أفضل استثمار قمنا به لمشروعنا التقني، فريق لا يتوقف عن تقديم الأفكار المبتكرة." },
  { name: "نور يوسف", role: "مصممة أزياء", text: "المتجر الذي صمموه لنا زاد من مبيعاتنا بشكل ملحوظ في وقت قياسي جداً." },
  { name: "عمر كمال", role: "استشاري أعمال", text: "بساطة في التصميم وقوة في الأداء. Next.js جعلت موقعي سريعاً جداً." },
  { name: "ليلى حسن", role: "مدونة", text: "خدمة ما بعد البيع ممتازة، دائماً موجودين للمساعدة في أي استفسار أو تطوير." },
];

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="relative bg-night-950 py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container>
        <SectionHeading
          id="testimonials-title"
          align="center"
          eyebrow="آراء العملاء"
          title={
            <>
              ماذا يقول <span className="text-gradient">عملاؤنا</span>
            </>
          }
        />
        <ul className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} className="reveal mb-4 break-inside-avoid">
              <figure className="flex flex-col gap-6 rounded-card border border-white/[0.08] bg-white/[0.02] p-7 transition-colors duration-500 hover:border-brand-400/30">
                <Quote aria-hidden className="size-7 text-brand-400/70" />
                <blockquote className="text-base leading-8 text-white/90">{t.text}</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-white/[0.06] pt-5">
                  <span aria-hidden className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-400/30 to-tide-500/30 text-sm font-semibold">
                    {t.name.charAt(0)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{t.name}</span>
                    <span className="text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
