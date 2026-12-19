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
  FaStethoscope,
  FaGraduationCap,
  FaBriefcase,
  FaSearch,
  FaLink,
  FaFileAlt,
  FaSitemap,
  FaRobot,
  FaChartBar,
  FaUserCheck,
  FaEnvelope,
  FaPhoneAlt,
  FaPaperPlane,
  FaStore,
  FaCompass,
  FaNetworkWired,
  FaClipboardCheck,
  FaBrain
} from "react-icons/fa";

export default function SeoServiceClient({
  c,
  faq,
  contactHref,
  portraitAlt,
  geoArticleHref,
  localSeoArticleHref,
  jsArticleHref,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
  geoArticleHref: string;
  localSeoArticleHref: string;
  jsArticleHref: string;
}) {
  const [activePillarTab, setActivePillarTab] = useState<number>(0);
  const [activePlatformSeoTab, setActivePlatformSeoTab] = useState<number>(0);
  const [activeMarketTab, setActiveMarketTab] = useState<number>(0);
  const [activeIndustrySeoTab, setActiveIndustrySeoTab] = useState<number>(0);
  const [activeDiagnosticTab, setActiveDiagnosticTab] = useState<number>(0);
  const [activeSchemaType, setActiveSchemaType] = useState<number>(0);
  const [activeAuditCategory, setActiveAuditCategory] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [simIndustry, setSimIndustry] = useState<number>(0);
  const [simTargetCountry, setSimTargetCountry] = useState<number>(0);
  const [simCurrentStatus, setSimCurrentStatus] = useState<number>(0);
  const [simPackageLevel, setSimPackageLevel] = useState<number>(1);

  const [auditName, setAuditName] = useState<string>("");
  const [auditPhone, setAuditPhone] = useState<string>("");
  const [auditEmail, setAuditEmail] = useState<string>("");
  const [auditWebsiteUrl, setAuditWebsiteUrl] = useState<string>("");
  const [auditTargetMarket, setAuditTargetMarket] = useState<string>(c.t001);
  const [auditMainGoal, setAuditMainGoal] = useState<string>(c.t002);
  const [auditError, setAuditError] = useState<string>("");

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditName.trim() || !auditPhone.trim() || !auditWebsiteUrl.trim()) {
      setAuditError(c.t003);
      return;
    }
    setAuditError("");

    const message = fmt(c.t004, auditName, auditPhone, auditEmail || "غير محدد", auditWebsiteUrl, auditTargetMarket, auditMainGoal);

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const seoHeroStats = [
    {
      number: "+420%",
      label: c.t005,
      desc: c.t006,
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />
    },
    {
      number: "Top 3",
      label: c.t007,
      desc: c.t008,
      icon: <FaAward className="w-8 h-8 text-brand-300" />
    },
    {
      number: "99/100",
      label: c.t009,
      desc: c.t010,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "Zero",
      label: c.t011,
      desc: c.t012,
      icon: <FaSearchDollar className="w-8 h-8 text-brand-300" />
    }
  ];

  const seoCoreServices = [
    {
      icon: <FaCogs className="w-9 h-9" />,
      title: c.t013,
      badge: c.t014,
      description:
        c.t015,
      features: [
        c.t016,
        c.t017,
        c.t018,
        c.t019
      ]
    },
    {
      icon: <FaCompass className="w-9 h-9" />,
      title: c.t020,
      badge: c.t021,
      description:
        c.t022,
      features: [
        c.t023,
        c.t024,
        c.t025,
        c.t026
      ]
    },
    {
      icon: <FaFileAlt className="w-9 h-9" />,
      title: c.t027,
      badge: c.t028,
      description:
        c.t029,
      features: [
        c.t030,
        c.t031,
        c.t032,
        c.t033
      ]
    },
    {
      icon: <FaMapMarkerAlt className="w-9 h-9" />,
      title: c.t034,
      badge: c.t035,
      description:
        c.t036,
      features: [
        c.t037,
        c.t038,
        c.t039,
        c.t040
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: c.t041,
      badge: c.t042,
      description:
        c.t043,
      features: [
        c.t044,
        c.t045,
        c.t046,
        c.t047
      ]
    },
    {
      icon: <FaLink className="w-9 h-9" />,
      title: c.t048,
      badge: c.t049,
      description:
        c.t050,
      features: [
        c.t051,
        c.t052,
        c.t053,
        c.t054
      ]
    },
    {
      icon: <FaLayerGroup className="w-9 h-9" />,
      title: c.t055,
      badge: c.t056,
      description:
        c.t057,
      features: [
        c.t058,
        c.t059,
        c.t060,
        c.t061
      ]
    },
    {
      icon: <FaRobot className="w-9 h-9" />,
      title: c.t062,
      badge: c.t063,
      description:
        c.t064,
      features: [
        c.t065,
        c.t066,
        c.t067,
        c.t068
      ]
    }
  ];

  const seoMethodologyPillars = [
    {
      tabTitle: c.t069,
      title: c.t070,
      description:
        c.t071,
      deliverables: [
        c.t072,
        c.t073,
        c.t074,
        c.t075
      ]
    },
    {
      tabTitle: c.t076,
      title: c.t077,
      description:
        c.t078,
      deliverables: [
        c.t079,
        c.t080,
        c.t081,
        c.t082
      ]
    },
    {
      tabTitle: c.t083,
      title: c.t084,
      description:
        c.t085,
      deliverables: [
        c.t086,
        c.t087,
        c.t088,
        c.t089
      ]
    },
    {
      tabTitle: c.t090,
      title: c.t091,
      description:
        c.t092,
      deliverables: [
        c.t093,
        c.t094,
        c.t095,
        c.t096
      ]
    }
  ];

  const schemaExamples = [
    {
      typeLabel: c.t097,
      benefit: c.t098,
      codeSnippet: c.t099
    },
    {
      typeLabel: c.t100,
      benefit: c.t101,
      codeSnippet: c.t102
    },
    {
      typeLabel: c.t103,
      benefit: c.t104,
      codeSnippet: c.t105
    }
  ];

  const platformSeoMatrix = [
    {
      platform: c.t106,
      badge: c.t107,
      title: c.t108,
      desc: c.t109,
      techPoints: [
        c.t110,
        c.t111,
        c.t112,
        c.t113
      ]
    },
    {
      platform: c.t114,
      badge: c.t115,
      title: c.t116,
      desc: c.t117,
      techPoints: [
        c.t118,
        c.t119,
        c.t120,
        c.t121
      ]
    },
    {
      platform: c.t122,
      badge: c.t123,
      title: c.t124,
      desc: c.t125,
      techPoints: [
        c.t126,
        c.t127,
        c.t128,
        c.t129
      ]
    }
  ];

  const regionalSeoStrategies = [
    {
      market: c.t130,
      flag: "🇸🇦",
      title: c.t131,
      desc: c.t132,
      highlights: [
        c.t133,
        c.t134,
        c.t135,
        c.t136
      ]
    },
    {
      market: c.t137,
      flag: "🇦🇪",
      title: c.t138,
      desc: c.t139,
      highlights: [
        c.t140,
        c.t141,
        c.t142,
        c.t143
      ]
    },
    {
      market: c.t144,
      flag: "🇰🇼",
      title: c.t145,
      desc: c.t146,
      highlights: [
        c.t147,
        c.t148,
        c.t149,
        c.t150
      ]
    },
    {
      market: c.t151,
      flag: "🇪🇬",
      title: c.t152,
      desc: c.t153,
      highlights: [
        c.t154,
        c.t155,
        c.t156,
        c.t157
      ]
    }
  ];

  const simIndustries = [
    { name: c.t158, avgCpc: 2.5, convRate: 0.035 },
    { name: c.t159, avgCpc: 1.8, convRate: 0.045 },
    { name: c.t160, avgCpc: 0.9, convRate: 0.03 },
    { name: c.t161, avgCpc: 2.0, convRate: 0.04 }
  ];

  const simCountries = [
    { name: c.t162, multiplier: 1.8, currency: c.t163 },
    { name: c.t164, multiplier: 1.0, currency: c.t165 },
    { name: c.t166, multiplier: 2.2, currency: c.t167 }
  ];

  const simStatuses = [
    { label: c.t168, baseTraffic: 4500 },
    { label: c.t169, baseTraffic: 9500 },
    { label: c.t170, baseTraffic: 22000 }
  ];

  const simPackages = [
    { label: c.t171, factor: 1.0 },
    { label: c.t172, factor: 1.7 },
    { label: c.t173, factor: 2.6 }
  ];

  const estimatedMonthlyTraffic = Math.round(
    simStatuses[simCurrentStatus].baseTraffic * simPackages[simPackageLevel].factor
  );
  const estimatedMonthlyLeads = Math.round(
    estimatedMonthlyTraffic * simIndustries[simIndustry].convRate
  );
  const savedAdSpendMonthly = Math.round(
    estimatedMonthlyTraffic *
      simIndustries[simIndustry].avgCpc *
      simCountries[simTargetCountry].multiplier
  );

  const auditChecklistCategories = [
    {
      catName: c.t174,
      items: [
        { title: c.t175, impact: c.t176 },
        { title: c.t177, impact: c.t178 },
        { title: c.t179, impact: c.t176 },
        { title: c.t180, impact: c.t181 },
        { title: c.t182, impact: c.t178 }
      ]
    },
    {
      catName: c.t183,
      items: [
        { title: c.t184, impact: c.t176 },
        { title: c.t185, impact: c.t181 },
        { title: c.t186, impact: c.t176 },
        { title: c.t187, impact: c.t188 },
        { title: c.t189, impact: c.t181 }
      ]
    },
    {
      catName: c.t190,
      items: [
        { title: c.t191, impact: c.t181 },
        { title: c.t192, impact: c.t193 },
        { title: c.t194, impact: c.t181 },
        { title: c.t195, impact: c.t176 },
        { title: c.t196, impact: c.t181 }
      ]
    }
  ];

  const seoDiagnostics = [
    {
      problem: c.t197,
      symptom: c.t198,
      engineeringFix:
        c.t199,
      expectedOutcome: c.t200
    },
    {
      problem: c.t201,
      symptom: c.t202,
      engineeringFix:
        c.t203,
      expectedOutcome: c.t204
    },
    {
      problem: c.t205,
      symptom: c.t206,
      engineeringFix:
        c.t207,
      expectedOutcome: c.t208
    },
    {
      problem: c.t209,
      symptom: c.t210,
      engineeringFix:
        c.t211,
      expectedOutcome: c.t212
    }
  ];

  const seoIndustries = [
    {
      sector: c.t213,
      title: c.t214,
      desc: c.t215,
      deliverables: [
        c.t216,
        c.t217,
        c.t218,
        c.t219
      ]
    },
    {
      sector: c.t220,
      title: c.t221,
      desc: c.t222,
      deliverables: [
        c.t223,
        c.t224,
        c.t225,
        c.t226
      ]
    },
    {
      sector: c.t227,
      title: c.t228,
      desc: c.t229,
      deliverables: [
        c.t230,
        c.t231,
        c.t232,
        c.t233
      ]
    },
    {
      sector: c.t234,
      title: c.t235,
      desc: c.t236,
      deliverables: [
        c.t237,
        c.t238,
        c.t239,
        c.t240
      ]
    },
    {
      sector: c.t241,
      title: c.t242,
      desc: c.t243,
      deliverables: [
        c.t244,
        c.t245,
        c.t246,
        c.t247
      ]
    }
  ];

  const seoComparisonTable = [
    {
      criteria: c.t248,
      ourSeo: c.t249,
      paidAds: c.t250,
      cheapSeo: c.t251
    },
    {
      criteria: c.t252,
      ourSeo: c.t253,
      paidAds: c.t254,
      cheapSeo: c.t255
    },
    {
      criteria: c.t256,
      ourSeo: c.t257,
      paidAds: c.t258,
      cheapSeo: c.t259
    },
    {
      criteria: c.t260,
      ourSeo: c.t261,
      paidAds: c.t262,
      cheapSeo: c.t263
    },
    {
      criteria: c.t264,
      ourSeo: c.t265,
      paidAds: c.t266,
      cheapSeo: c.t267
    }
  ];

  const seoPackages = [
    {
      name: c.t268,
      badge: c.t269,
      featured: false,
      desc: c.t270,
      features: [
        c.t271,
        c.t272,
        c.t273,
        c.t274,
        c.t275,
        c.t276,
        c.t277,
        c.t278
      ],
      cta: c.t279
    },
    {
      name: c.t280,
      badge: c.t281,
      featured: true,
      desc: c.t282,
      features: [
        c.t283,
        c.t284,
        c.t285,
        c.t286,
        c.t287,
        c.t288,
        c.t289,
        c.t290
      ],
      cta: c.t291
    },
    {
      name: c.t292,
      badge: c.t293,
      featured: false,
      desc: c.t294,
      features: [
        c.t295,
        c.t296,
        c.t297,
        c.t298,
        c.t299,
        c.t300,
        c.t301,
        c.t302
      ],
      cta: c.t303
    }
  ];

  const seoFaqs = faq;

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
                <FaSearchDollar className="text-brand-300 w-4 h-4" />
                <span>{c.t304}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.22] mb-6">
                {c.t305}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t306}</span>{" "}{c.t307}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t308}{" "}<strong className="text-white">{c.t309}</strong>{" "}{c.t310}{" "}<strong className="text-brand-300"><ServiceTextLink text={c.t311} anchor="السيو الدلالي والمحلي" href={localSeoArticleHref} /></strong>{c.t312}{" "}<strong className="text-white">{c.t313}</strong>{" "}{c.t314}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t315,
                  c.t316,
                  c.t317,
                  c.t318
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
                  href="#free-audit-section"
                  title={c.t319}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaClipboardCheck className="w-6 h-6" />
                  <span>{c.t319}</span>
                </a>

                <a
                  href={getWhatsappLink(c.t320)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t321}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <FaWhatsapp className="w-5 h-5 text-brand-300" />
                  <span>{c.t322}{" "}{displayPhone}</span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <PagePortrait portrait="thinking" alt={portraitAlt} priority className="max-w-[250px]" />
              <div className="relative z-10 -mt-24 backdrop-blur bg-night-900 rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden">
                <div className="bg-night-950 px-4 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    google-search-console-analytics.tsx
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/10 text-start shadow-md">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="bg-brand-400/10 text-brand-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/10">
                        {c.t323}
                      </span>
                      <span className="text-xs font-mono text-subtle" dir="ltr">
                        https://your-company.com
                      </span>
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-blue-700 hover:underline cursor-pointer mb-1">
                      {c.t324}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold mb-1.5">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                      <span className="text-muted text-[11px] ms-1">{c.t325}</span>
                    </div>
                    <p className="text-xs text-muted font-bold leading-relaxed">
                      {c.t326}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-night-800/90 p-3.5 rounded-2xl border border-emerald-500/50">
                      <span className="text-xs text-white/70 font-bold block mb-1">{c.t327}</span>
                      <span className="text-2xl font-bold text-brand-300">+84.5K</span>
                      <span className="text-[11px] text-brand-300 font-bold block mt-0.5">{c.t328}</span>
                    </div>
                    <div className="bg-night-800/90 p-3.5 rounded-2xl border border-emerald-500/50">
                      <span className="text-xs text-white/70 font-bold block mb-1">{c.t329}</span>
                      <span className="text-2xl font-bold text-teal-300">1.42M</span>
                      <span className="text-[11px] text-brand-300 font-bold block mt-0.5">{c.t330}</span>
                    </div>
                  </div>

                  <div className="bg-night-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-2 text-brand-300">
                      <FaCheckDouble className="w-4 h-4" />
                      <span>Core Web Vitals: 99% Passed</span>
                    </div>
                    <span className="text-subtle font-mono" dir="ltr">JSON-LD Active</span>
                  </div>
                </div>

                <div className="p-4 bg-night-950 flex items-center justify-between border-t border-white/10">
                  <span className="text-xs font-bold text-white/70">
                    {c.t331}
                  </span>
                  <a
                    href={getWhatsappLink(c.t332)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-xs font-bold text-brand-300 hover:text-brand-200 underline"
                  >
                    {c.t333}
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
            {seoHeroStats.map((stat, idx) => (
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

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">
              {c.t334}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t335}{" "}<span className="text-brand-300">{c.t336}</span>{c.t337}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t338}{" "}<strong className="text-white"><ServiceTextLink text={c.t339} anchor="سرعة الكود البرمجي" href={jsArticleHref} /></strong>{c.t340}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6"
            >
              <div className="bg-white/[0.02] p-6 md:p-8 rounded-card border border-white/10 shadow-xl">
                <div className="bg-night-900 text-white p-6 rounded-2xl border border-white/10 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaBrain className="w-8 h-8 text-brand-300" />
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {c.t341}
                    </h3>
                  </div>
                  <p className="text-white/70 font-bold text-sm leading-relaxed mb-5">
                    <ServiceTextLink text={c.t342} anchor="قنوات البحث الحديثة" href={geoArticleHref} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      c.t343,
                      c.t344,
                      c.t345,
                      c.t346,
                      c.t347,
                      c.t348
                    ].map((channel, cIdx) => (
                      <div
                        key={cIdx}
                        className="bg-night-800 border border-white/10 text-brand-300 px-3 py-2 rounded-xl text-xs font-bold"
                      >
                        ✓ {channel}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/[0.08] mb-6">
                  <h4 className="font-bold text-white text-base md:text-lg mb-2">
                    {c.t349}
                  </h4>
                  <p className="text-xs md:text-sm text-muted font-bold leading-relaxed">
                    {c.t350}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-400/10 text-white p-5 rounded-2xl border border-white/10">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {c.t351}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-200 font-bold">
                      {c.t352}
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink(c.t353)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-brand-300" />
                    <span>{c.t354}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaCode className="w-6 h-6 text-brand-300" />,
                  title: c.t355,
                  desc: c.t356
                },
                {
                  icon: <FaBullseye className="w-6 h-6 text-brand-300" />,
                  title: c.t357,
                  desc: c.t358
                },
                {
                  icon: <FaSitemap className="w-6 h-6 text-brand-300" />,
                  title: c.t359,
                  desc: c.t360
                },
                {
                  icon: <FaUserCheck className="w-6 h-6 text-brand-300" />,
                  title: c.t361,
                  desc: c.t362
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                 
                 
                 
                 
                  className="bg-white/[0.02] border border-emerald-500/80 hover:border-brand-400/50 rounded-2xl p-5 flex items-start gap-4 shadow-sm transition-all"
                >
                  <div className="bg-white/[0.03] p-3 rounded-xl border border-white/10 shadow-sm flex-shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t363}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t364}{" "}<span className="text-brand-300">{c.t306}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t365}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoCoreServices.map((srv, idx) => (
              <div
                key={idx}
               
               
               
               
               
                className="bg-white/[0.03] rounded-card border border-white/10 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.1)] p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="bg-brand-400/10 border border-white/10 text-brand-300 p-3.5 rounded-2xl">
                      {srv.icon}
                    </div>
                    <span className="bg-night-900 text-brand-300 border border-white/10 text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {srv.title}
                  </h3>

                  <p className="text-muted font-bold text-xs md:text-sm leading-relaxed mb-5">
                    {srv.description}
                  </p>

                  <ul className="space-y-2 mb-6 border-t border-white/[0.06] pt-4">
                    {srv.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs font-bold text-white/90"
                      >
                        <FaCheckCircle className="text-brand-300 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsappLink(fmt(c.t366, srv.title))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={fmt(c.t367, srv.title)}
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{c.t368}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t369}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t370}{" "}<span className="text-brand-300">JSON-LD Schema</span>{" "}{c.t371}
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t372}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {schemaExamples.map((scm, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSchemaType(idx)}
                  className={`w-full p-5 rounded-2xl border text-start transition-all ${
                    activeSchemaType === idx
                      ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                      : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                  }`}
                >
                  <div className="font-bold text-base md:text-lg mb-1.5 flex items-center justify-between">
                    <span>{scm.typeLabel}</span>
                    <FaCode className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <p className={`text-xs font-bold leading-relaxed ${activeSchemaType === idx ? "text-white" : "text-subtle"}`}>
                    {scm.benefit}
                  </p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-night-950 border border-white/10 rounded-card overflow-hidden shadow-2xl">
              <div className="bg-night-900 px-5 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                </div>
                <span className="text-xs font-mono text-brand-300 font-bold">
                  application/ld+json — Rich Snippet Engine
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-brand-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{schemaExamples[activeSchemaType].codeSnippet}</pre>
              </div>

              <div className="p-4 bg-night-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-white/70">
                  {c.t373}
                </span>
                <a
                  href={getWhatsappLink(fmt(c.t374, schemaExamples[activeSchemaType].typeLabel))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  {c.t375}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t376}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t377}{" "}<span className="text-brand-300">{c.t378}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t379}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-card p-6 md:p-8 space-y-6">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t380}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {simIndustries.map((ind, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimIndustry(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        simIndustry === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {ind.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t381}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {simCountries.map((cnt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimTargetCountry(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs transition-all ${
                        simTargetCountry === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {cnt.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t382}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {simStatuses.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimCurrentStatus(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs transition-all ${
                        simCurrentStatus === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t383}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {simPackages.map((pk, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimPackageLevel(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        simPackageLevel === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {pk.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t384}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-5">
                {c.t385}
              </h3>

              <div className="space-y-4 mb-6">
                <div className="bg-night-800 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-white/70 font-bold block">{c.t386}</span>
                    <span className="text-[11px] text-brand-300 font-bold">{c.t387}</span>
                  </div>
                  <span className="text-2xl md:text-3xl font-bold text-white">
                    +{estimatedMonthlyTraffic.toLocaleString()}
                  </span>
                </div>

                <div className="bg-night-800 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-white/70 font-bold block">{c.t388}</span>
                    <span className="text-[11px] text-brand-300 font-bold">{c.t389}</span>
                  </div>
                  <span className="text-2xl md:text-3xl font-bold text-brand-300">
                    +{estimatedMonthlyLeads.toLocaleString()}
                  </span>
                </div>

                <div className="bg-emerald-950 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-brand-200 font-bold block">{c.t390}</span>
                    <span className="text-[11px] text-brand-300 font-bold">{c.t391}</span>
                  </div>
                  <span className="text-2xl font-bold text-white" dir="ltr">
                    ${savedAdSpendMonthly.toLocaleString()}/mo
                  </span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  fmt(c.t392, simIndustries[simIndustry].name, simCountries[simTargetCountry].name, simPackages[simPackageLevel].label)
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t393}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t394}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t395}{" "}<span className="text-brand-300">{c.t396}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t397}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {platformSeoMatrix.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformSeoTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all ${
                  activePlatformSeoTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-80 block mb-1">{plat.badge}</span>
                <span>{plat.platform}</span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {platformSeoMatrix[activePlatformSeoTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-8">
              {platformSeoMatrix[activePlatformSeoTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {platformSeoMatrix[activePlatformSeoTab].techPoints.map((pt, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.08] flex items-start gap-2.5"
                >
                  <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-bold text-white text-xs md:text-sm">{pt}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(fmt(c.t398, platformSeoMatrix[activePlatformSeoTab].platform))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{c.t399}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t400}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t401}{" "}<span className="text-brand-300">{c.t402}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t403}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {regionalSeoStrategies.map((reg, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMarketTab(idx)}
                className={`p-4 rounded-2xl border text-start font-bold text-xs md:text-sm transition-all flex flex-col justify-between ${
                  activeMarketTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-xl mb-1 block">{reg.flag}</span>
                <span>{reg.market}</span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {regionalSeoStrategies[activeMarketTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-6">
              {regionalSeoStrategies[activeMarketTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {regionalSeoStrategies[activeMarketTab].highlights.map((hl, hIdx) => (
                <div key={hIdx} className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-start gap-2.5 shadow-sm">
                  <FaCheckDouble className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-bold text-white/90 text-xs md:text-sm">{hl}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(fmt(c.t404, regionalSeoStrategies[activeMarketTab].market))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-3.5 rounded-xl border border-white/10 transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5 text-brand-300" />
              <span>{c.t405}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t406}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t407}{" "}<span className="text-brand-300">{c.t336}</span>{" "}{c.t408}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t409}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {seoDiagnostics.map((diag, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDiagnosticTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeDiagnosticTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span>{diag.problem}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeDiagnosticTab === idx ? "text-brand-300" : "text-subtle"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t410}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{seoDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t411}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {seoDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaChartBar className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t412}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {seoDiagnostics[activeDiagnosticTab].expectedOutcome}
                </div>
                <a
                  href={getWhatsappLink(fmt(c.t413, seoDiagnostics[activeDiagnosticTab].problem))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t414}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t415}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t416}{" "}<span className="text-brand-300">{c.t417}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t418}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {auditChecklistCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAuditCategory(idx)}
                className={`p-4 rounded-2xl border text-start font-bold text-sm md:text-base transition-all ${
                  activeAuditCategory === idx
                    ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                {cat.catName}
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-6 md:p-10 shadow-lg space-y-3.5">
            {auditChecklistCategories[activeAuditCategory].items.map((item, iIdx) => (
              <div
                key={iIdx}
                className="bg-white/[0.03] p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-brand-300 w-5 h-5 flex-shrink-0" />
                  <span className="font-bold text-white text-xs md:text-base">{item.title}</span>
                </div>
                <span className="bg-night-900 text-brand-300 text-[11px] font-bold px-3 py-1 rounded-full self-start sm:self-center whitespace-nowrap">
                  {c.t419}{" "}{item.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t420}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t421}{" "}<span className="text-brand-300">{c.t422}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t423}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {seoIndustries.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustrySeoTab(idx)}
                  className={`w-full text-start p-4 rounded-2xl font-bold text-base transition-all border flex items-center justify-between ${
                    activeIndustrySeoTab === idx
                      ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                      : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                  }`}
                >
                  <span>{ind.sector}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {seoIndustries[activeIndustrySeoTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-6">
                {seoIndustries[activeIndustrySeoTab].desc}
              </p>

              <h4 className="font-bold text-brand-300 text-base mb-4">
                {c.t424}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {seoIndustries[activeIndustrySeoTab].deliverables.map((del, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.08] flex items-start gap-2.5 shadow-sm"
                  >
                    <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="font-bold text-white/90 text-xs md:text-sm">{del}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(fmt(c.t425, seoIndustries[activeIndustrySeoTab].sector))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-4 rounded-xl border border-white/10 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-brand-300" />
                <span>{c.t426}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t427}{" "}<span className="text-brand-300">{c.t428}</span>{" "}{c.t429}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t430}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t431}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t432}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t433}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t434}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {seoComparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white text-xs md:text-sm bg-white/[0.02]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-brand-300 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-brand-300 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.ourSeo}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-muted text-xs md:text-sm">
                        {row.paidAds}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.cheapSeo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t435}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t436}{" "}<span className="text-brand-300">{c.t437}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t438}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {seoPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-card p-8 flex flex-col justify-between border transition-all ${
                  pkg.featured
                    ? "bg-night-900 text-white border-white/10 shadow-[0_25px_60px_-15px_rgba(16,185,129,0.35)] lg:-translate-y-4"
                    : "bg-white/[0.03] text-white border-white/10 shadow-lg"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-xs font-bold mb-4 ${
                      pkg.featured
                        ? "bg-brand-400 text-night-950"
                        : "bg-brand-400/10 text-brand-300 border border-white/10"
                    }`}
                  >
                    {pkg.badge}
                  </span>

                  <h3 className="text-2xl font-bold mb-3">{pkg.name}</h3>
                  <p
                    className={`text-sm font-bold mb-6 leading-relaxed ${
                      pkg.featured ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {pkg.desc}
                  </p>

                  <div
                    className={`border-t pt-6 mb-8 space-y-3 ${
                      pkg.featured ? "border-white/10" : "border-white/[0.06]"
                    }`}
                  >
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-bold">
                        <FaCheckCircle
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                            pkg.featured ? "text-brand-300" : "text-brand-300"
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={getWhatsappLink(fmt(c.t439, pkg.name))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={pkg.cta}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-center flex items-center justify-center gap-2 transition-all shadow-md ${
                    pkg.featured
                      ? "bg-brand-400 hover:bg-brand-300 text-night-950"
                      : "bg-brand-400 hover:bg-brand-300 text-night-950"
                  }`}
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>{pkg.cta}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="free-audit-section"
        className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white/[0.03] text-white rounded-card border border-white/10 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs font-bold inline-block mb-3">
                {c.t440}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
                {c.t441}{" "}<span className="text-brand-300">{c.t442}</span>{" "}{c.t443}
              </h2>
              <p className="text-muted font-bold text-sm md:text-base">
                {c.t444}
              </p>
            </div>

            <form onSubmit={handleAuditSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t445}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={auditName}
                      onChange={(e) => setAuditName(e.target.value)}
                      placeholder={c.t446}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 ps-10 pe-4 text-sm font-bold text-white outline-none"
                    />
                    <FaUserCheck className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t447}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={auditPhone}
                      onChange={(e) => setAuditPhone(e.target.value)}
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
                    {c.t448}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={auditEmail}
                      onChange={(e) => setAuditEmail(e.target.value)}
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
                    {c.t449}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={auditWebsiteUrl}
                      onChange={(e) => setAuditWebsiteUrl(e.target.value)}
                      placeholder={c.t450}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-bold text-white outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaGlobe className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t451}
                  </label>
                  <select
                    value={auditTargetMarket}
                    onChange={(e) => setAuditTargetMarket(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t001}>{c.t001}</option>
                    <option value={c.t452}>{c.t452}</option>
                    <option value={c.t453}>{c.t453}</option>
                    <option value={c.t454}>{c.t454}</option>
                    <option value={c.t455}>{c.t455}</option>
                  </select>
                </div>
              </div>

              {auditError && (
                <div className="bg-amber-50 border border-amber-500 text-amber-900 px-4 py-3 rounded-xl text-xs md:text-sm font-bold">
                  ⚠️ {auditError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg py-4 px-8 rounded-2xl shadow-lg border border-brand-400/40 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t456}</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 border-s-4 border-white/10 ps-4">
            {c.t457}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t458}{" "}<strong className="text-white">{c.t306}</strong>{" "}{c.t459}{" "}<strong className="text-brand-300">{c.t460}</strong>.
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t461}
            </h3>
            <p>
              {c.t462}{" "}<strong className="text-white">{c.t463}</strong>{c.t464}{" "}<strong className="text-brand-300">JSON-LD Schema</strong>{" "}{c.t465}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t466}
            </h3>
            <p>
              {c.t467}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t468}
            </h3>
            <p>
              {c.t469}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t470}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t471}{" "}<span className="text-brand-300">{c.t306}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {seoFaqs.map((faq, idx) => (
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
            {c.t472}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t473}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t474)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t475}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t476}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t477}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t478}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}