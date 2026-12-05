"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpLeft, ChevronDown, Menu, X } from "lucide-react";
import { CONSULT_MESSAGE, LOCATIONS, MAIN_NAV, SERVICES, whatsappLink } from "@/lib/nav";
import { ServiceIcon } from "./ServiceIcon";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  // اقفل القوائم لما الصفحة تتغير
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const servicesActive = pathname.startsWith("/services");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/[0.08] bg-night-950/90 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl"
          : "border-b border-white/[0.05] bg-night-950/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* الشعار */}
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="استوديو عمرو سالم — الصفحة الرئيسية">
          <span className="relative block size-10 overflow-hidden rounded-full bg-white ring-2 ring-brand-400/40 transition group-hover:ring-brand-400">
            <Image src="/brand/mark.webp" alt="" width={40} height={40} sizes="40px" className="size-full object-cover" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold text-white">عمرو سالم</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-300/80" dir="ltr">
              Digital Studio
            </span>
          </span>
        </Link>

        {/* التنقل — ديسكتوب */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${pathname === "/" ? "text-white" : "text-white/70 hover:text-white"}`}
          >
            الرئيسية
          </Link>

          <div ref={servicesRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((v) => !v)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
                servicesActive || servicesOpen ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              الخدمات
              <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              id="services-menu"
              hidden={!servicesOpen}
              className="absolute left-1/2 top-full mt-3 w-[min(760px,90vw)] -translate-x-1/2 rounded-3xl border border-white/10 bg-night-900/95 p-3 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] backdrop-blur-2xl"
            >
              <div className="grid grid-cols-[1.6fr_1fr] gap-3">
                <ul className="grid grid-cols-2 gap-1">
                  {SERVICES.map((s) => (
                    <li key={s.key}>
                      <Link
                        href={s.href}
                        className="group flex gap-3 rounded-2xl p-3 transition hover:bg-white/[0.05]"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-300 transition group-hover:border-brand-400/40 group-hover:text-brand-200">
                          <ServiceIcon k={s.key} className="size-5" />
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="text-sm font-semibold text-white">{s.name}</span>
                          <span className="line-clamp-2 text-xs leading-5 text-muted">{s.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle" dir="ltr">
                      Markets
                    </p>
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                      {LOCATIONS.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="text-sm text-white/75 transition hover:text-brand-300">
                            {l.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={whatsappLink(CONSULT_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-brand-200"
                  >
                    استشارة مجانية
                    <ArrowUpLeft aria-hidden className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {MAIN_NAV.slice(1).map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${active ? "text-white" : "text-white/70 hover:text-white"}`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(CONSULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full bg-brand-400 px-5 text-sm font-semibold text-night-950 shadow-[0_8px_30px_-8px_rgb(52_211_153/0.7)] transition hover:bg-brand-300 sm:inline-flex"
          >
            احجز استشارة مجانية
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-white/[0.06] bg-night-950 px-5 pb-10 pt-6 lg:hidden"
      >
        <nav aria-label="قائمة الموبايل" className="flex flex-col gap-8">
          <ul className="flex flex-col">
            {MAIN_NAV.map((item) => (
              <li key={item.href} className="border-b border-white/[0.06]">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-xl font-semibold text-white"
                >
                  {item.name}
                  <ArrowUpLeft aria-hidden className="size-5 text-white/30" />
                </Link>
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-3 text-xs font-medium text-subtle">الخدمات</p>
            <ul className="grid grid-cols-2 gap-2">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <Link
                    href={s.href}
                    className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3 text-sm font-medium text-white/85"
                  >
                    <ServiceIcon k={s.key} className="size-4 shrink-0 text-brand-300" />
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={whatsappLink(CONSULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-13 items-center justify-center rounded-full bg-brand-400 text-base font-semibold text-night-950"
          >
            احجز استشارة مجانية
          </a>
        </nav>
      </div>
    </header>
  );
}
