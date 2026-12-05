import { ArrowLeft } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ButtonLink, Container } from "@/components/ui";
import { CONSULT_MESSAGE, DISPLAY_PHONE, whatsappLink } from "@/lib/nav";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative bg-night-950 pb-24 pt-8 text-white sm:pb-32">
      <Container>
        <div className="reveal grain relative overflow-hidden rounded-[2rem] border border-brand-400/20 bg-gradient-to-br from-night-800 via-night-900 to-night-950 px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
          <div aria-hidden className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(52_211_153/0.22),transparent)]" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
            <h2 id="cta-title" className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-5xl sm:leading-[1.2]">
              عندك مشروع؟ <span className="text-gradient">خلّينا نبنيه صح من أول مرة.</span>
            </h2>
            <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
              احكي لنا عن فكرتك، وهنرجع لك باستشارة مجانية وخطة واضحة تناسب أهدافك وميزانيتك.
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={whatsappLink(CONSULT_MESSAGE)} external size="lg">
                <FaWhatsapp aria-hidden className="size-5" />
                احجز استشارة مجانية
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" size="lg">
                صفحة التواصل
                <ArrowLeft aria-hidden className="size-4 transition-transform group-hover/btn:-translate-x-1" />
              </ButtonLink>
            </div>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-white/50 transition hover:text-brand-300" dir="ltr">
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
