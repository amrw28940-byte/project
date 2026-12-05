import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { DISPLAY_PHONE, LOCATIONS, MAIN_NAV, SERVICES, SOCIALS, whatsappLink } from "@/lib/nav";

const SOCIAL_ICONS = { whatsapp: FaWhatsapp, facebook: FaFacebookF, linkedin: FaLinkedinIn };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.06] bg-night-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* الهوية */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="استوديو عمرو سالم — الرئيسية">
              <span className="relative block size-12 overflow-hidden rounded-full bg-white ring-2 ring-brand-400/40">
                <Image src="/brand/mark.webp" alt="" width={48} height={48} sizes="48px" className="size-full object-cover" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold">عمرو سالم</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300/80" dir="ltr">
                  Amr Salem Digital Studio
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
              استوديو لتصميم وتطوير المواقع والمتاجر الإلكترونية بـ Next.js وWordPress وShopify، مع تأسيس SEO احترافي
              يضع موقعك في مقدمة نتائج البحث — منذ 2016.
            </p>
            <ul className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.key];
                return (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-brand-400/50 hover:text-brand-300"
                    >
                      <Icon aria-hidden className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* الخدمات */}
          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="mb-5 text-sm font-semibold text-white">
              الخدمات
            </h2>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <Link href={s.href} className="text-sm text-muted transition hover:text-brand-300">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* الدول والمدن */}
          <nav aria-labelledby="footer-markets" className="lg:col-span-3">
            <h2 id="footer-markets" className="mb-5 text-sm font-semibold text-white">
              تصميم مواقع في مصر والخليج
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {LOCATIONS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    title={`شركة تصميم مواقع الكترونية في ${l.name}`}
                    className="text-sm text-muted transition hover:text-brand-300"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* الاستوديو */}
          <nav aria-labelledby="footer-studio" className="lg:col-span-2">
            <h2 id="footer-studio" className="mb-5 text-sm font-semibold text-white">
              الاستوديو
            </h2>
            <ul className="flex flex-col gap-3">
              {MAIN_NAV.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition hover:text-brand-300">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-muted transition hover:text-brand-300"
                  dir="ltr"
                >
                  {DISPLAY_PHONE}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-subtle sm:flex-row">
          <p>© {year} استوديو عمرو سالم الرقمي. جميع الحقوق محفوظة.</p>
          <p className="font-mono" dir="ltr">
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
