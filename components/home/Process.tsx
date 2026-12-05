import { Compass, LifeBuoy, PenTool, Rocket, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container, SectionHeading } from "@/components/ui";

const ICONS = [Compass, Search, PenTool, Rocket, LifeBuoy];

export default function Process() {
  const t = useTranslations("Process");
  const steps = (t.raw("steps") as { title: string; text: string }[]).map((s, i) => ({ ...s, icon: ICONS[i] }));
  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden bg-night-900 py-24 text-white sm:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <Container className="relative">
        <SectionHeading
          id="process-title"
          align="center"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          lead={t("lead")}
        />

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-5 lg:gap-0">
          <div aria-hidden className="absolute inset-x-[10%] top-7 hidden h-px bg-gradient-to-l from-brand-400/0 via-brand-400/50 to-brand-400/0 lg:block" />
          {steps.map((s, i) => (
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
