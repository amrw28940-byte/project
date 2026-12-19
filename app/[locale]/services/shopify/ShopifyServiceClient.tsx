"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import PagePortrait from "@/components/PagePortrait";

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
  FaBoxOpen,
  FaTags,
  FaPercentage,
  FaLanguage,
  FaEnvelope,
  FaPhoneAlt,
  FaPaperPlane,
  FaClipboardCheck,
  FaSlidersH,
  FaExchangeAlt,
  FaCubes,
  FaMagic
} from "react-icons/fa";

export default function ShopifyServiceClient({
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
  const [activeArchTab, setActiveArchTab] = useState<number>(0);
  const [activeCountryPaymentTab, setActiveCountryPaymentTab] = useState<number>(0);
  const [activeCroFeatureTab, setActiveCroFeatureTab] = useState<number>(0);
  const [activeCodeSnippetTab, setActiveCodeSnippetTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeDiagnosticTab, setActiveDiagnosticTab] = useState<number>(0);
  const [activeMigrationTab, setActiveMigrationTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [calcStoreType, setCalcStoreType] = useState<number>(0);
  const [calcTargetMarket, setCalcTargetMarket] = useState<number>(0);
  const [calcProductsCount, setCalcProductsCount] = useState<number>(1);
  const [calcLanguageSetup, setCalcLanguageSetup] = useState<number>(1);

  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [brandCategory, setBrandCategory] = useState<string>(c.t001);
  const [storeGoal, setStoreGoal] = useState<string>(c.t002);
  const [formError, setFormError] = useState<string>("");

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const handleShopifyFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setFormError(c.t003);
      return;
    }
    setFormError("");

    const message = fmt(c.t004, clientName, clientPhone, clientEmail || "غير محدد", brandCategory, storeGoal);

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const shopifyStats = [
    {
      number: "+130",
      label: c.t005,
      desc: c.t006,
      icon: <FaStore className="w-8 h-8 text-brand-300" />
    },
    {
      number: "96%+",
      label: c.t007,
      desc: c.t008,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "99.99%",
      label: c.t009,
      desc: c.t010,
      icon: <FaShieldAlt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "+240%",
      label: c.t011,
      desc: c.t012,
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />
    }
  ];

  const shopifyServices = [
    {
      icon: <FaStore className="w-9 h-9" />,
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
      icon: <FaCode className="w-9 h-9" />,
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
      icon: <FaLanguage className="w-9 h-9" />,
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
      icon: <FaRocket className="w-9 h-9" />,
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
      icon: <FaCreditCard className="w-9 h-9" />,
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
      icon: <FaTruck className="w-9 h-9" />,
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
      icon: <FaChartLine className="w-9 h-9" />,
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
      icon: <FaSearchDollar className="w-9 h-9" />,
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

  const shopifyArchitectures = [
    {
      tabName: c.t069,
      badge: c.t070,
      title: c.t071,
      description:
        c.t072,
      specs: [
        c.t073,
        c.t074,
        c.t075,
        c.t076
      ],
      recommendedFor: c.t077
    },
    {
      tabName: c.t078,
      badge: c.t079,
      title: c.t080,
      description:
        c.t081,
      specs: [
        c.t082,
        c.t083,
        c.t084,
        c.t085
      ],
      recommendedFor: c.t086
    },
    {
      tabName: c.t087,
      badge: c.t088,
      title: c.t089,
      description:
        c.t090,
      specs: [
        c.t091,
        c.t092,
        c.t093,
        c.t094
      ],
      recommendedFor: c.t095
    }
  ];

  const countryPaymentEcosystems = [
    {
      country: c.t096,
      flag: "🇪🇬",
      title: c.t097,
      desc: c.t098,
      paymentGateways: [
        c.t099,
        c.t100,
        c.t101,
        c.t102
      ],
      shippingPartners: [
        c.t103,
        c.t104,
        c.t105,
        c.t106
      ]
    },
    {
      country: c.t107,
      flag: "🇸🇦",
      title: c.t108,
      desc: c.t109,
      paymentGateways: [
        c.t110,
        c.t111,
        c.t112,
        c.t113
      ],
      shippingPartners: [
        c.t114,
        c.t115,
        c.t116,
        c.t117
      ]
    },
    {
      country: c.t118,
      flag: "🇦🇪",
      title: c.t119,
      desc: c.t120,
      paymentGateways: [
        c.t121,
        c.t122,
        c.t123,
        c.t124
      ],
      shippingPartners: [
        c.t125,
        "Aramex UAE & Jeebly & Fetchr",
        c.t126,
        c.t127
      ]
    },
    {
      country: c.t128,
      flag: "🇰🇼",
      title: c.t129,
      desc: c.t130,
      paymentGateways: [
        c.t131,
        c.t132,
        c.t133,
        c.t134
      ],
      shippingPartners: [
        c.t135,
        c.t136,
        c.t137,
        c.t138
      ]
    }
  ];

  const liquidCodeExamples = [
    {
      snippetTitle: c.t139,
      benefit: c.t140,
      code: c.t141
    },
    {
      snippetTitle: c.t142,
      benefit: c.t143,
      code: `{% comment %} Amr Salem SEO Fix: Force Clean Product URL in Collections {% endcomment %}
<a href="{{ product.url }}" class="product-card__link" title="{{ product.title | escape }}">
  {{ product.title }}
</a>
{% comment %} Instead of default: {{ product.url | within: collection }} {% endcomment %}
<link rel="canonical" href="{{ canonical_url }}" />`
    },
    {
      snippetTitle: c.t144,
      benefit: c.t145,
      code: c.t146
    }
  ];

  const calcStoreTypes = [
    {
      title: c.t147,
      arch: "Shopify OS 2.0 Custom RTL Theme",
      duration: c.t148,
      desc: c.t149
    },
    {
      title: c.t150,
      arch: "Advanced Custom Liquid + CRO Suite",
      duration: c.t151,
      desc: c.t152
    },
    {
      title: c.t153,
      arch: "Next.js 15 Front-End + Shopify Storefront API",
      duration: c.t154,
      desc: c.t155
    },
    {
      title: c.t156,
      arch: "Liquid Code Refactoring + Speed & SEO Fix",
      duration: c.t157,
      desc: c.t158
    }
  ];

  const calcMarkets = [
    { label: c.t159, gateways: "Paymob, ValU, COD, Bosta" },
    { label: c.t160, gateways: "Mada, Tabby, Tamara, SMSA" },
    { label: c.t161, gateways: "Stripe, KNET, Tabby, Quiqup" },
    { label: c.t162, gateways: "Multi-Currency & DHL/Aramex" }
  ];

  const calcProductsOptions = [
    { label: c.t163, setupNote: c.t164 },
    { label: c.t165, setupNote: c.t166 },
    { label: c.t167, setupNote: c.t168 }
  ];

  const calcLangOptions = [
    { label: c.t169, langCode: "Arabic RTL Native" },
    { label: c.t170, langCode: "Bilingual AR / EN + Hreflang SEO" }
  ];

  const shopifyDiagnostics = [
    {
      problem: c.t171,
      symptom: c.t172,
      engineeringFix:
        c.t173,
      resultMetric: c.t174
    },
    {
      problem: c.t175,
      symptom: c.t176,
      engineeringFix:
        c.t177,
      resultMetric: c.t178
    },
    {
      problem: c.t179,
      symptom: c.t180,
      engineeringFix:
        c.t181,
      resultMetric: c.t182
    },
    {
      problem: c.t183,
      symptom: c.t184,
      engineeringFix:
        c.t185,
      resultMetric: c.t186
    }
  ];

  const migrationPaths = [
    {
      fromPlatform: c.t187,
      title: c.t188,
      desc: c.t189
    },
    {
      fromPlatform: c.t190,
      title: c.t191,
      desc: c.t192
    },
    {
      fromPlatform: c.t193,
      title: c.t194,
      desc: c.t195
    }
  ];

  const shopifyIndustries = [
    {
      sector: c.t196,
      title: c.t197,
      desc: c.t198,
      deliverables: [
        c.t199,
        c.t200,
        c.t201,
        c.t202
      ]
    },
    {
      sector: c.t203,
      title: c.t204,
      desc: c.t205,
      deliverables: [
        c.t206,
        c.t207,
        c.t208,
        c.t209
      ]
    },
    {
      sector: c.t210,
      title: c.t211,
      desc: c.t212,
      deliverables: [
        c.t213,
        c.t214,
        c.t215,
        c.t216
      ]
    },
    {
      sector: c.t217,
      title: c.t218,
      desc: c.t219,
      deliverables: [
        c.t220,
        c.t221,
        c.t222,
        c.t223
      ]
    },
    {
      sector: c.t224,
      title: c.t225,
      desc: c.t226,
      deliverables: [
        c.t227,
        c.t228,
        c.t229,
        c.t230
      ]
    }
  ];

  const shopifyComparisonTable = [
    {
      criteria: c.t231,
      withUs: c.t232,
      cheapSetup: c.t233,
      otherPlatforms: c.t234
    },
    {
      criteria: c.t235,
      withUs: c.t236,
      cheapSetup: c.t237,
      otherPlatforms: c.t238
    },
    {
      criteria: c.t239,
      withUs: c.t240,
      cheapSetup: c.t241,
      otherPlatforms: c.t242
    },
    {
      criteria: c.t243,
      withUs: c.t244,
      cheapSetup: c.t245,
      otherPlatforms: c.t246
    },
    {
      criteria: c.t247,
      withUs: c.t248,
      cheapSetup: c.t249,
      otherPlatforms: c.t250
    }
  ];

  const shopifyPackages = [
    {
      name: c.t251,
      badge: c.t252,
      featured: false,
      desc: c.t253,
      features: [
        c.t254,
        c.t255,
        c.t256,
        c.t257,
        c.t258,
        c.t259,
        c.t260,
        c.t261
      ],
      cta: c.t262
    },
    {
      name: c.t263,
      badge: c.t264,
      featured: true,
      desc: c.t265,
      features: [
        c.t266,
        c.t267,
        c.t268,
        c.t269,
        c.t270,
        c.t271,
        c.t272,
        c.t273
      ],
      cta: c.t274
    },
    {
      name: c.t275,
      badge: c.t276,
      featured: false,
      desc: c.t277,
      features: [
        c.t278,
        c.t279,
        c.t280,
        c.t281,
        c.t282,
        c.t283,
        c.t284,
        c.t285
      ],
      cta: c.t286
    }
  ];

  const shopifyFaqs = faq;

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
                <FaShoppingCart className="text-brand-300 w-4 h-4" />
                <span>{c.t287}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.22] mb-6">
                {c.t288}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t289}</span>{" "}{c.t290}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t291}{" "}<strong className="text-white">{c.t292}</strong>{" "}{c.t293}{" "}<strong className="text-brand-300">RTL</strong>{c.t294}{" "}<strong className="text-white">{c.t295}</strong>{" "}{c.t296}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t297,
                  c.t298,
                  c.t299,
                  c.t300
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
                  href={getWhatsappLink(c.t301)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t302}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t303}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title={c.t304}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t305}</span>
                  <FaArrowLeft className="w-4 h-4 text-brand-300 ltr:-scale-x-100" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <PagePortrait portrait="desk" alt={portraitAlt} priority className="max-w-[440px]" />
              <div className="relative z-10 -mt-24 backdrop-blur bg-white/[0.03] rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] overflow-hidden">
                <div className="bg-night-900 px-4 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    shopify-plus-storefront.liquid
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-night-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title={c.t306}
                  />
                </div>

                <div className="p-4 bg-night-900 text-white grid grid-cols-3 gap-2 text-center border-t border-white/10">
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t307}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">OS 2.0 / Next.js</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t308}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">97/100 Speed</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t309}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">RTL + BNPL</span>
                  </div>
                </div>

                <div className="p-4 bg-white/[0.03] flex items-center justify-between border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-brand-300 w-5 h-5" />
                    <span className="text-xs md:text-sm font-bold text-white/90">
                      {c.t310}
                    </span>
                  </div>
                  <a
                    href="#shopify-order-form"
                    title={c.t311}
                    className="text-xs md:text-sm font-bold text-brand-300 hover:text-brand-300 underline"
                  >
                    {c.t312}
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
            {shopifyStats.map((stat, idx) => (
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
              {c.t313}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t314}{" "}<span className="text-brand-300">{c.t315}</span>{c.t316}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t317}{" "}<strong className="text-white">{c.t318}</strong>{" "}{c.t319}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6"
            >
              <div className="bg-white/[0.02] p-6 md:p-8 rounded-card border border-white/10 shadow-xl">
                <div className="bg-night-900 text-white p-6 rounded-2xl border border-white/10 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaCubes className="w-8 h-8 text-brand-300" />
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {c.t320}
                    </h3>
                  </div>
                  <p className="text-white/70 font-bold text-sm leading-relaxed mb-5">
                    {c.t321}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      c.t322,
                      c.t323,
                      c.t324,
                      c.t325,
                      c.t326,
                      c.t327,
                      c.t328,
                      c.t329
                    ].map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="bg-night-800 border border-white/10 text-brand-300 px-3 py-2 rounded-xl text-xs font-bold"
                      >
                        ✓ {feat}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-400/10 text-white p-5 rounded-2xl border border-white/10">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {c.t330}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-200 font-bold">
                      {c.t331}
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink(c.t332)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-brand-300" />
                    <span>{c.t333}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaLanguage className="w-6 h-6 text-brand-300" />,
                  title: c.t334,
                  desc: c.t335
                },
                {
                  icon: <FaBolt className="w-6 h-6 text-brand-300" />,
                  title: c.t336,
                  desc: c.t337
                },
                {
                  icon: <FaCreditCard className="w-6 h-6 text-brand-300" />,
                  title: c.t338,
                  desc: c.t339
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-brand-300" />,
                  title: c.t340,
                  desc: c.t341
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
              {c.t342}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t343}{" "}<span className="text-brand-300">{c.t344}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t345}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shopifyServices.map((srv, idx) => (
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
                  href={getWhatsappLink(fmt(c.t346, srv.title))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={fmt(c.t347, srv.title)}
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{c.t348}</span>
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
              {c.t349}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t350}{" "}<span className="text-brand-300">Shopify Liquid OS 2.0</span>{" "}{c.t351}{" "}<span className="text-brand-300">Headless Next.js</span>{c.t316}
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t352}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {shopifyArchitectures.map((arch, idx) => (
              <button
                key={idx}
                onClick={() => setActiveArchTab(idx)}
                className={`p-5 rounded-2xl font-bold text-xs md:text-base transition-all border text-start flex flex-col justify-between ${
                  activeArchTab === idx
                    ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">{c.t353}</span>
                <span>{arch.tabName}</span>
              </button>
            ))}
          </div>

          <>
            <div
              key={activeArchTab}
             
             
             
             
              className="bg-night-800 border border-white/10 rounded-card p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-brand-300 border border-white/10 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                    {shopifyArchitectures[activeArchTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-brand-300 mb-4">
                    {shopifyArchitectures[activeArchTab].title}
                  </h3>
                  <p className="text-white/80 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {shopifyArchitectures[activeArchTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {shopifyArchitectures[activeArchTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-night-900 p-3.5 rounded-xl border border-white/10 flex items-start gap-2.5">
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-white">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-night-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-brand-300 font-bold text-xs block mb-1">
                      {c.t354}
                    </span>
                    <p className="text-white/70 font-bold text-xs md:text-sm">
                      {shopifyArchitectures[activeArchTab].recommendedFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-night-900 border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaLaptopCode className="w-14 h-14 text-brand-300 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">
                    {c.t355}
                  </h4>
                  <p className="text-white/70 text-sm font-bold mb-6 leading-relaxed">
                    {c.t356}
                  </p>
                  <a
                    href={getWhatsappLink(fmt(c.t357, shopifyArchitectures[activeArchTab].tabName))}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t358}</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t359}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t360}{" "}<span className="text-brand-300">{c.t361}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t362}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {countryPaymentEcosystems.map((eco, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCountryPaymentTab(idx)}
                className={`p-4 rounded-2xl border text-start font-bold text-xs md:text-sm transition-all flex flex-col justify-between ${
                  activeCountryPaymentTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg scale-[1.02]"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-xl mb-1 block">{eco.flag}</span>
                <span>{eco.country}</span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {countryPaymentEcosystems[activeCountryPaymentTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-8">
              {countryPaymentEcosystems[activeCountryPaymentTab].desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/10 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/[0.06] pb-3">
                  <FaCreditCard className="text-brand-300 w-6 h-6" />
                  <h4 className="font-bold text-white text-lg">{c.t363}</h4>
                </div>
                <ul className="space-y-3">
                  {countryPaymentEcosystems[activeCountryPaymentTab].paymentGateways.map((pg, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-bold text-white/90">
                      <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{pg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/10 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/[0.06] pb-3">
                  <FaTruck className="text-brand-300 w-6 h-6" />
                  <h4 className="font-bold text-white text-lg">{c.t364}</h4>
                </div>
                <ul className="space-y-3">
                  {countryPaymentEcosystems[activeCountryPaymentTab].shippingPartners.map((sp, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-bold text-white/90">
                      <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={getWhatsappLink(fmt(c.t365, countryPaymentEcosystems[activeCountryPaymentTab].country))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{c.t366}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t367}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t368}{" "}<span className="text-brand-300">{c.t315}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t369}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-card p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t370}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcStoreTypes.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcStoreType(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcStoreType === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {st.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t371}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcMarkets.map((mk, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcTargetMarket(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs transition-all ${
                        calcTargetMarket === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {mk.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t372}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {calcProductsOptions.map((po, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcProductsCount(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcProductsCount === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs mb-1">{po.label}</div>
                      <div className="text-[10px] opacity-80 font-bold">{po.setupNote}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t373}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcLangOptions.map((lo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcLanguageSetup(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcLanguageSetup === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {lo.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t374}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-3">
                {calcStoreTypes[calcStoreType].title}
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {calcStoreTypes[calcStoreType].desc}
              </p>

              <div className="space-y-3 border-t border-b border-white/10 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t375}</span>
                  <span className="font-bold text-white">{calcStoreTypes[calcStoreType].arch}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t376}</span>
                  <span className="font-bold text-brand-300">{calcStoreTypes[calcStoreType].duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t377}</span>
                  <span className="font-bold text-white">{calcMarkets[calcTargetMarket].gateways}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t378}</span>
                  <span className="font-bold text-brand-300">{calcProductsOptions[calcProductsCount].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t379}</span>
                  <span className="font-bold text-white">{calcLangOptions[calcLanguageSetup].langCode}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  fmt(c.t380, calcStoreTypes[calcStoreType].title, calcMarkets[calcTargetMarket].label, calcProductsOptions[calcProductsCount].label, calcLangOptions[calcLanguageSetup].label)
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t381}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t382}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t383}{" "}<span className="text-brand-300">Shopify Liquid</span>{" "}{c.t384}
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t385}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {liquidCodeExamples.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCodeSnippetTab(idx)}
                  className={`w-full p-5 rounded-2xl border text-start transition-all ${
                    activeCodeSnippetTab === idx
                      ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                      : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                  }`}
                >
                  <div className="font-bold text-sm md:text-base mb-1.5 flex items-center justify-between gap-2">
                    <span>{ex.snippetTitle}</span>
                    <FaCode className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <p className={`text-xs font-bold leading-relaxed ${activeCodeSnippetTab === idx ? "text-white" : "text-subtle"}`}>
                    {ex.benefit}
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
                  snippets/amr-custom-feature.liquid
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-brand-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{liquidCodeExamples[activeCodeSnippetTab].code}</pre>
              </div>

              <div className="p-4 bg-night-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-white/70">
                  {c.t386}
                </span>
                <a
                  href={getWhatsappLink(c.t387)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  {c.t388}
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
              {c.t389}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t390}{" "}<span className="text-brand-300">{c.t391}</span>{c.t316}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t392}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {shopifyDiagnostics.map((diag, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDiagnosticTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeDiagnosticTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span>{diag.problem}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeDiagnosticTab === idx ? "text-brand-300" : "text-subtle"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t393}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{shopifyDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t394}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {shopifyDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaChartLine className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t395}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {shopifyDiagnostics[activeDiagnosticTab].resultMetric}
                </div>
                <a
                  href={getWhatsappLink(fmt(c.t396, shopifyDiagnostics[activeDiagnosticTab].problem))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t397}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t398}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t399}{" "}<span className="text-brand-300">{c.t400}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t401}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {shopifyIndustries.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-start p-4 rounded-2xl font-bold text-base transition-all border flex items-center justify-between ${
                    activeIndustryTab === idx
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
                {shopifyIndustries[activeIndustryTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-6">
                {shopifyIndustries[activeIndustryTab].desc}
              </p>

              <h4 className="font-bold text-brand-300 text-base mb-4">
                {c.t402}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {shopifyIndustries[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(fmt(c.t403, shopifyIndustries[activeIndustryTab].sector))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-4 rounded-xl border border-white/10 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-brand-300" />
                <span>{c.t404}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t405}{" "}<span className="text-brand-300">{c.t406}</span>{" "}{c.t407}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t408}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t409}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t410}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t411}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t412}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {shopifyComparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white text-xs md:text-sm bg-white/[0.02]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-brand-300 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-brand-300 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.withUs}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-muted text-xs md:text-sm">
                        {row.cheapSetup}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.otherPlatforms}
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
              {c.t413}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t414}{" "}<span className="text-brand-300">{c.t415}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t416}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {shopifyPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(fmt(c.t417, pkg.name))}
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
        id="shopify-order-form"
        className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white/[0.03] text-white rounded-card border border-white/10 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs font-bold inline-block mb-3">
                {c.t418}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
                {c.t419}{" "}<span className="text-brand-300">{c.t315}</span>
              </h2>
              <p className="text-muted font-bold text-sm md:text-base">
                {c.t420}
              </p>
            </div>

            <form onSubmit={handleShopifyFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t421}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={c.t422}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 ps-10 pe-4 text-sm font-bold text-white outline-none"
                    />
                    <FaUser className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t423}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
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
                    {c.t424}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="name@brand.com"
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
                    {c.t425}
                  </label>
                  <select
                    value={brandCategory}
                    onChange={(e) => setBrandCategory(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t001}>{c.t001}</option>
                    <option value={c.t426}>{c.t426}</option>
                    <option value={c.t427}>{c.t427}</option>
                    <option value={c.t428}>{c.t428}</option>
                    <option value={c.t429}>{c.t429}</option>
                    <option value={c.t430}>{c.t430}</option>
                    <option value={c.t431}>{c.t431}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t432}
                  </label>
                  <select
                    value={storeGoal}
                    onChange={(e) => setStoreGoal(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t002}>{c.t002}</option>
                    <option value={c.t433}>{c.t433}</option>
                    <option value={c.t434}>{c.t434}</option>
                    <option value={c.t435}>{c.t435}</option>
                    <option value={c.t436}>{c.t436}</option>
                  </select>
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
                <span>{c.t437}</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 border-s-4 border-white/10 ps-4">
            {c.t438}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t439}{" "}<strong className="text-white">{c.t440}</strong>{" "}{c.t441}{" "}<strong className="text-brand-300">{c.t442}</strong>{" "}{c.t443}{" "}<strong className="text-white">Shopify Liquid</strong>{" "}{c.t444}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t445}
            </h3>
            <p>
              {c.t446}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t447}
            </h3>
            <p>
              {c.t448}{" "}<strong className="text-white">{c.t449}</strong>{c.t450}{" "}<strong className="text-brand-300">{c.t451}</strong>{c.t452}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t453}
            </h3>
            <p>
              {c.t454}{" "}<strong className="text-white">Headless Commerce</strong>{" "}{c.t455}{" "}<strong className="text-brand-300">Next.js 15</strong>{" "}{c.t456}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t457}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t458}{" "}<span className="text-brand-300">{c.t289}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {shopifyFaqs.map((faq, idx) => (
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
            {c.t459}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t460}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t461)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t462}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t463}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t464}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t465}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}