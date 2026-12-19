"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import PagePortrait from "@/components/PagePortrait";

import React, { useState } from "react";
import Link from "next/link";
import ServiceTextLink from "@/components/ServiceTextLink";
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
  FaFileInvoiceDollar,
  FaBullseye,
  FaRegClock,
  FaCheckDouble,
  FaTools,
  FaStethoscope,
  FaGraduationCap,
  FaBriefcase,
  FaFilter,
  FaMagnet,
  FaPercentage,
  FaChartPie
} from "react-icons/fa";

export default function LandingPagesServiceClient({
  c,
  faq,
  contactHref,
  portraitAlt,
  chatgptAdsArticleHref,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
  chatgptAdsArticleHref: string;
}) {
  const [activePlatformTab, setActivePlatformTab] = useState<number>(0);
  const [activeAnatomyTab, setActiveAnatomyTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeTrackingTab, setActiveTrackingTab] = useState<number>(0);
  const [activeLeakTab, setActiveLeakTab] = useState<number>(0);
  const [activeGoal, setActiveGoal] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [calcVisitors, setCalcVisitors] = useState<number>(1);
  const [calcOrderValue, setCalcOrderValue] = useState<number>(1);
  const [calcPageType, setCalcPageType] = useState<number>(0);
  const [calcTechChoice, setCalcTechChoice] = useState<number>(0);

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const landingStats = [
    {
      number: "+380%",
      label: c.t001,
      desc: c.t002,
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />
    },
    {
      number: "< 0.8s",
      label: c.t003,
      desc: c.t004,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "100%",
      label: c.t005,
      desc: c.t006,
      icon: <FaBullseye className="w-8 h-8 text-brand-300" />
    },
    {
      number: "-45%",
      label: c.t007,
      desc: c.t008,
      icon: <FaPercentage className="w-8 h-8 text-brand-300" />
    }
  ];

  const landingPageTypes = [
    {
      icon: <FaMagnet className="w-9 h-9" />,
      title: c.t009,
      badge: c.t010,
      description:
        c.t011,
      features: [
        c.t012,
        c.t013,
        c.t014,
        c.t015
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: c.t016,
      badge: c.t017,
      description:
        c.t018,
      features: [
        c.t019,
        c.t020,
        c.t021,
        c.t022
      ]
    },
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: c.t023,
      badge: c.t024,
      description:
        c.t025,
      features: [
        c.t026,
        c.t027,
        c.t028,
        c.t029
      ]
    },
    {
      icon: <FaStethoscope className="w-9 h-9" />,
      title: c.t030,
      badge: c.t031,
      description:
        c.t032,
      features: [
        c.t033,
        c.t034,
        c.t035,
        c.t036
      ]
    },
    {
      icon: <FaGraduationCap className="w-9 h-9" />,
      title: c.t037,
      badge: c.t038,
      description:
        c.t039,
      features: [
        c.t040,
        c.t041,
        c.t042,
        c.t043
      ]
    },
    {
      icon: <FaMobileAlt className="w-9 h-9" />,
      title: c.t044,
      badge: c.t045,
      description:
        c.t046,
      features: [
        c.t047,
        c.t048,
        c.t049,
        c.t050
      ]
    }
  ];

  const adPlatforms = [
    {
      platformName: c.t051,
      badge: c.t052,
      title: c.t053,
      description:
        c.t054,
      optimizations: [
        c.t055,
        c.t056,
        c.t057,
        c.t058
      ],
      targetMarkets: c.t059
    },
    {
      platformName: c.t060,
      badge: c.t061,
      title: c.t062,
      description:
        c.t063,
      optimizations: [
        c.t064,
        c.t065,
        c.t066,
        c.t067
      ],
      targetMarkets: c.t068
    },
    {
      platformName: c.t069,
      badge: c.t070,
      title: c.t071,
      description:
        c.t072,
      optimizations: [
        c.t073,
        c.t074,
        c.t075,
        c.t076
      ],
      targetMarkets: c.t077
    },
    {
      platformName: c.t078,
      badge: c.t079,
      title: c.t080,
      description:
        c.t081,
      optimizations: [
        c.t082,
        c.t083,
        c.t084,
        c.t085
      ],
      targetMarkets: c.t086
    }
  ];

  const anatomyLayers = [
    {
      layerNum: c.t087,
      layerName: c.t088,
      desc: c.t089,
      keyElements: [
        c.t090,
        c.t091,
        c.t092,
        c.t093
      ]
    },
    {
      layerNum: c.t094,
      layerName: c.t095,
      desc: c.t096,
      keyElements: [
        c.t097,
        c.t098,
        c.t099,
        c.t100
      ]
    },
    {
      layerNum: c.t101,
      layerName: c.t102,
      desc: c.t103,
      keyElements: [
        c.t104,
        c.t105,
        c.t106,
        c.t107
      ]
    },
    {
      layerNum: c.t108,
      layerName: c.t109,
      desc: c.t110,
      keyElements: [
        c.t111,
        c.t112,
        c.t113,
        c.t114
      ]
    }
  ];

  const visitorOptions = [
    { label: c.t115, count: 5000 },
    { label: c.t116, count: 15000 },
    { label: c.t117, count: 30000 },
    { label: c.t118, count: 50000 }
  ];

  const orderValueOptions = [
    { label: c.t119, avgDesc: c.t120 },
    { label: c.t121, avgDesc: c.t122 },
    { label: c.t123, avgDesc: c.t124 }
  ];

  const pageTypeOptions = [
    { label: c.t125, oldConv: "1.2%", newConv: "4.8%" },
    { label: c.t126, oldConv: "0.9%", newConv: "3.6%" },
    { label: c.t127, oldConv: "1.5%", newConv: "5.5%" }
  ];

  const techChoiceOptions = [
    { label: c.t128, speed: c.t129 },
    { label: c.t130, speed: c.t131 }
  ];

  const currentVisitors = visitorOptions[calcVisitors].count;
  const oldLeadsCount = Math.round(currentVisitors * 0.012);
  const newLeadsCount = Math.round(currentVisitors * 0.045);

  const trackingEcosystem = [
    {
      tabName: c.t132,
      title: c.t133,
      desc: c.t134,
      systems: [
        c.t135,
        c.t136,
        c.t137,
        "Google Tag Manager (Server & Web Containers)",
        c.t138,
        "Google Analytics 4 (GA4 Custom Funnel Events)"
      ]
    },
    {
      tabName: c.t139,
      title: c.t140,
      desc: c.t141,
      systems: [
        c.t142,
        c.t143,
        c.t144,
        c.t145,
        c.t146,
        c.t147
      ]
    },
    {
      tabName: c.t148,
      title: c.t149,
      desc: c.t150,
      systems: [
        c.t151,
        c.t152,
        c.t153,
        c.t154,
        c.t155,
        c.t156
      ]
    }
  ];

  const adLeaks = [
    {
      leakTitle: c.t157,
      symptom: c.t158,
      ourFix:
        c.t159,
      savedMetric: c.t160
    },
    {
      leakTitle: c.t161,
      symptom: c.t162,
      ourFix:
        c.t163,
      savedMetric: c.t164
    },
    {
      leakTitle: c.t165,
      symptom: c.t166,
      ourFix:
        c.t167,
      savedMetric: c.t168
    },
    {
      leakTitle: c.t169,
      symptom: c.t170,
      ourFix:
        c.t171,
      savedMetric: c.t172
    }
  ];

  const industrySolutions = [
    {
      sectorName: c.t173,
      title: c.t174,
      desc: c.t175,
      deliverables: [
        c.t176,
        c.t177,
        c.t178,
        c.t179
      ]
    },
    {
      sectorName: c.t180,
      title: c.t181,
      desc: c.t182,
      deliverables: [
        c.t183,
        c.t184,
        c.t185,
        c.t186
      ]
    },
    {
      sectorName: c.t187,
      title: c.t188,
      desc: c.t189,
      deliverables: [
        c.t190,
        c.t191,
        c.t192,
        c.t193
      ]
    },
    {
      sectorName: c.t194,
      title: c.t195,
      desc: c.t196,
      deliverables: [
        c.t197,
        c.t198,
        c.t199,
        c.t200
      ]
    },
    {
      sectorName: c.t201,
      title: c.t202,
      desc: c.t203,
      deliverables: [
        c.t204,
        c.t205,
        c.t206,
        c.t207
      ]
    }
  ];

  const comparisonTable = [
    {
      criteria: c.t208,
      ourLandingPage: c.t209,
      normalWebsite: c.t210,
      cheapTemplates: c.t211
    },
    {
      criteria: c.t212,
      ourLandingPage: c.t213,
      normalWebsite: c.t214,
      cheapTemplates: c.t215
    },
    {
      criteria: c.t216,
      ourLandingPage: c.t217,
      normalWebsite: c.t218,
      cheapTemplates: c.t219
    },
    {
      criteria: c.t220,
      ourLandingPage: c.t221,
      normalWebsite: c.t222,
      cheapTemplates: c.t223
    },
    {
      criteria: c.t224,
      ourLandingPage: c.t225,
      normalWebsite: c.t226,
      cheapTemplates: c.t227
    }
  ];

  const workflowSteps = [
    {
      num: "01",
      title: c.t228,
      desc: c.t229
    },
    {
      num: "02",
      title: c.t230,
      desc: c.t231
    },
    {
      num: "03",
      title: c.t232,
      desc: c.t233
    },
    {
      num: "04",
      title: c.t234,
      desc: c.t235
    },
    {
      num: "05",
      title: c.t236,
      desc: c.t237
    },
    {
      num: "06",
      title: c.t238,
      desc: c.t239
    }
  ];

  const landingPackages = [
    {
      name: c.t240,
      badge: c.t241,
      featured: false,
      desc: c.t242,
      features: [
        c.t243,
        c.t244,
        c.t245,
        c.t246,
        c.t247,
        c.t248,
        c.t249,
        c.t250
      ],
      cta: c.t251
    },
    {
      name: c.t252,
      badge: c.t253,
      featured: true,
      desc: c.t254,
      features: [
        c.t255,
        c.t256,
        c.t257,
        c.t258,
        c.t259,
        c.t260,
        c.t261,
        c.t262
      ],
      cta: c.t263
    },
    {
      name: c.t264,
      badge: c.t265,
      featured: false,
      desc: c.t266,
      features: [
        c.t267,
        c.t268,
        c.t269,
        c.t270,
        c.t271,
        c.t272,
        c.t273,
        c.t274
      ],
      cta: c.t275
    }
  ];

  const landingFaqs = faq;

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
                <FaBullseye className="text-brand-300 w-4 h-4" />
                <span>{c.t276}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.25] mb-6">
                {c.t277}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t278}</span>{" "}{c.t279}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                <ServiceTextLink text={c.t280} anchor="حرق ميزانيتك الإعلانية" href={chatgptAdsArticleHref} />{" "}<strong className="text-white">{c.t281}</strong>{" "}{c.t282}{" "}<strong className="text-brand-300">Copywriting</strong>{c.t283}{" "}<strong className="text-white">(Meta, TikTok, Snap, Google Ads)</strong>{" "}{c.t284}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t285,
                  c.t286,
                  c.t287,
                  c.t288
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
                  href={getWhatsappLink(c.t289)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t290}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t291}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title={c.t292}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t293}</span>
                  <FaArrowLeft className="w-4 h-4 text-brand-300 ltr:-scale-x-100" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <PagePortrait portrait="standing" alt={portraitAlt} priority className="max-w-[200px]" />
              <div className="relative z-10 -mt-24 backdrop-blur bg-white/[0.03] rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] overflow-hidden">
                <div className="bg-night-900 px-4 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    conversion-funnel-engine.mp4
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-night-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title={c.t294}
                  />
                </div>

                <div className="p-4 bg-night-900 text-white grid grid-cols-3 gap-2 text-center border-t border-white/10">
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t295}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">99.9%</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t296}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">4.8%+ CRO</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t297}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">CAPI Ready</span>
                  </div>
                </div>

                <div className="p-4 bg-white/[0.03] flex items-center justify-between border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-brand-300 w-5 h-5" />
                    <span className="text-xs md:text-sm font-bold text-white/90">
                      {c.t298}
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink(c.t299)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t300}
                    className="text-xs md:text-sm font-bold text-brand-300 hover:text-brand-300 underline"
                  >
                    {c.t301}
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
            {landingStats.map((stat, idx) => (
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
              {c.t302}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t303}{" "}<span className="text-brand-300">{c.t304}</span>{" "}{c.t305}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t306}{" "}<strong className="text-white">{c.t307}</strong>{" "}{c.t308}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6"
            >
              <div className="bg-white/[0.02] p-6 md:p-8 rounded-card border border-white/10 shadow-xl">
                <div className="bg-night-900 text-white p-6 rounded-2xl border border-white/10 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaFilter className="w-7 h-7 text-brand-300" />
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {c.t309}
                    </h3>
                  </div>
                  <p className="text-white/70 font-bold text-sm leading-relaxed mb-5">
                    {c.t310}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      c.t311,
                      c.t312,
                      c.t313,
                      c.t314
                    ].map((pillar, pIdx) => (
                      <div
                        key={pIdx}
                        className="bg-night-800 border border-white/10 text-brand-300 px-3.5 py-2.5 rounded-xl text-xs font-bold"
                      >
                        ✓ {pillar}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/[0.08] mb-6">
                  <h4 className="font-bold text-white text-base md:text-lg mb-2">
                    {c.t315}
                  </h4>
                  <div className="space-y-2.5 text-xs md:text-sm font-bold">
                    <div className="p-3 rounded-xl bg-white/[0.04] text-white/75 border border-slate-300 flex items-center justify-between">
                      <span>{c.t316}</span>
                      <span className="font-bold text-white">{c.t317}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-brand-400/10 text-brand-300 border border-white/10 flex items-center justify-between">
                      <span>{c.t318}</span>
                      <span className="font-bold text-brand-300 text-base">{c.t319}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-400/10 text-white p-5 rounded-2xl border border-white/10">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {c.t320}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-200 font-bold">
                      {c.t321}
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink(c.t322)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t323}
                    className="bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-brand-300" />
                    <span>{c.t324}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaBolt className="w-6 h-6 text-brand-300" />,
                  title: c.t325,
                  desc: c.t326
                },
                {
                  icon: <FaBullseye className="w-6 h-6 text-brand-300" />,
                  title: c.t327,
                  desc: c.t328
                },
                {
                  icon: <FaFileInvoiceDollar className="w-6 h-6 text-brand-300" />,
                  title: c.t329,
                  desc: c.t330
                },
                {
                  icon: <FaChartPie className="w-6 h-6 text-brand-300" />,
                  title: c.t331,
                  desc: c.t332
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
              {c.t333}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t334}{" "}<span className="text-brand-300">{c.t335}</span>{" "}{c.t336}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t337}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landingPageTypes.map((lp, idx) => (
              <div
                key={idx}
               
               
               
               
               
                className="bg-white/[0.03] rounded-card border border-white/10 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.1)] p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="bg-brand-400/10 border border-white/10 text-brand-300 p-4 rounded-2xl">
                      {lp.icon}
                    </div>
                    <span className="bg-night-900 text-brand-300 border border-white/10 text-xs font-bold px-3 py-1.5 rounded-full">
                      {lp.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 leading-snug">
                    {lp.title}
                  </h3>

                  <p className="text-muted font-bold text-sm md:text-base leading-relaxed mb-6">
                    {lp.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 border-t border-white/[0.06] pt-5">
                    {lp.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs md:text-sm font-bold text-white/90"
                      >
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsappLink(fmt(c.t338, lp.title))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={fmt(c.t339, lp.title)}
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-sm md:text-base py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>{c.t340}</span>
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
              {c.t341}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t342}{" "}<span className="text-brand-300">Google, Snap, TikTok & Meta</span>
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t343}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {adPlatforms.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformTab(idx)}
                className={`p-4 rounded-2xl font-bold text-xs md:text-sm transition-all border text-start flex flex-col justify-between ${
                  activePlatformTab === idx
                    ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">{c.t344}</span>
                <span>{plat.platformName}</span>
              </button>
            ))}
          </div>

          <>
            <div
              key={activePlatformTab}
             
             
             
             
              className="bg-night-800 border border-white/10 rounded-card p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-brand-300 border border-white/10 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                    {adPlatforms[activePlatformTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-brand-300 mb-4">
                    {adPlatforms[activePlatformTab].title}
                  </h3>
                  <p className="text-white/80 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {adPlatforms[activePlatformTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {adPlatforms[activePlatformTab].optimizations.map((opt, oIdx) => (
                      <div key={oIdx} className="bg-night-900 p-3.5 rounded-xl border border-white/10 flex items-start gap-2.5">
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-white">{opt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-night-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-brand-300 font-bold text-xs block mb-1">
                      {c.t345}
                    </span>
                    <p className="text-white/70 font-bold text-xs md:text-sm">
                      {adPlatforms[activePlatformTab].targetMarkets}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-night-900 border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaRocket className="w-14 h-14 text-brand-300 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">
                    {c.t346}
                  </h4>
                  <p className="text-white/70 text-sm font-bold mb-6 leading-relaxed">
                    {c.t347}
                  </p>
                  <a
                    href={getWhatsappLink(fmt(c.t348, adPlatforms[activePlatformTab].platformName))}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t349}
                    className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t350}</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t351}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t352}{" "}<span className="text-brand-300">{c.t353}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t354}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {anatomyLayers.map((layer, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAnatomyTab(idx)}
                className={`p-4 rounded-2xl border text-start transition-all ${
                  activeAnatomyTab === idx
                    ? "bg-night-900 text-white border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className={`text-xs font-bold block mb-1 ${activeAnatomyTab === idx ? "text-brand-300" : "text-brand-300"}`}>
                  {layer.layerNum}
                </span>
                <span className="font-bold text-xs md:text-sm leading-snug block">
                  {layer.layerName}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-brand-400 text-night-950 px-4 py-1 rounded-full text-xs font-bold mb-3">
              {anatomyLayers[activeAnatomyTab].layerNum}{" "}{c.t355}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {anatomyLayers[activeAnatomyTab].layerName}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-6">
              {anatomyLayers[activeAnatomyTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {anatomyLayers[activeAnatomyTab].keyElements.map((el, eIdx) => (
                <div key={eIdx} className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-center gap-3 shadow-sm">
                  <FaCheckDouble className="text-brand-300 w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white/90 text-xs md:text-sm">{el}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t356}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t357}{" "}<span className="text-brand-300">{c.t358}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t359}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-card p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t360}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {visitorOptions.map((v, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVisitors(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcVisitors === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t361}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {pageTypeOptions.map((pt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcPageType(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                        calcPageType === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <span className="font-bold text-xs md:text-sm">{pt.label}</span>
                      <span className={`text-[11px] font-bold ${calcPageType === idx ? "text-brand-200" : "text-subtle"}`}>
                        {c.t362}{" "}{pt.oldConv}{" "}{c.t363}{" "}{pt.newConv}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t364}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {orderValueOptions.map((ov, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcOrderValue(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcOrderValue === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs mb-1">{ov.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{ov.avgDesc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t365}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {techChoiceOptions.map((tc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcTechChoice(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcTechChoice === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs md:text-sm mb-1">{tc.label}</div>
                      <div className={`text-[11px] font-bold ${calcTechChoice === idx ? "text-brand-200" : "text-subtle"}`}>
                        {c.t366}{" "}{tc.speed}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t367}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-4">
                {pageTypeOptions[calcPageType].label}
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-night-800 p-4 rounded-2xl border border-white/10 text-center">
                  <span className="text-xs text-subtle font-bold block mb-1">{c.t368}</span>
                  <span className="text-2xl font-bold text-white/70">{oldLeadsCount}</span>
                  <span className="text-[11px] text-subtle font-bold block mt-1">{c.t369}</span>
                </div>
                <div className="bg-emerald-950 p-4 rounded-2xl border border-white/10 text-center shadow-[0_0_20px_rgba(16,185,129,0.25)]">
                  <span className="text-xs text-brand-300 font-bold block mb-1">{c.t370}</span>
                  <span className="text-3xl font-bold text-brand-300">{newLeadsCount}</span>
                  <span className="text-[11px] text-brand-200 font-bold block mt-1">{c.t371}</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-b border-white/10 py-4 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t372}</span>
                  <span className="font-bold text-white">{techChoiceOptions[calcTechChoice].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t373}</span>
                  <span className="font-bold text-brand-300">{techChoiceOptions[calcTechChoice].speed}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t374}</span>
                  <span className="font-bold text-white">{c.t375}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  fmt(c.t376, pageTypeOptions[calcPageType].label, visitorOptions[calcVisitors].label, techChoiceOptions[calcTechChoice].label)
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t377}
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t378}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t379}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t380}{" "}<span className="text-brand-300">{c.t381}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t382}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {trackingEcosystem.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTrackingTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all ${
                  activeTrackingTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                {item.tabName}
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {trackingEcosystem[activeTrackingTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-8">
              {trackingEcosystem[activeTrackingTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 mb-8">
              {trackingEcosystem[activeTrackingTab].systems.map((sys, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-center gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-brand-300 w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white text-xs md:text-sm">{sys}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(fmt(c.t383, trackingEcosystem[activeTrackingTab].tabName))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t384}
              className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{c.t385}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t386}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t387}{" "}<span className="text-brand-300">{c.t388}</span>{c.t389}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t390}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {adLeaks.map((leak, idx) => (
              <button
                key={idx}
                onClick={() => setActiveLeakTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeLeakTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span>{leak.leakTitle}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeLeakTab === idx ? "text-brand-300" : "text-subtle"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t391}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{adLeaks[activeLeakTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t392}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {adLeaks[activeLeakTab].ourFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaChartLine className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t393}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {adLeaks[activeLeakTab].savedMetric}
                </div>
                <a
                  href={getWhatsappLink(fmt(c.t394, adLeaks[activeLeakTab].leakTitle))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t395}
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t396}</span>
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
              {c.t397}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t398}{" "}<span className="text-brand-300">{c.t399}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t400}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {industrySolutions.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-start p-4 rounded-2xl font-bold text-base transition-all border flex items-center justify-between ${
                    activeIndustryTab === idx
                      ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                      : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                  }`}
                >
                  <span>{ind.sectorName}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {industrySolutions[activeIndustryTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-6">
                {industrySolutions[activeIndustryTab].desc}
              </p>

              <h4 className="font-bold text-brand-300 text-base mb-4">
                {c.t401}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {industrySolutions[activeIndustryTab].deliverables.map((del, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.03] p-3.5 rounded-xl border border-white/[0.08] flex items-start gap-2.5 shadow-sm"
                  >
                    <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="font-bold text-white/90 text-xs md:text-sm">{del}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(fmt(c.t402, industrySolutions[activeIndustryTab].sectorName))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t403}
                className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-4 rounded-xl border border-white/10 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-brand-300" />
                <span>{c.t404}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t405}{" "}<span className="text-brand-300">{c.t406}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t407}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t408}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t409}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t410}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t411}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white text-xs md:text-sm bg-white/[0.02]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-brand-300 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-brand-300 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.ourLandingPage}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-muted text-xs md:text-sm">
                        {row.normalWebsite}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.cheapTemplates}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t412}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t413}{" "}<span className="text-brand-300">{c.t358}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t414}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-card p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-night-900 text-brand-300 font-bold text-xl flex items-center justify-center border border-white/10">
                      {step.num}
                    </span>
                    <span className="text-xs font-bold text-brand-300 bg-white/[0.03] px-3 py-1 rounded-full border border-white/[0.08]">
                      {c.t415}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted font-bold text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t416}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t417}{" "}<span className="text-brand-300">{c.t418}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t419}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {landingPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(fmt(c.t420, pkg.name))}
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

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 border-s-4 border-white/10 ps-4">
            {c.t421}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t422}{" "}<strong className="text-white">{c.t423}</strong>{c.t424}{" "}<strong className="text-brand-300">{c.t425}</strong>{" "}{c.t426}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t427}
            </h3>
            <p>
              {c.t428}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t429}
            </h3>
            <p>
              {c.t430}{" "}<strong className="text-white">Next.js</strong>{" "}{c.t431}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t432}
            </h3>
            <p>
              {c.t433}{" "}<strong className="text-white">{c.t434}</strong>{c.t435}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t436}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t437}{" "}<span className="text-brand-300">{c.t438}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {landingFaqs.map((faq, idx) => (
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
            {c.t439}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t440}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t441)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t442}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t443}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t444}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t445}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}