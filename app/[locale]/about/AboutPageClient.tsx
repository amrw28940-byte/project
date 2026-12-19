"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import PagePortrait from "@/components/PagePortrait";
import { useLocalHref } from "@/lib/use-local-href";

import React, { useState } from "react";
import Link from "next/link";
import FloatingSocials from "@/components/FloatingSocials";
import LazyVideo from "@/components/LazyVideo";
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
  FaUser,
  FaUserCheck,
  FaFileInvoiceDollar,
  FaBullseye,
  FaRegClock,
  FaCheckDouble,
  FaTools,
  FaStore,
  FaLanguage,
  FaEnvelope,
  FaPhoneAlt,
  FaPaperPlane,
  FaClipboardCheck,
  FaSlidersH,
  FaCubes,
  FaWordpress,
  FaReact,
  FaBrain,
  FaCompass,
  FaExternalLinkAlt,
  FaVideo,
  FaHistory,
  FaLightbulb,
  FaMedal,
  FaProjectDiagram
} from "react-icons/fa";

export default function AboutPageClient({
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
  const localHref = useLocalHref();
  const [activeTimelineEra, setActiveTimelineEra] = useState<number>(3);
  const [activeTechDomain, setActiveTechDomain] = useState<number>(0);
  const [activePhilosophyTab, setActivePhilosophyTab] = useState<number>(0);
  const [activeMarketHub, setActiveMarketHub] = useState<number>(0);
  const [activeMethodologyStep, setActiveMethodologyStep] = useState<number>(0);
  const [activeValuePillar, setActiveValuePillar] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [advisorBusinessType, setAdvisorBusinessType] = useState<number>(0);
  const [advisorPrimaryGoal, setAdvisorPrimaryGoal] = useState<number>(0);
  const [advisorTargetRegion, setAdvisorTargetRegion] = useState<number>(0);

  const [contactName, setContactName] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactService, setContactService] = useState<string>(c.t001);
  const [contactNotes, setContactNotes] = useState<string>("");
  const [formError, setFormError] = useState<string>("");

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const handleDirectCollaborationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) {
      setFormError(c.t002);
      return;
    }
    setFormError("");

    const message = fmt(c.t003, contactName, contactPhone, contactEmail || "غير محدد", contactService, contactNotes.trim() ? contactNotes : "أرغب في استشارة لتحديد خطة العمل");

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const careerStats = [
    {
      number: c.t004,
      label: c.t005,
      desc: c.t006,
      icon: <FaHistory className="w-8 h-8 text-brand-300" />
    },
    {
      number: "+180",
      label: c.t007,
      desc: c.t008,
      icon: <FaAward className="w-8 h-8 text-brand-300" />
    },
    {
      number: "99.9%",
      label: c.t009,
      desc: c.t010,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: c.t011,
      label: c.t012,
      desc: c.t013,
      icon: <FaGlobe className="w-8 h-8 text-brand-300" />
    }
  ];

  const timelineEras = [
    {
      period: "2015 — 2017",
      eraBadge: c.t014,
      title: c.t015,
      description:
        c.t016,
      milestones: [
        c.t017,
        c.t018,
        c.t019,
        c.t020
      ],
      techFocus: "HTML5 • CSS3 • JavaScript • PHP • MySQL • Custom WordPress"
    },
    {
      period: "2018 — 2020",
      eraBadge: c.t021,
      title: c.t022,
      description:
        c.t023,
      milestones: [
        c.t024,
        c.t025,
        c.t026,
        c.t027
      ],
      techFocus: "WooCommerce • Shopify Liquid • Technical SEO • Payment & Shipping APIs"
    },
    {
      period: "2021 — 2023",
      eraBadge: c.t028,
      title: c.t029,
      description:
        c.t030,
      milestones: [
        c.t031,
        c.t032,
        c.t033,
        c.t034
      ],
      techFocus: "Next.js • React • TypeScript • Tailwind CSS • Sanity CMS • CRO Funnels"
    },
    {
      period: "2024 — 2026",
      eraBadge: c.t035,
      title: c.t036,
      description:
        c.t037,
      milestones: [
        c.t038,
        c.t039,
        c.t040,
        c.t041
      ],
      techFocus: "Next.js 15 • Headless Commerce • Semantic SEO & GEO • AI Video Production"
    }
  ];

  const engineeringDomains = [
    {
      domainTitle: c.t042,
      badge: c.t043,
      summary:
        c.t044,
      skills: [
        "Next.js 15 (App Router & Server Actions)",
        "React 19 & TypeScript (Type-Safe Code)",
        "Tailwind CSS & Framer Motion Animations",
        "Sanity CMS v3 & Headless Content Modeling",
        "Vercel Cloud Deployment & Edge Caching",
        "RESTful & GraphQL APIs Integration"
      ]
    },
    {
      domainTitle: c.t045,
      badge: c.t046,
      summary:
        c.t047,
      skills: [
        "Shopify Liquid OS 2.0 Custom Theme Development",
        "Shopify Storefront API (Headless Next.js Stores)",
        "High-Performance WooCommerce (HPOS Database)",
        "True RTL Arabic Localization & Multi-Currency",
        "Paymob, Fawry, ValU, Mada, Tabby, Tamara & KNET Sync",
        "Bosta, Mylerz, SMSA, Aramex & OTO Shipping Automation"
      ]
    },
    {
      domainTitle: c.t048,
      badge: c.t049,
      summary:
        c.t050,
      skills: [
        "Custom PHP Shortcodes & Functions Engineering",
        "Astra & Hello Theme Deep Customization",
        "Custom Post Types (CPT) & ACF Pro Architecture",
        "WordPress Database Cleanup & Query Optimization",
        "Cloudflare WAF & Cybersecurity Hardening",
        "Multilingual Architecture (WPML / Polylang RTL/LTR)"
      ]
    },
    {
      domainTitle: c.t051,
      badge: c.t052,
      summary:
        c.t053,
      skills: [
        "Advanced JSON-LD Schema Graph Engineering",
        "Core Web Vitals Optimization (LCP, INP, CLS)",
        "Buyer-Intent Keyword Research & Silo Architecture",
        "Local SEO & Google Maps 3-Pack Dominance",
        "Semantic Content & NLP Entities Optimization",
        "Generative Engine Optimization (GEO for AI Search)"
      ]
    },
    {
      domainTitle: c.t054,
      badge: c.t055,
      summary:
        c.t056,
      skills: [
        "High-Converting Sales Funnels & Copywriting",
        "Meta Conversion API (CAPI) & TikTok Events API",
        "Snapchat Pixel & Google Ads Enhanced Conversions",
        "Google Tag Manager (Web & Server Containers)",
        "Direct WhatsApp & CRM Automation (Bitrix24 / HubSpot)",
        "One-Step COD Forms & Frictionless Checkouts"
      ]
    }
  ];

  const studioPrinciples = [
    {
      icon: <FaUserCheck className="w-8 h-8 text-brand-300" />,
      title: c.t057,
      desc: c.t058
    },
    {
      icon: <FaBolt className="w-8 h-8 text-brand-300" />,
      title: c.t059,
      desc: c.t060
    },
    {
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />,
      title: c.t061,
      desc: c.t062
    },
    {
      icon: <FaLock className="w-8 h-8 text-brand-300" />,
      title: c.t063,
      desc: c.t064
    },
    {
      icon: <FaSearchDollar className="w-8 h-8 text-brand-300" />,
      title: c.t065,
      desc: c.t066
    },
    {
      icon: <FaHandshake className="w-8 h-8 text-brand-300" />,
      title: c.t067,
      desc: c.t068
    }
  ];

  const regionalExperience = [
    {
      country: c.t069,
      flag: "🇪🇬",
      role: c.t070,
      desc: c.t071,
      capabilities: [
        c.t072,
        c.t073,
        c.t074,
        c.t075
      ],
      links: [
        { title: c.t076, href: "/ar/web-design-company-egypt" },
        { title: c.t077, href: "/ar/web-design-company-cairo" },
        { title: c.t078, href: "/ar/web-design-company-alexandria" }
      ]
    },
    {
      country: c.t079,
      flag: "🇸🇦",
      role: c.t080,
      desc: c.t081,
      capabilities: [
        c.t082,
        c.t083,
        c.t084,
        c.t085
      ],
      links: [
        { title: c.t086, href: "/ar/web-design-company-saudi-arabia" },
        { title: c.t087, href: "/ar/web-design-company-riyadh" },
        { title: c.t088, href: "/ar/web-design-company-jeddah" }
      ]
    },
    {
      country: c.t089,
      flag: "🇦🇪",
      role: c.t090,
      desc: c.t091,
      capabilities: [
        c.t092,
        c.t093,
        c.t094,
        c.t095
      ],
      links: [
        { title: c.t096, href: "/ar/web-design-company-uae" },
        { title: c.t097, href: "/ar/web-design-company-dubai" },
        { title: c.t098, href: "/ar/web-design-company-sharjah" }
      ]
    },
    {
      country: c.t099,
      flag: "🇰🇼",
      role: c.t100,
      desc: c.t101,
      capabilities: [
        c.t102,
        c.t103,
        c.t104,
        c.t105
      ],
      links: [
        { title: c.t106, href: "/ar/web-design-company-kuwait" }
      ]
    }
  ];

  const featuredLiveProjects = [
    {
      name: "Unique Web Solutions",
      domain: "uniquee-ws.com",
      url: "https://www.uniquee-ws.com/",
      category: c.t107,
      tech: "Custom Architecture & Advanced SEO"
    },
    {
      name: "The Light House",
      domain: "thelighthousee.com",
      url: "https://www.thelighthousee.com/en",
      category: c.t108,
      tech: "Next.js App Router & Multilingual"
    },
    {
      name: "Pest Control SA",
      domain: "pest-control-sa.vercel.app",
      url: "https://pest-control-sa.vercel.app/",
      category: c.t109,
      tech: "Next.js 99% Speed & Local SEO"
    },
    {
      name: "Cobra Plast Factory",
      domain: "cobra-plast.com",
      url: "https://cobra-plast.com/",
      category: c.t110,
      tech: "Corporate Catalog & Industrial SEO"
    },
    {
      name: "AHMT Egypt Travel",
      domain: "ahmtegypttravel.com",
      url: "https://www.ahmtegypttravel.com/",
      category: c.t111,
      tech: "Dynamic Tour Booking & International SEO"
    },
    {
      name: "Amn Khaligi",
      domain: "amnkhaligi.com",
      url: "https://www.amnkhaligi.com/",
      category: c.t112,
      tech: "Corporate Identity & High Performance"
    },
    {
      name: "Ads Agency Marketing",
      domain: "adsagencymarketing.com",
      url: "https://www.adsagencymarketing.com/",
      category: c.t113,
      tech: "Lead Generation & CRO Design"
    },
    {
      name: "Travel Friend AG",
      domain: "travelfriend-ag.com",
      url: "https://www.travelfriend-ag.com/",
      category: c.t114,
      tech: "Multi-Language Tourism Platform"
    }
  ];

  const advisorBusinesses = [
    {
      label: c.t115,
      recService: c.t116,
      recLink: localHref("/services/nextjs"),
      whyText: c.t117
    },
    {
      label: c.t118,
      recService: c.t119,
      recLink: localHref("/services/shopify"),
      whyText: c.t120
    },
    {
      label: c.t121,
      recService: c.t122,
      recLink: localHref("/services/landing-pages"),
      whyText: c.t123
    },
    {
      label: c.t124,
      recService: c.t125,
      recLink: localHref("/services/seo"),
      whyText: c.t126
    }
  ];

  const advisorGoals = [
    c.t127,
    c.t128,
    c.t129
  ];

  const advisorRegions = [
    c.t130,
    c.t131,
    c.t132,
    c.t133
  ];

  const comparisonMatrix = [
    {
      criteria: c.t134,
      withAmr: c.t135,
      traditionalAgencies: c.t136,
      amateurFreelancers: c.t137
    },
    {
      criteria: c.t138,
      withAmr: c.t139,
      traditionalAgencies: c.t140,
      amateurFreelancers: c.t141
    },
    {
      criteria: c.t142,
      withAmr: c.t143,
      traditionalAgencies: c.t144,
      amateurFreelancers: c.t145
    },
    {
      criteria: c.t146,
      withAmr: c.t147,
      traditionalAgencies: c.t148,
      amateurFreelancers: c.t149
    },
    {
      criteria: c.t150,
      withAmr: c.t151,
      traditionalAgencies: c.t152,
      amateurFreelancers: c.t153
    }
  ];

  const aboutFaqs = faq;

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
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)",
            filter: "blur(95px)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 flex flex-col items-start text-start"
            >
              <div className="inline-flex items-center gap-2 bg-brand-400/10 border border-white/10 text-brand-300 px-4 py-1.5 rounded-full font-bold text-xs md:text-sm mb-6 shadow-sm">
                <FaMedal className="text-brand-300 w-4 h-4" />
                <span>{c.t154}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.22] mb-6">
                {c.t155}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t156}</span>{c.t157}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t158}{" "}<strong className="text-white">{c.t159}</strong>{c.t160}{" "}<strong className="text-brand-300">{c.t161}</strong>{c.t162}{" "}<strong className="text-white">{c.t163}</strong>{" "}{c.t164}{" "}<strong className="text-brand-300">(Next.js 15, WordPress, Shopify & Technical SEO)</strong>{" "}{c.t165}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t166,
                  c.t167,
                  c.t168,
                  c.t169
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
                  href={getWhatsappLink(c.t170)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t171}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t172}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#journey-timeline"
                  title={c.t173}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t174}</span>
                  <FaArrowLeft className="w-4 h-4 text-brand-300 ltr:-scale-x-100" />
                </a>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <PagePortrait portrait="desk" alt={portraitAlt} priority className="max-w-[440px]" />
              <div className="relative z-10 -mt-24 backdrop-blur bg-white/[0.03] rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden">
                <div className="bg-night-900 px-4 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    founder-profile — amr-el-sayed.tsx
                  </span>
                </div>
                <div className="relative w-full aspect-video bg-night-950">
                  <LazyVideo
                    src="/hero.mp4"
                    autoPlay
                    className="w-full h-full object-cover opacity-90"
                    title={c.t175}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 pointer-events-none" />

                  <div className="absolute bottom-3 start-3 end-3 bg-night-900/90 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 flex items-center justify-between">
                    <div>
                      <div className="text-sm md:text-base font-bold text-white">
                        {c.t176}
                      </div>
                      <div className="text-xs font-bold text-brand-300">
                        Full-Stack Web Architect & Senior SEO Specialist
                      </div>
                    </div>
                    <span className="bg-brand-400 text-night-950 font-bold text-xs px-3 py-1 rounded-xl whitespace-nowrap">
                      {c.t177}
                    </span>
                  </div>
                </div>
                <div className="p-5 bg-night-900 text-white space-y-2.5 text-xs md:text-sm border-t border-white/10">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-subtle font-bold">{c.t178}</span>
                    <span className="font-bold text-brand-300">{c.t179}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-subtle font-bold">{c.t180}</span>
                    <span className="font-bold text-white" dir="ltr">Next.js 15 • WP • Shopify • SEO</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-subtle font-bold">{c.t181}</span>
                    <span className="font-bold text-brand-300">{c.t182}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section className="py-14 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerStats.map((stat, idx) => (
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
      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">
              {c.t183}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t184}{" "}<span className="text-brand-300">{c.t185}</span>{c.t186}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t187}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6"
            >
              <div className="bg-white/[0.02] p-6 md:p-8 rounded-card border border-white/10 shadow-lg">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2.5">
                  <FaLightbulb className="text-brand-300 w-7 h-7 flex-shrink-0" />
                  <span>{c.t188}</span>
                </h3>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed mb-4">
                  {c.t189}
                </p>
                <p className="text-white font-bold text-sm md:text-base leading-relaxed bg-white/[0.03] p-4 rounded-2xl border border-white/10">
                  {c.t190}{" "}<span className="text-brand-300">{c.t191}</span>{" "}{c.t192}<span className="text-brand-300">{c.t193}</span>{" "}{c.t194}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-night-900 text-white p-5 rounded-2xl border border-white/10">
                  <div className="text-brand-300 font-bold text-base mb-1">{c.t195}</div>
                  <p className="text-xs md:text-sm text-white/70 font-bold leading-relaxed">
                    {c.t196}
                  </p>
                </div>
                <div className="bg-night-900 text-white p-5 rounded-2xl border border-white/10">
                  <div className="text-brand-300 font-bold text-base mb-1">{c.t197}</div>
                  <p className="text-xs md:text-sm text-white/70 font-bold leading-relaxed">
                    {c.t198}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="bg-night-900 text-white p-7 md:p-10 rounded-card border border-white/10 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                  <div>
                    <span className="text-xs font-bold text-brand-300 block mb-1">
                      {c.t199}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {c.t200}
                    </h3>
                  </div>
                  <div className="bg-emerald-500/20 border border-white/10 p-3.5 rounded-2xl text-brand-300">
                    <FaCode className="w-8 h-8" />
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    {
                      label: c.t201,
                      val: c.t202
                    },
                    {
                      label: c.t203,
                      val: c.t204
                    },
                    {
                      label: c.t205,
                      val: c.t206
                    },
                    {
                      label: c.t207,
                      val: "Next.js 15, React, TypeScript, WordPress, Shopify Liquid"
                    },
                    {
                      label: c.t208,
                      val: c.t209
                    }
                  ].map((row, rIdx) => (
                    <div
                      key={rIdx}
                      className="bg-night-800/90 p-3.5 rounded-xl border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <span className="text-xs font-bold text-subtle">{row.label}</span>
                      <span className="text-xs md:text-sm font-bold text-brand-300">{row.val}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={getWhatsappLink(c.t210)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="w-full sm:w-auto flex-1 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg text-sm"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t211}</span>
                  </a>
                  <Link
                    href={contactHref}
                    className="w-full sm:w-auto bg-night-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-xl border border-emerald-400/60 text-center text-sm transition-colors"
                  >
                    {c.t212}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="journey-timeline"
        className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t213}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t214}{" "}<span className="text-brand-300">{c.t215}</span>{" "}{c.t216}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t217}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {timelineEras.map((era, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTimelineEra(idx)}
                className={`p-5 rounded-2xl border text-start transition-all cursor-pointer ${
                  activeTimelineEra === idx
                    ? "bg-night-900 text-white border-white/10 shadow-xl scale-[1.02]"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono font-bold text-base md:text-lg ${
                      activeTimelineEra === idx ? "text-brand-300" : "text-brand-300"
                    }`}
                    dir="ltr"
                  >
                    {era.period}
                  </span>
                  <FaHistory
                    className={`w-4 h-4 ${
                      activeTimelineEra === idx ? "text-brand-300" : "text-subtle"
                    }`}
                  />
                </div>
                <div className="font-bold text-xs md:text-sm leading-snug">
                  {era.eraBadge}
                </div>
              </button>
            ))}
          </div>
          <>
            <div
              key={activeTimelineEra}
             
             
             
             
              className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-12 shadow-xl"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6 mb-6">
                <div>
                  <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-3.5 py-1 rounded-full text-xs font-bold inline-block mb-2">
                    {c.t218}{" "}{timelineEras[activeTimelineEra].period}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {timelineEras[activeTimelineEra].title}
                  </h3>
                </div>
                <div className="bg-night-900 text-brand-300 font-mono text-xs font-bold px-4 py-2.5 rounded-xl border border-white/10" dir="ltr">
                  {timelineEras[activeTimelineEra].techFocus}
                </div>
              </div>

              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-8">
                {timelineEras[activeTimelineEra].description}
              </p>

              <h4 className="font-bold text-brand-300 text-sm md:text-base mb-4">
                {c.t219}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {timelineEras[activeTimelineEra].milestones.map((ms, mIdx) => (
                  <div
                    key={mIdx}
                    className="bg-white/[0.02] p-4 rounded-2xl border border-white/[0.08] flex items-start gap-3"
                  >
                    <FaCheckDouble className="text-brand-300 w-4 h-4 mt-1 flex-shrink-0" />
                    <span className="font-bold text-white/90 text-xs md:text-sm leading-relaxed">
                      {ms}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t220}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t221}{" "}<span className="text-brand-300">{c.t222}</span>
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t223}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {engineeringDomains.map((dom, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTechDomain(idx)}
                  className={`w-full p-4.5 rounded-2xl border text-start font-bold text-xs md:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    activeTechDomain === idx
                      ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                      : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                  }`}
                >
                  <span>{dom.domainTitle}</span>
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap ${
                      activeTechDomain === idx
                        ? "bg-night-950 text-brand-300"
                        : "bg-night-900 text-brand-300"
                    }`}
                  >
                    {dom.badge}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-night-800 border border-white/10 rounded-card p-8 md:p-10 shadow-2xl">
              <span className="inline-block bg-emerald-500/20 text-brand-300 border border-white/10 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {engineeringDomains[activeTechDomain].badge}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-300 mb-4">
                {engineeringDomains[activeTechDomain].domainTitle}
              </h3>
              <p className="text-white/80 font-bold text-base leading-relaxed mb-8">
                {engineeringDomains[activeTechDomain].summary}
              </p>

              <h4 className="text-xs font-bold text-subtle uppercase mb-3">
                {c.t224}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8" dir="ltr">
                {engineeringDomains[activeTechDomain].skills.map((sk, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-night-900 p-3.5 rounded-xl border border-white/10 flex items-center gap-2.5"
                  >
                    <FaCheckCircle className="text-brand-300 w-4 h-4 flex-shrink-0" />
                    <span className="font-mono font-bold text-white text-xs">{sk}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(fmt(c.t225, engineeringDomains[activeTechDomain].domainTitle))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-lg text-sm"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>{c.t226}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t227}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t228}{" "}<span className="text-brand-300">{c.t229}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t230}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {studioPrinciples.map((prin, idx) => (
              <div
                key={idx}
               
               
               
               
               
                className="bg-white/[0.02] border border-white/10 rounded-card p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
              >
                <div>
                  <div className="bg-white/[0.03] border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                    {prin.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {prin.title}
                  </h3>
                  <p className="text-white/75 font-bold text-sm leading-relaxed">
                    {prin.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t231}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t232}{" "}<span className="text-brand-300">{c.t200}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t233}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-card p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t234}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {advisorBusinesses.map((biz, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAdvisorBusinessType(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all cursor-pointer ${
                        advisorBusinessType === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {biz.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t235}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {advisorGoals.map((gl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAdvisorPrimaryGoal(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all cursor-pointer ${
                        advisorPrimaryGoal === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {gl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t236}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {advisorRegions.map((reg, idx) => (
                    <button
                      key={idx}
                      onClick={() => setAdvisorTargetRegion(idx)}
                      className={`p-3 rounded-xl border text-start font-bold text-xs transition-all cursor-pointer ${
                        advisorTargetRegion === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t237}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-3 leading-snug">
                {advisorBusinesses[advisorBusinessType].recService}
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {advisorBusinesses[advisorBusinessType].whyText}
              </p>

              <div className="space-y-2.5 border-t border-b border-white/10 py-4 mb-6 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t238}</span>
                  <span className="font-bold text-white">{advisorGoals[advisorPrimaryGoal]}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t239}</span>
                  <span className="font-bold text-brand-300">{advisorRegions[advisorTargetRegion]}</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={getWhatsappLink(
                    fmt(c.t240, advisorBusinesses[advisorBusinessType].label, advisorBusinesses[advisorBusinessType].recService, advisorRegions[advisorTargetRegion])
                  )}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>{c.t241}</span>
                </a>

                <Link
                  href={advisorBusinesses[advisorBusinessType].recLink}
                  className="w-full bg-night-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-xl border border-emerald-500/50 flex items-center justify-center gap-2 text-xs transition-colors"
                >
                  <span>{c.t242}</span>
                  <FaArrowLeft className="w-3 h-3 text-brand-300 ltr:-scale-x-100" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t243}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t244}{" "}<span className="text-brand-300">{c.t245}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t246}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {regionalExperience.map((hub, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMarketHub(idx)}
                className={`p-4 rounded-2xl border text-start font-bold text-xs md:text-sm transition-all flex flex-col justify-between cursor-pointer ${
                  activeMarketHub === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg scale-[1.02]"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-2xl mb-1 block">{hub.flag}</span>
                <span>{hub.country}</span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <span className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
              {regionalExperience[activeMarketHub].role}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {regionalExperience[activeMarketHub].country}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-6">
              {regionalExperience[activeMarketHub].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {regionalExperience[activeMarketHub].capabilities.map((cap, cIdx) => (
                <div key={cIdx} className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-start gap-2.5 shadow-sm">
                  <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-bold text-white/90 text-xs md:text-sm">{cap}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.06]">
              <span className="text-xs font-bold text-muted me-2">{c.t247}</span>
              {regionalExperience[activeMarketHub].links.map((lnk, lIdx) => (
                <Link
                  key={lIdx}
                  href={lnk.href}
                  className="bg-night-900 hover:bg-brand-300 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <span>{lnk.title}</span>
                  <FaArrowLeft className="w-3 h-3 text-brand-300 ltr:-scale-x-100" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t248}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t249}{" "}<span className="text-brand-300">{c.t250}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t251}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredLiveProjects.map((proj, idx) => (
              <a
                key={idx}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={fmt(c.t252, proj.name)}
                className="group bg-white/[0.03] hover:bg-night-800 border-3 border-white/10 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold bg-brand-400/10 group-hover:bg-emerald-500/20 text-brand-300 group-hover:text-brand-300 px-2.5 py-1 rounded-lg border border-emerald-400/50">
                      {proj.category}
                    </span>
                    <FaExternalLinkAlt className="w-3.5 h-3.5 text-subtle group-hover:text-brand-300" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-white mb-1 transition-colors">
                    {proj.name}
                  </h3>
                  <p className="text-xs font-mono text-brand-300 group-hover:text-brand-300 font-bold mb-4" dir="ltr">
                    {proj.domain}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] group-hover:border-slate-800 flex items-center justify-between text-[11px] font-bold text-subtle group-hover:text-white/70">
                  <span dir="ltr">{proj.tech}</span>
                  <span className="text-brand-300 group-hover:text-brand-300">{c.t253}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t254}{" "}<span className="text-brand-300">{c.t200}</span>{" "}{c.t255}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t256}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t257}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t258}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t259}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t260}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonMatrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white text-xs md:text-sm bg-white/[0.02]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-brand-300 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-brand-300 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.withAmr}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-muted text-xs md:text-sm">
                        {row.traditionalAgencies}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.amateurFreelancers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white/[0.03] text-white rounded-card border border-white/10 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs font-bold inline-block mb-3">
                {c.t261}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
                {c.t262}{" "}<span className="text-brand-300">{c.t200}</span>
              </h2>
              <p className="text-muted font-bold text-sm md:text-base">
                {c.t263}
              </p>
            </div>

            <form onSubmit={handleDirectCollaborationSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t264}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={c.t265}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 ps-10 pe-4 text-sm font-bold text-white outline-none"
                    />
                    <FaUser className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t266}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="010xxxxxxx / +9665xxxxxxx"
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-bold text-white outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaPhoneAlt className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t267}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-bold text-white outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaEnvelope className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t268}
                  </label>
                  <select
                    value={contactService}
                    onChange={(e) => setContactService(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t001}>{c.t001}</option>
                    <option value={c.t269}>{c.t269}</option>
                    <option value={c.t270}>{c.t270}</option>
                    <option value={c.t271}>{c.t271}</option>
                    <option value={c.t272}>{c.t272}</option>
                    <option value={c.t273}>{c.t273}</option>
                    <option value={c.t274}>{c.t274}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t275}
                  </label>
                  <input
                    type="text"
                    value={contactNotes}
                    onChange={(e) => setContactNotes(e.target.value)}
                    placeholder={c.t276}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none"
                  />
                </div>
              </div>

              {formError && (
                <div className="bg-amber-50 border border-amber-500 text-amber-900 px-4 py-3 rounded-xl text-xs md:text-sm font-bold">
                  ⚠️ {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg py-4 px-8 rounded-2xl shadow-lg border border-brand-400/40 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t277}</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 border-s-4 border-white/10 ps-4">
            {c.t278}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t279}{" "}<strong className="text-white">{c.t280}</strong>{" "}{c.t281}{" "}<strong className="text-brand-300">{c.t282}</strong>{" "}{c.t283}{" "}<strong className="text-white">{c.t200}</strong>{" "}{c.t284}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t285}
            </h3>
            <p>
              {c.t286}{" "}<strong className="text-white">{c.t287}</strong>{c.t288}{" "}<strong className="text-brand-300">{c.t289}</strong>{" "}{c.t290}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t291}
            </h3>
            <p>
              {c.t292}
            </p>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t293}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t294}{" "}<span className="text-brand-300">{c.t295}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {aboutFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 md:p-6 text-start flex items-center justify-between gap-4 font-bold text-base md:text-lg text-white hover:text-brand-200 transition-colors cursor-pointer"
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
            {c.t296}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t297}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t298)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t299}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t300}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t301}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t301}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}