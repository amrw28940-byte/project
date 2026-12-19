"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import PagePortrait from "@/components/PagePortrait";

import React, { useState } from "react";
import Link from "next/link";
import ServiceTextLink from "@/components/ServiceTextLink";
import FloatingSocials from "@/components/FloatingSocials";
import {
  FaWhatsapp,
  FaRocket,
  FaShieldAlt,
  FaSearchDollar,
  FaMobileAlt,
  FaCode,
  FaShoppingCart,
  FaServer,
  FaChartLine,
  FaCheckCircle,
  FaCogs,
  FaGlobe,
  FaBuilding,
  FaCreditCard,
  FaTruck,
  FaHeadset,
  FaHandshake,
  FaAward,
  FaBolt,
  FaLayerGroup,
  FaSyncAlt,
  FaStar,
  FaArrowLeft,
  FaChevronDown,
  FaLaptopCode,
  FaLock,
  FaDatabase,
  FaMapMarkerAlt,
  FaUsers,
  FaFileInvoiceDollar,
  FaBullseye,
  FaRegClock,
  FaCheckDouble,
  FaTools,
  FaReact,
  FaNodeJs
} from "react-icons/fa";

export default function NextjsServiceClient({
  c,
  faq,
  contactHref,
  portraitAlt,
  jsArticleHref,
  releaseArticleHref,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
  jsArticleHref: string;
  releaseArticleHref: string;
}) {
  const [activeFeatureTab, setActiveFeatureTab] = useState<number>(0);
  const [activeStackTab, setActiveStackTab] = useState<number>(0);
  const [activeGoal, setActiveGoal] = useState<number>(0);
  const [activeProblemTab, setActiveProblemTab] = useState<number>(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [calcProjectSize, setCalcProjectSize] = useState<number>(0);
  const [calcRendering, setCalcRendering] = useState<number>(0);
  const [calcDatabase, setCalcDatabase] = useState<number>(0);
  const [calcTimeline, setCalcTimeline] = useState<number>(0);

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const nextjsStats = [
    {
      number: "99/100",
      label: c.t001,
      desc: c.t002,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "100%",
      label: c.t003,
      desc: c.t004,
      icon: <FaSearchDollar className="w-8 h-8 text-brand-300" />
    },
    {
      number: "Zero",
      label: c.t005,
      desc: c.t006,
      icon: <FaShieldAlt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "4.5X",
      label: c.t007,
      desc: c.t008,
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />
    }
  ];

  const nextjsFeatures = [
    {
      tabTitle: c.t009,
      title: c.t010,
      desc: c.t011,
      points: [
        c.t012,
        <ServiceTextLink text={c.t013} anchor="Google Core Web Vitals" href={jsArticleHref} />,
        c.t014,
        c.t015
      ]
    },
    {
      tabTitle: c.t016,
      title: c.t017,
      desc: c.t018,
      points: [
        c.t019,
        c.t020,
        c.t021,
        c.t022
      ]
    },
    {
      tabTitle: c.t023,
      title: c.t024,
      desc: c.t025,
      points: [
        c.t026,
        c.t027,
        c.t028,
        c.t029
      ]
    },
    {
      tabTitle: c.t030,
      title: c.t031,
      desc: c.t032,
      points: [
        c.t033,
        c.t034,
        c.t035,
        c.t036
      ]
    },
    {
      tabTitle: c.t037,
      title: c.t038,
      desc: c.t039,
      points: [
        c.t040,
        c.t041,
        c.t042,
        c.t043
      ]
    },
    {
      tabTitle: c.t044,
      title: c.t045,
      desc: c.t046,
      points: [
        c.t047,
        c.t048,
        c.t049,
        c.t050
      ]
    }
  ];

  const techStackDetails = [
    {
      name: "Next.js 15 (App Router)",
      role: c.t051,
      desc: <ServiceTextLink text={c.t052} anchor="أحدث إصدارات Next.js" href={releaseArticleHref} />
    },
    {
      name: "React 19 & TypeScript",
      role: c.t053,
      desc: c.t054
    },
    {
      name: "Tailwind CSS & Framer Motion",
      role: c.t055,
      desc: c.t056
    },
    {
      name: "Sanity CMS / Supabase / Prisma",
      role: c.t057,
      desc: c.t058
    }
  ];

  const nextjsProblems = [
    {
      problemTitle: c.t059,
      symptom: c.t060,
      ourNextjsFix: c.t061
    },
    {
      problemTitle: c.t062,
      symptom: c.t063,
      ourNextjsFix: c.t064
    },
    {
      problemTitle: c.t065,
      symptom: c.t066,
      ourNextjsFix: c.t067
    },
    {
      problemTitle: c.t068,
      symptom: c.t069,
      ourNextjsFix: c.t070
    }
  ];

  const caseStudies = [
    {
      clientType: c.t071,
      beforeState: c.t072,
      afterState: c.t073,
      results: [
        c.t074,
        c.t075,
        c.t076
      ]
    },
    {
      clientType: c.t077,
      beforeState: c.t078,
      afterState: c.t079,
      results: [
        c.t080,
        c.t081,
        c.t082
      ]
    },
    {
      clientType: c.t083,
      beforeState: c.t084,
      afterState: c.t085,
      results: [
        c.t086,
        c.t087,
        c.t088
      ]
    }
  ];

  const nextjsFaqs = faq;

  return (
    <div className="min-h-screen bg-night-900 text-white overflow-x-hidden" >
      <FloatingSocials />

      <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-28 px-4 md:px-10 overflow-hidden bg-night-900 border-b border-white/10">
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
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[480px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
            filter: "blur(95px)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start text-start"
            >
              <div className="inline-flex items-center gap-2 bg-brand-400/10 border border-white/10 text-brand-300 px-4 py-1.5 rounded-full font-bold text-xs md:text-sm mb-6 shadow-sm">
                <FaReact className="text-brand-300 w-4 h-4 animate-spin" style={{ animationDuration: "10s" }} />
                <span>{c.t089}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.25] mb-6">
                {c.t090}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t091}</span>{" "}{c.t092}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t093}{" "}<strong className="text-white">{c.t094}</strong>{" "}{c.t095}{" "}<strong className="text-brand-300">{c.t096}</strong>{c.t097}{" "}<strong className="text-brand-300">SEO</strong>{" "}{c.t098}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t099,
                  c.t100,
                  c.t101,
                  c.t102
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 bg-white/[0.04] border border-white/[0.08] px-3.5 py-2.5 rounded-xl shadow-sm"
                  >
                    <FaCheckCircle className="text-brand-300 flex-shrink-0 w-5 h-5" />
                    <span className="text-xs md:text-sm font-bold text-white/90">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <a
                  href={getWhatsappLink(c.t103)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t104}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t105}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#features"
                  title={c.t106}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t107}</span>
                  <FaArrowLeft className="w-4 h-4 text-brand-300 ltr:-scale-x-100" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <PagePortrait portrait="hologram" alt={portraitAlt} priority className="max-w-[420px]" />
              <div className="relative z-10 -mt-28 bg-night-900/90 rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur overflow-hidden text-left" dir="ltr">
                <div className="bg-night-950 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    app/services/nextjs/page.tsx
                  </span>
                </div>

                <div className="p-6 font-mono text-xs md:text-sm text-white/70 space-y-2 bg-night-900/90 overflow-x-auto">
                  <p className="text-purple-400">import <span className="text-white">{`{ Metadata }`}</span> from <span className="text-brand-300">&apos;next&apos;</span>;</p>
                  <p className="text-purple-400">import <span className="text-white">NextEngine</span> from <span className="text-brand-300">&apos;@amr/engine&apos;</span>;</p>
                  <br />
                  <p className="text-blue-400">export const <span className="text-yellow-300">metadata</span>: <span className="text-cyan-300">Metadata</span> = &#123;</p>
                  <p className="pl-4 text-white/70">title: <span className="text-brand-300">&apos;Next.js Elite Performance&apos;</span>,</p>
                  <p className="pl-4 text-white/70">speed: <span className="text-brand-300">99.9</span>,</p>
                  <p className="pl-4 text-white/70">seoRank: <span className="text-brand-300">&apos;#1 Google Ranking&apos;</span>,</p>
                  <p className="pl-4 text-white/70">security: <span className="text-brand-300">&apos;Enterprise Grade&apos;</span>,</p>
                  <p className="text-blue-400">&#125;;</p>
                  <br />
                  <p className="text-purple-400">export default function <span className="text-yellow-300">NextjsService</span>() &#123;</p>
                  <p className="pl-4 text-purple-400">return (</p>
                  <p className="pl-8 text-cyan-300">&lt;<span className="text-yellow-200">NextEngine</span> <span className="text-blue-300">powered</span>=&#123;<span className="text-brand-300">&quot;React 19&quot;</span>&#125;&gt;</p>
                  <p className="pl-12 text-white/80">{c.t108}</p>
                  <p className="pl-8 text-cyan-300">&lt;/<span className="text-yellow-200">NextEngine</span>&gt;</p>
                  <p className="pl-4 text-purple-400">);</p>
                  <p className="text-purple-400">&#125;</p>
                </div>

                <div className="p-4 bg-night-950 flex items-center justify-between border-t border-white/10" >
                  <div className="flex items-center gap-2">
                    <FaBolt className="text-brand-300 w-4 h-4" />
                    <span className="text-xs font-bold text-brand-300">{c.t109}</span>
                  </div>
                  <a
                    href={getWhatsappLink(c.t110)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t111}
                    className="text-xs font-bold text-white hover:text-brand-200 underline"
                  >
                    {c.t112}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-14 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nextjsStats.map((stat, idx) => (
              <div
                key={idx}
               
               
               
               
                className="bg-night-800/90 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:border-brand-400/40 transition-all"
              >
                <div className="bg-night-900 p-3.5 rounded-2xl border border-white/10 mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-brand-300 mb-1">
                  {stat.number}
                </div>
                <div className="text-lg font-bold text-white mb-2">
                  {stat.label}
                </div>
                <p className="text-xs md:text-sm text-white/70 font-bold">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t113}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t114}{" "}<span className="text-brand-300">Next.js</span>{" "}{c.t115}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t116}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
            {nextjsFeatures.map((feat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFeatureTab(idx)}
                className={`p-4 rounded-2xl font-bold text-xs md:text-sm transition-all border text-start flex flex-col justify-between ${
                  activeFeatureTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-xl scale-[1.02]"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-70 mb-1 block">{c.t117}{idx + 1}</span>
                <span>{feat.tabTitle}</span>
              </button>
            ))}
          </div>

          <>
            <div
              key={activeFeatureTab}
             
             
             
             
              className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {nextjsFeatures[activeFeatureTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-8">
                {nextjsFeatures[activeFeatureTab].desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {nextjsFeatures[activeFeatureTab].points.map((pt, pIdx) => (
                  <div key={pIdx} className="bg-white/[0.03] p-4 rounded-2xl border border-white/[0.08] flex items-center gap-3 shadow-sm">
                    <FaCheckCircle className="text-brand-300 w-5 h-5 flex-shrink-0" />
                    <span className="font-bold text-white/90 text-sm md:text-base">{pt}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(fmt(c.t118, nextjsFeatures[activeFeatureTab].tabTitle))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t119}
                className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>{c.t120}</span>
              </a>
            </div>
          </>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t121}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t122}{" "}<span className="text-brand-300">{c.t123}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t124}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-card p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t125}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: c.t126, time: c.t127 },
                    { title: c.t128, time: c.t129 },
                    { title: c.t130, time: c.t131 },
                    { title: c.t132, time: c.t133 }
                  ].map((size, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcProjectSize(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcProjectSize === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div>{size.title}</div>
                      <div className="text-[11px] opacity-70 mt-1 font-bold">{size.time}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t134}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label: "SSR (Dynamic Server)", note: c.t135 },
                    { label: "SSG (Static Generation)", note: c.t136 },
                    { label: c.t137, note: c.t138 }
                  ].map((rend, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcRendering(idx)}
                      className={`p-3 rounded-xl border text-start transition-all ${
                        calcRendering === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs md:text-sm mb-1">{rend.label}</div>
                      <div className={`text-[10px] font-bold ${calcRendering === idx ? "text-brand-200" : "text-subtle"}`}>{rend.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t139}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { label: c.t140, note: c.t141 },
                    { label: "Headless WordPress", note: c.t142 }
                  ].map((db, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcDatabase(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcDatabase === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs md:text-sm mb-1">{db.label}</div>
                      <div className="text-[11px] opacity-70 font-bold">{db.note}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t143}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-3">
                {c.t144}
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {c.t145}
              </p>

              <div className="space-y-3 border-t border-b border-white/10 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t146}</span>
                  <span className="font-bold text-white">Next.js 15 App Router</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t147}</span>
                  <span className="font-bold text-brand-300">99.9% Google PageSpeed</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t148}</span>
                  <span className="font-bold text-brand-300">Server-Side Rendering (SSR)</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t149}</span>
                  <span className="font-bold text-white">Enterprise Grade (Zero Plugins)</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  c.t150
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t151}
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t152}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t153}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t154}{" "}<span className="text-brand-300">Next.js</span>{c.t155}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t156}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {nextjsProblems.map((prob, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProblemTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeProblemTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span>{prob.problemTitle}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeProblemTab === idx ? "text-brand-300" : "text-subtle"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t157}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{nextjsProblems[activeProblemTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t158}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {nextjsProblems[activeProblemTab].ourNextjsFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaChartLine className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t159}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {c.t160}
                </div>
                <a
                  href={getWhatsappLink(c.t161)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t162}
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t163}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t164}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t165}{" "}<span className="text-brand-300">Next.js</span>{" "}{c.t166}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t167}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/10 rounded-card p-7 flex flex-col justify-between shadow-lg">
                <div>
                  <span className="bg-night-900 text-brand-300 px-3.5 py-1 rounded-full text-xs font-bold inline-block mb-4">
                    {c.t168}{idx + 1}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">{cs.clientType}</h3>
                  <div className="space-y-3 text-xs md:text-sm font-bold mb-6">
                    <p className="text-red-300 bg-red-500/10 p-3 rounded-xl border border-red-400/20">
                      <strong>{c.t169}</strong> {cs.beforeState}
                    </p>
                    <p className="text-brand-300 bg-brand-400/10 p-3 rounded-xl border border-white/[0.06]">
                      <strong>{c.t170}</strong> {cs.afterState}
                    </p>
                  </div>
                  <h4 className="font-bold text-white text-xs uppercase block mb-2">{c.t171}</h4>
                  <ul className="space-y-2 mb-6">
                    {cs.results.map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2 text-xs font-bold text-white/90">
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={getWhatsappLink(fmt(c.t172, cs.clientType))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-night-900 hover:bg-brand-300 text-white font-bold py-3 px-4 rounded-xl text-xs md:text-sm text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t173}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t174}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t175}{" "}<span className="text-brand-300">Next.js</span>{" "}{c.t176}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t177}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStackDetails.map((tech, idx) => (
              <div key={idx} className="bg-white/[0.03] border border-white/10 rounded-card p-7 flex flex-col justify-between shadow-md">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-night-900 text-brand-300 font-bold text-xl flex items-center justify-center border border-white/10 mb-5">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{tech.name}</h3>
                  <span className="text-xs font-bold text-brand-300 bg-brand-400/10 px-3 py-1 rounded-full border border-white/[0.08] inline-block mb-4">
                    {tech.role}
                  </span>
                  <p className="text-muted font-bold text-xs md:text-sm leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t178}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t179}{" "}<span className="text-brand-300">Next.js</span>{c.t155}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t180}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              {
                goalTitle: c.t181,
                solution: c.t182,
                benefits: [
                  c.t183,
                  c.t184,
                  c.t185,
                  c.t186
                ]
              },
              {
                goalTitle: c.t187,
                solution: c.t188,
                benefits: [
                  c.t189,
                  c.t190,
                  c.t191,
                  c.t192
                ]
              },
              {
                goalTitle: c.t193,
                solution: c.t194,
                benefits: [
                  c.t195,
                  c.t196,
                  c.t197,
                  c.t198
                ]
              },
              {
                goalTitle: c.t199,
                solution: c.t200,
                benefits: [
                  c.t201,
                  c.t202,
                  c.t203,
                  c.t204
                ]
              }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGoal(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeGoal === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.08] hover:border-brand-400/40"
                }`}
              >
                <span>{item.goalTitle}</span>
                <FaBullseye className={`w-5 h-5 flex-shrink-0 ${activeGoal === idx ? "text-brand-300" : "text-brand-300"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-night-900 text-brand-300 px-4 py-1.5 rounded-full text-xs font-bold mb-4">
              {c.t205}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                c.t206,
                c.t207,
                c.t208,
                c.t209
              ].map((ben, bIdx) => (
                <div key={bIdx} className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-center gap-3">
                  <FaCheckDouble className="text-brand-300 w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white/90 text-xs md:text-sm">{ben}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(c.t210)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t211}
              className="inline-flex items-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-8 py-4 rounded-2xl shadow-md transition-all"
            >
              <FaWhatsapp className="w-6 h-6" />
              <span>{c.t212}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t213}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t214}{" "}<span className="text-brand-300">{c.t215}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {nextjsFaqs.map((faq, idx) => (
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
            {c.t216}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t217}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t218)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t219}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t220}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t221}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t222}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}