import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { useLocale, useTranslations } from "next-intl";
import { Container, Eyebrow } from "@/components/ui";
import { CALENDLY_URL, CONTACT_EMAIL, INTL_PHONE, TELEGRAM_URL, whatsappLink } from "@/lib/nav";
import { PACKAGES } from "@/lib/pricing";
import ContactForm from "./ContactForm";

export default function Contact({ id = "contact" }: { id?: string }) {
  const t = useTranslations("Contact");
  const tp = useTranslations("Pricing");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const showTelegram = Boolean(TELEGRAM_URL) && locale === "ru";

  const channels = [
    { icon: Mail, label: t("emailLabel"), value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: FaWhatsapp, label: t("whatsappLabel"), value: INTL_PHONE, href: whatsappLink(tc("consultMessage")), external: true },
    { icon: Phone, label: t("phoneLabel"), value: INTL_PHONE, href: `tel:${INTL_PHONE.replace(/\s/g, "")}` },
    ...(showTelegram ? [{ icon: FaTelegramPlane, label: t("telegramLabel"), value: TELEGRAM_URL.replace(/^https?:\/\//, ""), href: TELEGRAM_URL, external: true }] : []),
    ...(CALENDLY_URL ? [{ icon: CalendarDays, label: t("calendly"), value: CALENDLY_URL.replace(/^https?:\/\//, ""), href: CALENDLY_URL, external: true }] : []),
  ];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative bg-night-950 pb-24 pt-8 text-white sm:pb-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="reveal flex flex-col items-start gap-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id={`${id}-title`} className="text-3xl font-bold leading-[1.25] tracking-tight text-balance sm:text-4xl">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-base leading-8 text-muted">{t("lead")}</p>
          <div className="w-full">
            <p className="mb-3 text-xs font-medium text-subtle">{t("direct")}</p>
            <ul className="flex flex-col gap-2">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-brand-400/40"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                      <c.icon aria-hidden className="size-5" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs text-subtle">{c.label}</span>
                      <span className="truncate font-mono text-sm text-white" dir="ltr">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <MapPin aria-hidden className="size-4 text-brand-300" />
            {t("based")}
          </p>
        </div>
        <div className="reveal rounded-card border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
          <ContactForm
            labels={{
              name: t("name"),
              email: t("email"),
              pkg: t("pkg"),
              pkgNone: t("pkgNone"),
              message: t("message"),
              sendEmail: t("sendEmail"),
              sendWhatsapp: t("sendWhatsapp"),
              note: t("note"),
              subject: t.raw("subject") as string,
            }}
            packages={PACKAGES.map((k) => tp(`packages.${k}.name`))}
          />
        </div>
      </Container>
    </section>
  );
}
