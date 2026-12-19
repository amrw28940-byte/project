"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import PagePortrait from "@/components/PagePortrait";

import React, { useState } from "react";
import Link from "next/link";
import FloatingSocials from "@/components/FloatingSocials";
import {
  FaWhatsapp,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaCogs,
  FaCheckCircle,
  FaCommentDots,
  FaPaperPlane,
  FaShieldAlt,
  FaBolt,
  FaClock,
  FaGlobe,
  FaMapMarkerAlt,
  FaRocket,
  FaHandshake,
  FaHeadset,
  FaFileInvoiceDollar,
  FaChevronDown,
  FaArrowLeft,
  FaLaptopCode,
  FaShoppingCart,
  FaSearchDollar,
  FaVideo,
  FaBuilding,
  FaCheckDouble,
  FaAward,
  FaLock
} from "react-icons/fa";

export default function ContactClient({
  c,
  faq,
  contactHref,
  portraitAlt,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
}) {
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [country, setCountry] = useState<string>(c.t001);
  const [selectedService, setSelectedService] = useState<string>(c.t002);
  const [budgetRange, setBudgetRange] = useState<string>(c.t003);
  const [startTimeline, setStartTimeline] = useState<string>(c.t004);
  const [projectNotes, setProjectNotes] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [activeRegionTab, setActiveRegionTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;
  const getDirectWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const servicesList = [
    c.t002,
    c.t005,
    c.t006,
    c.t007,
    c.t008,
    c.t009,
    c.t010,
    c.t011,
    c.t012
  ];

  const countriesList = [
    c.t001,
    c.t013,
    c.t014,
    c.t015,
    c.t016,
    c.t017
  ];

  const timelineOptions = [
    c.t004,
    c.t018,
    c.t019,
    c.t020
  ];

  const budgetOptions = [
    c.t003,
    c.t021,
    c.t022,
    c.t023
  ];

  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setFormError(c.t024);
      return;
    }

    setFormError("");

    const formattedMessage = fmt(c.t025, fullName, phone, email, country, selectedService, startTimeline, budgetRange, projectNotes.trim() ? projectNotes : "لا توجد ملاحظات إضافية");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const contactDepartments = [
    {
      icon: <FaRocket className="w-8 h-8 text-brand-300" />,
      badge: c.t026,
      title: c.t027,
      desc: c.t028,
      actionText: c.t029,
      waMessage: c.t030
    },
    {
      icon: <FaSearchDollar className="w-8 h-8 text-brand-300" />,
      badge: c.t031,
      title: c.t032,
      desc: c.t033,
      actionText: c.t034,
      waMessage: c.t035
    },
    {
      icon: <FaHeadset className="w-8 h-8 text-brand-300" />,
      badge: c.t036,
      title: c.t037,
      desc: c.t038,
      actionText: c.t039,
      waMessage: c.t040
    },
    {
      icon: <FaHandshake className="w-8 h-8 text-brand-300" />,
      badge: c.t041,
      title: c.t042,
      desc: c.t043,
      actionText: c.t044,
      waMessage: c.t045
    }
  ];

  const regionalHubs = [
    {
      countryName: c.t046,
      flag: "🇪🇬",
      badge: c.t047,
      title: c.t048,
      desc: c.t049,
      localIntegrations: [
        c.t050,
        c.t051,
        c.t052,
        c.t053
      ],
      quickLinks: [
        { label: c.t054, href: "/ar/web-design-company-egypt" },
        { label: c.t055, href: "/ar/web-design-company-cairo" },
        { label: c.t056, href: "/ar/web-design-company-alexandria" }
      ]
    },
    {
      countryName: c.t057,
      flag: "🇸🇦",
      badge: c.t058,
      title: c.t059,
      desc: c.t060,
      localIntegrations: [
        c.t061,
        c.t062,
        c.t063,
        c.t064
      ],
      quickLinks: [
        { label: c.t065, href: "/ar/web-design-company-saudi-arabia" },
        { label: c.t066, href: "/ar/web-design-company-riyadh" },
        { label: c.t067, href: "/ar/web-design-company-jeddah" }
      ]
    },
    {
      countryName: c.t068,
      flag: "🇦🇪",
      badge: c.t069,
      title: c.t070,
      desc: c.t071,
      localIntegrations: [
        c.t072,
        c.t073,
        c.t074,
        c.t075
      ],
      quickLinks: [
        { label: c.t076, href: "/ar/web-design-company-uae" },
        { label: c.t077, href: "/ar/web-design-company-dubai" },
        { label: c.t078, href: "/ar/web-design-company-sharjah" }
      ]
    },
    {
      countryName: c.t079,
      flag: "🇰🇼",
      badge: c.t080,
      title: c.t081,
      desc: c.t082,
      localIntegrations: [
        c.t083,
        c.t084,
        c.t085,
        c.t086
      ],
      quickLinks: [
        { label: c.t087, href: "/ar/web-design-company-kuwait" }
      ]
    }
  ];

  const onboardingSteps = [
    {
      stepNum: "01",
      timeTag: c.t088,
      title: c.t089,
      desc: c.t090
    },
    {
      stepNum: "02",
      timeTag: c.t091,
      title: c.t092,
      desc: c.t093
    },
    {
      stepNum: "03",
      timeTag: c.t094,
      title: c.t095,
      desc: c.t096
    },
    {
      stepNum: "04",
      timeTag: c.t097,
      title: c.t098,
      desc: c.t099
    }
  ];

  const contactFaqs = faq;

  return (
    <div className="min-h-screen bg-night-900 text-white overflow-x-hidden" >
      <FloatingSocials />
      <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-10 overflow-hidden bg-night-900 border-b border-white/10">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(16, 185, 129, 0.09) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(16, 185, 129, 0.09) 1px, transparent 1px)
            `,
            backgroundSize: "55px 55px",
          }}
        />
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
            filter: "blur(95px)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="max-w-4xl mx-auto"
          >
            <PagePortrait portrait="thinking" alt={portraitAlt} priority className="mb-6 max-w-[170px]" />
            <div className="inline-flex items-center gap-2 bg-brand-400/10 border border-white/10 text-brand-300 px-4 py-1.5 rounded-full font-bold text-xs md:text-sm mb-6 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-400 animate-ping inline-block" />
              <span>{c.t100}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.2] mb-6">
              {c.t101}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t102}</span>{" "}{c.t103}
            </h1>

            <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-10 max-w-3xl mx-auto">
              {c.t104}{" "}<strong className="text-brand-300">{c.t105}</strong>{c.t106}{" "}<strong className="text-brand-300">AI</strong>{c.t107}{" "}<strong className="text-white">{c.t108}</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <a
                href={getDirectWhatsappLink(c.t109)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-brand-400 hover:bg-brand-300 text-night-950 border border-brand-400/40 rounded-2xl p-4 flex items-center justify-center gap-3 shadow-lg transition-transform hover:-translate-y-1"
              >
                <FaWhatsapp className="w-8 h-8 flex-shrink-0" />
                <div className="text-start">
                  <span className="text-xs text-brand-200 font-bold block">{c.t110}</span>
                  <span className="text-lg font-bold tracking-wide" dir="ltr">{displayPhone}</span>
                </div>
              </a>

              <a
                href={`tel:+${whatsappNumber}`}
                className="bg-night-900 hover:bg-night-800 text-white border border-white/10 rounded-2xl p-4 flex items-center justify-center gap-3 shadow-lg transition-transform hover:-translate-y-1"
              >
                <FaPhoneAlt className="w-6 h-6 text-brand-300 flex-shrink-0" />
                <div className="text-start">
                  <span className="text-xs text-white/70 font-bold block">{c.t111}</span>
                  <span className="text-lg font-bold tracking-wide" dir="ltr">{displayPhone}</span>
                </div>
              </a>

              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex items-center justify-center gap-3 shadow-sm">
                <FaGlobe className="w-7 h-7 text-brand-300 flex-shrink-0" />
                <div className="text-start">
                  <span className="text-xs text-subtle font-bold block">{c.t112}</span>
                  <span className="text-sm md:text-base font-bold text-white">{c.t113}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(16, 185, 129, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(16, 185, 129, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-8 bg-white/[0.03] text-white rounded-card border border-white/10 p-6 sm:p-8 md:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-6 mb-8">
                <div>
                  <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-3 py-1 rounded-full text-xs font-bold inline-block mb-2">
                    {c.t114}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    {c.t115}
                  </h2>
                  <p className="text-xs md:text-sm text-muted font-bold mt-1">
                    {c.t116}
                  </p>
                </div>
                <div className="bg-brand-400 text-night-950 p-4 rounded-2xl shadow-md self-start sm:self-center">
                  <FaWhatsapp className="w-8 h-8" />
                </div>
              </div>

              <form onSubmit={handleWhatsappSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t117}{" "}<span className="text-brand-300">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={c.t118}
                        className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 focus:bg-white/[0.03] rounded-2xl py-3.5 ps-11 pe-4 text-sm font-bold text-white outline-none transition-all"
                      />
                      <FaUser className="absolute start-4 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t119}{" "}<span className="text-brand-300">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={c.t120}
                        className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 focus:bg-white/[0.03] rounded-2xl py-3.5 pr-11 pl-4 text-sm font-bold text-white outline-none transition-all"
                        dir="ltr"
                        style={{ textAlign: "right" }}
                      />
                      <FaPhoneAlt className="absolute start-4 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t121}{" "}<span className="text-brand-300">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 focus:bg-white/[0.03] rounded-2xl py-3.5 pr-11 pl-4 text-sm font-bold text-white outline-none transition-all"
                        dir="ltr"
                        style={{ textAlign: "right" }}
                      />
                      <FaEnvelope className="absolute start-4 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t122}
                    </label>
                    <div className="relative">
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 focus:bg-white/[0.03] rounded-2xl py-3.5 ps-11 pe-4 text-sm font-bold text-white outline-none transition-all cursor-pointer"
                      >
                        {countriesList.map((cnt, idx) => (
                          <option key={idx} value={cnt} className="font-bold text-white">
                            {cnt}
                          </option>
                        ))}
                      </select>
                      <FaMapMarkerAlt className="absolute start-4 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>
                </div>
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.06]">
                  <label className="block font-bold text-white text-sm mb-3">
                    {c.t123}{" "}<span className="text-brand-300">*</span>
                  </label>

                  <div className="relative mb-4">
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/10 focus:border-brand-400/40 rounded-xl py-3 ps-10 pe-4 text-sm font-bold text-white outline-none transition-all cursor-pointer"
                    >
                      {servicesList.map((srv, idx) => (
                        <option key={idx} value={srv} className="font-bold text-white">
                          {srv}
                        </option>
                      ))}
                    </select>
                    <FaCogs className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4 pointer-events-none" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {servicesList.map((srv, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedService(srv)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                          selectedService === srv
                            ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                            : "bg-white/[0.03] text-white/75 border-white/[0.06] hover:border-brand-400/40"
                        }`}
                      >
                        <FaCheckCircle
                          className={`w-3.5 h-3.5 ${
                            selectedService === srv ? "text-brand-300" : "text-white/70"
                          }`}
                        />
                        <span>{srv}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t124}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {timelineOptions.map((tl, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => setStartTimeline(tl)}
                          className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${
                            startTimeline === tl
                              ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-sm"
                              : "bg-white/[0.02] text-white/75 border-white/[0.06] hover:border-brand-400/40"
                          }`}
                        >
                          {tl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-white text-sm mb-2">
                      {c.t125}
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-xs md:text-sm font-bold text-white outline-none transition-all cursor-pointer"
                    >
                      {budgetOptions.map((bo, idx) => (
                        <option key={idx} value={bo} className="font-bold text-white">
                          {bo}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-white text-sm mb-2">
                    {c.t126}
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                      placeholder={c.t127}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 focus:bg-white/[0.03] rounded-2xl py-3.5 ps-11 pe-4 text-sm font-bold text-white outline-none transition-all resize-none"
                    />
                    <FaCommentDots className="absolute start-4 top-4 text-brand-300 w-4 h-4" />
                  </div>
                </div>
                {formError && (
                  <div className="bg-amber-50 border border-amber-500 text-amber-900 px-4 py-3 rounded-xl text-xs md:text-sm font-bold">
                    ⚠️ {formError}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-xl py-4.5 px-8 rounded-2xl shadow-[0_15px_30px_-5px_rgba(16,185,129,0.5)] border border-brand-400/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <FaWhatsapp className="w-7 h-7" />
                  <span>{c.t128}</span>
                  <FaPaperPlane className="w-4 h-4 ms-1" />
                </button>
              </form>
            </div>

            <div className="lg:col-span-4 space-y-6"
            >
              <div className="bg-night-800 border border-white/10 rounded-card p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <span className="text-xs font-bold text-brand-300 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    {c.t129}
                  </span>
                  <span className="text-xs font-mono text-white/70 font-bold" dir="ltr">
                    {displayPhone}
                  </span>
                </div>

                <div className="bg-night-900 rounded-2xl p-4 border border-white/10 text-xs md:text-sm space-y-2.5 font-bold text-white/80">
                  <p className="text-brand-300 font-bold border-b border-slate-800 pb-2">
                    {c.t130}
                  </p>
                  <p>
                    👤 <span className="text-subtle">{c.t131}</span>{" "}
                    <span className="text-white font-bold">{fullName || c.t132}</span>
                  </p>
                  <p>
                    📱 <span className="text-subtle">{c.t133}</span>{" "}
                    <span className="text-white font-bold" dir="ltr">{phone || "---"}</span>
                  </p>
                  <p>
                    📧 <span className="text-subtle">{c.t134}</span>{" "}
                    <span className="text-white font-bold" dir="ltr">{email || "---"}</span>
                  </p>
                  <p>
                    🌍 <span className="text-subtle">{c.t135}</span>{" "}
                    <span className="text-white font-bold">{country}</span>
                  </p>
                  <p>
                    🚀 <span className="text-subtle">{c.t136}</span>{" "}
                    <span className="text-brand-300 font-bold">{selectedService}</span>
                  </p>
                  <p>
                    ⏱ <span className="text-subtle">{c.t137}</span>{" "}
                    <span className="text-white font-bold">{startTimeline}</span>
                  </p>
                  {projectNotes && (
                    <p className="border-t border-slate-800 pt-2">
                      📝 <span className="text-subtle">{c.t138}</span>{" "}
                      <span className="text-brand-200">{projectNotes}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="bg-night-800 border border-white/10 rounded-card p-6 space-y-5 shadow-xl">
                <h3 className="text-lg font-bold text-brand-300 border-b border-white/10 pb-3">
                  {c.t139}
                </h3>

                <div className="flex items-start gap-3">
                  <div className="bg-night-900 p-3 rounded-xl border border-white/10 text-brand-300 mt-0.5">
                    <FaBolt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm md:text-base">{c.t140}</h4>
                    <p className="text-xs text-white/70 font-bold leading-relaxed mt-1">
                      {c.t141}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-night-900 p-3 rounded-xl border border-white/10 text-brand-300 mt-0.5">
                    <FaAward className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm md:text-base">{c.t142}</h4>
                    <p className="text-xs text-white/70 font-bold leading-relaxed mt-1">
                      {c.t143}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-night-900 p-3 rounded-xl border border-white/10 text-brand-300 mt-0.5">
                    <FaLock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm md:text-base">{c.t144}</h4>
                    <p className="text-xs text-white/70 font-bold leading-relaxed mt-1">
                      {c.t145}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t146}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t147}{" "}<span className="text-brand-300">{c.t148}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t149}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactDepartments.map((dept, idx) => (
              <div
                key={idx}
               
               
               
               
               
                className="bg-white/[0.02] border border-white/10 rounded-card p-6 flex flex-col justify-between shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="bg-white/[0.03] border border-white/10 p-3.5 rounded-2xl shadow-sm">
                      {dept.icon}
                    </div>
                    <span className="bg-night-900 text-brand-300 text-[11px] font-bold px-3 py-1 rounded-full border border-white/10">
                      {dept.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {dept.title}
                  </h3>
                  <p className="text-muted font-bold text-xs md:text-sm leading-relaxed mb-6">
                    {dept.desc}
                  </p>
                </div>

                <a
                  href={getDirectWhatsappLink(dept.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs md:text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{dept.actionText}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t150}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t151}{" "}<span className="text-brand-300">{c.t152}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t153}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {regionalHubs.map((hub, idx) => (
              <button
                key={idx}
                onClick={() => setActiveRegionTab(idx)}
                className={`p-4 rounded-2xl border text-start font-bold text-xs md:text-sm transition-all flex flex-col justify-between ${
                  activeRegionTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-xl scale-[1.02]"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-lg mb-1 block">{hub.flag}</span>
                <span>{hub.countryName}</span>
              </button>
            ))}
          </div>

          <>
            <div
              key={activeRegionTab}
             
             
             
             
              className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-12 shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-brand-400/10 text-brand-300 border border-white/10 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                    {regionalHubs[activeRegionTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {regionalHubs[activeRegionTab].title}
                  </h3>
                  <p className="text-white/75 font-bold text-base leading-relaxed mb-6">
                    {regionalHubs[activeRegionTab].desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {regionalHubs[activeRegionTab].localIntegrations.map((integ, iIdx) => (
                      <div key={iIdx} className="bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.08] flex items-start gap-2.5">
                        <FaCheckDouble className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-white/90">{integ}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-xs font-bold text-subtle me-2">{c.t154}</span>
                    {regionalHubs[activeRegionTab].quickLinks.map((ql, qIdx) => (
                      <Link
                        key={qIdx}
                        href={ql.href}
                        className="bg-night-900 hover:bg-brand-300 text-brand-300 hover:text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5"
                      >
                        <span>{ql.label}</span>
                        <FaArrowLeft className="w-3 h-3 ltr:-scale-x-100" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-night-900 text-white border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <div className="text-5xl mb-3">{regionalHubs[activeRegionTab].flag}</div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {c.t155}
                  </h4>
                  <p className="text-white/70 text-xs md:text-sm font-bold mb-6 leading-relaxed">
                    {c.t156}
                  </p>
                  <a
                    href={getDirectWhatsappLink(fmt(c.t157, regionalHubs[activeRegionTab].countryName))}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg text-sm"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t158}</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t159}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t160}{" "}<span className="text-brand-300">{c.t161}</span>{c.t162}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t163}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {onboardingSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-card p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-night-900 text-brand-300 font-bold text-xl flex items-center justify-center border border-white/10">
                      {step.stepNum}
                    </span>
                    <span className="text-xs font-bold text-brand-300 bg-brand-400/10 px-3 py-1 rounded-full border border-white/10">
                      ⏱ {step.timeTag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted font-bold text-xs md:text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t164}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t165}{" "}<span className="text-brand-300">{c.t166}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {contactFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 md:p-6 text-start flex items-center justify-between gap-4 font-bold text-base md:text-lg text-white hover:text-brand-200 transition-colors"
                >
                  <span>{faq.q}</span>
                  <FaChevronDown
                    className={`w-5 h-5 text-brand-300 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <>
                  {openFaq === idx && (
                    <div className="px-5 pb-6 md:px-6 text-white/75 font-bold text-sm md:text-base leading-relaxed border-t border-white/[0.06] pt-4 bg-white/[0.02]"
                    >
                      {faq.a}
                    </div>
                  )}
                </>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4 md:px-10 bg-night-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 bg-gradient-to-br from-emerald-700 to-emerald-900 border border-white/10 rounded-card p-8 md:p-14 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {c.t167}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t168}
          </p>

          <a
            href={getDirectWhatsappLink(c.t169)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            title={c.t158}
            className="inline-flex items-center justify-center gap-3 bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-2xl px-10 py-5 rounded-2xl shadow-xl transition-transform hover:scale-105"
          >
            <FaWhatsapp className="w-8 h-8 text-brand-300" />
            <span dir="ltr">{displayPhone}</span>
            <span>{c.t170}</span>
          </a>
        </div>
      </section>
    </div>
  );
}