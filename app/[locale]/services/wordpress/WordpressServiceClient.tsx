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
  FaStethoscope,
  FaGraduationCap,
  FaNewspaper,
  FaPlaneDeparture
} from "react-icons/fa";

export default function WordpressServiceClient({
  c,
  faq,
  contactHref,
  portraitAlt,
  releaseArticleHref,
  webmcpArticleHref,
}: {
  c: Record<string, string>;
  faq: { q: string; a: string }[];
  contactHref: string;
  portraitAlt: string;
  releaseArticleHref: string;
  webmcpArticleHref: string;
}) {
  const [activeArchTab, setActiveArchTab] = useState<number>(0);
  const [activeEcosystemTab, setActiveEcosystemTab] = useState<number>(0);
  const [activeCodeSnippetTab, setActiveCodeSnippetTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeDiagnosticTab, setActiveDiagnosticTab] = useState<number>(0);
  const [activeSecurityTab, setActiveSecurityTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [calcWpType, setCalcWpType] = useState<number>(0);
  const [calcTargetMarket, setCalcTargetMarket] = useState<number>(0);
  const [calcSpeedSecurity, setCalcSpeedSecurity] = useState<number>(1);
  const [calcLanguageSetup, setCalcLanguageSetup] = useState<number>(1);

  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [projectTypeSelect, setProjectTypeSelect] = useState<string>(c.t001);
  const [serviceGoalSelect, setServiceGoalSelect] = useState<string>(c.t002);
  const [formError, setFormError] = useState<string>("");

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const handleWpFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setFormError(c.t003);
      return;
    }
    setFormError("");

    const message = fmt(c.t004, clientName, clientPhone, clientEmail || "غير محدد", projectTypeSelect, serviceGoalSelect);

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const wpStats = [
    {
      number: "+195",
      label: c.t005,
      desc: c.t006,
      icon: <FaWordpress className="w-8 h-8 text-brand-300" />
    },
    {
      number: "96/100",
      label: c.t007,
      desc: c.t008,
      icon: <FaBolt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "100%",
      label: c.t009,
      desc: c.t010,
      icon: <FaShieldAlt className="w-8 h-8 text-brand-300" />
    },
    {
      number: "#1 SEO",
      label: c.t011,
      desc: c.t012,
      icon: <FaSearchDollar className="w-8 h-8 text-brand-300" />
    }
  ];

  const wpServices = [
    {
      icon: <FaBuilding className="w-9 h-9" />,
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
      icon: <FaShoppingCart className="w-9 h-9" />,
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
      icon: <FaCode className="w-9 h-9" />,
      title: c.t027,
      badge: c.t028,
      description:
        c.t029,
      features: [
        <ServiceTextLink text={c.t030} anchor="قابلة للتحديث بأمان" href={releaseArticleHref} />,
        c.t031,
        c.t032,
        c.t033
      ]
    },
    {
      icon: <FaLanguage className="w-9 h-9" />,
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
      icon: <FaStethoscope className="w-9 h-9" />,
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
      icon: <FaGraduationCap className="w-9 h-9" />,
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
      icon: <FaBolt className="w-9 h-9" />,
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
      icon: <FaRocket className="w-9 h-9" />,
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

  const wpArchitectures = [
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

  const wpPaymentEcosystems = [
    {
      country: c.t096,
      flag: "🇪🇬",
      title: c.t097,
      desc: c.t098,
      integrations: [
        c.t099,
        c.t100,
        c.t101,
        c.t102,
        c.t103,
        c.t104
      ]
    },
    {
      country: c.t105,
      flag: "🇸🇦",
      title: c.t106,
      desc: c.t107,
      integrations: [
        c.t108,
        c.t109,
        c.t110,
        c.t111,
        c.t112,
        c.t113
      ]
    },
    {
      country: c.t114,
      flag: "🇦🇪 🇰🇼",
      title: c.t115,
      desc: c.t116,
      integrations: [
        c.t117,
        c.t118,
        c.t119,
        c.t120,
        c.t121,
        c.t122
      ]
    }
  ];

  const wpCodeExamples = [
    {
      snippetTitle: c.t123,
      benefit: c.t124,
      code: `<?php
/**
 * Amr Salem Custom WP Optimization: Clean Head & Boost Core Web Vitals
 */
add_action('init', function() {
    remove_action('wp_head', 'print_emoji_detection_script', 7);
    remove_action('wp_print_styles', 'print_emoji_styles');
    remove_action('wp_head', 'wp_generator');
    remove_action('wp_head', 'wlwmanifest_link');
    remove_action('wp_head', 'rsd_link');
});

// Dequeue unnecessary block library CSS on custom pages
add_action('wp_enqueue_scripts', function() {
    if (!is_singular('post')) {
        wp_dequeue_style('wp-block-library');
    }
}, 100);`
    },
    {
      snippetTitle: c.t125,
      benefit: c.t126,
      code: `<?php
/**
 * Amr Salem Custom Shortcode: Fast Service/Post Card Grid [amr_custom_grid]
 */
add_shortcode('amr_custom_grid', function($atts) {
    $q = new WP_Query([
        'post_type' => 'post',
        'posts_per_page' => 6,
        'no_found_rows' => true, // Boost SQL Query Speed
    ]);
    ob_start();
    if ($q->have_posts()) :
        echo '<div class="amr-grid-container">';
        while ($q->have_posts()) : $q->the_post();
            echo '<article class="amr-card"><h3>' . get_the_title() . '</h3></article>';
        endwhile;
        echo '</div>';
        wp_reset_postdata();
    endif;
    return ob_get_clean();
});`
    },
    {
      snippetTitle: c.t127,
      benefit: c.t128,
      code: c.t129
    }
  ];

  const calcWpTypes = [
    {
      title: c.t130,
      arch: "Custom Lightweight Theme + Clean PHP",
      duration: c.t131,
      desc: c.t132
    },
    {
      title: c.t133,
      arch: "High-Performance WooCommerce + HPOS",
      duration: c.t134,
      desc: c.t135
    },
    {
      title: c.t136,
      arch: "Custom Post Types + Dynamic Booking/LMS",
      duration: c.t137,
      desc: c.t138
    },
    {
      title: c.t139,
      arch: "Code Refactoring + Core Web Vitals & Security Fix",
      duration: c.t140,
      desc: c.t141
    }
  ];

  const calcMarketsList = [
    { label: c.t142, setup: "Egypt Localization & Gateways" },
    { label: c.t143, setup: "Saudi Localization & VAT Ready" },
    { label: c.t144, setup: "UAE & Kuwait Gateways" },
    { label: c.t145, setup: "Global Multi-Region Setup" }
  ];

  const calcSpeedOptions = [
    { label: c.t146, score: c.t147 },
    { label: c.t148, score: c.t149 }
  ];

  const calcLangSetupOptions = [
    { label: c.t150, langInfo: c.t151 },
    { label: c.t152, langInfo: "Bilingual AR / EN + Hreflang" }
  ];

  const wpDiagnostics = [
    {
      problem: c.t153,
      symptom: c.t154,
      engineeringFix:
        c.t155,
      resultMetric: c.t156
    },
    {
      problem: c.t157,
      symptom: c.t158,
      engineeringFix:
        c.t159,
      resultMetric: c.t160
    },
    {
      problem: c.t161,
      symptom: c.t162,
      engineeringFix:
        c.t163,
      resultMetric: c.t164
    },
    {
      problem: c.t165,
      symptom: c.t166,
      engineeringFix:
        c.t167,
      resultMetric: c.t168
    }
  ];

  const wpIndustries = [
    {
      sector: c.t169,
      title: c.t170,
      desc: c.t171,
      deliverables: [
        c.t172,
        c.t173,
        c.t174,
        c.t175
      ]
    },
    {
      sector: c.t176,
      title: c.t177,
      desc: c.t178,
      deliverables: [
        c.t179,
        c.t180,
        c.t181,
        c.t182
      ]
    },
    {
      sector: c.t183,
      title: c.t184,
      desc: c.t185,
      deliverables: [
        c.t186,
        c.t187,
        c.t188,
        c.t189
      ]
    },
    {
      sector: c.t190,
      title: c.t191,
      desc: c.t192,
      deliverables: [
        c.t193,
        c.t194,
        c.t195,
        c.t196
      ]
    },
    {
      sector: c.t197,
      title: c.t198,
      desc: c.t199,
      deliverables: [
        c.t200,
        c.t201,
        c.t202,
        c.t203
      ]
    }
  ];

  const wpComparisonTable = [
    {
      criteria: c.t204,
      withUs: c.t205,
      cheapWp: c.t206,
      closedPlatforms: c.t207
    },
    {
      criteria: c.t208,
      withUs: c.t209,
      cheapWp: c.t210,
      closedPlatforms: c.t211
    },
    {
      criteria: c.t212,
      withUs: c.t213,
      cheapWp: c.t214,
      closedPlatforms: c.t215
    },
    {
      criteria: c.t216,
      withUs: c.t217,
      cheapWp: c.t218,
      closedPlatforms: c.t219
    },
    {
      criteria: c.t220,
      withUs: c.t221,
      cheapWp: c.t222,
      closedPlatforms: c.t223
    }
  ];

  const wpPackages = [
    {
      name: c.t224,
      badge: c.t225,
      featured: false,
      desc: c.t226,
      features: [
        c.t227,
        c.t228,
        c.t229,
        c.t230,
        c.t231,
        c.t232,
        c.t233,
        c.t234
      ],
      cta: c.t235
    },
    {
      name: c.t236,
      badge: c.t237,
      featured: true,
      desc: c.t238,
      features: [
        c.t239,
        c.t240,
        c.t241,
        c.t242,
        c.t243,
        c.t244,
        c.t245,
        c.t246
      ],
      cta: c.t247
    },
    {
      name: c.t248,
      badge: c.t249,
      featured: false,
      desc: c.t250,
      features: [
        c.t251,
        c.t252,
        c.t253,
        c.t254,
        c.t255,
        c.t256,
        c.t257,
        c.t258
      ],
      cta: c.t259
    }
  ];

  const wpFaqs = faq;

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
                <FaWordpress className="text-brand-300 w-5 h-5" />
                <span>{c.t260}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.22] mb-6">
                {c.t261}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t262}</span>{" "}{c.t263}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t264}{" "}<strong className="text-white">{c.t265}</strong>{" "}{c.t266}{" "}<strong className="text-brand-300">(Custom PHP & Lightweight Architecture)</strong>{c.t267}{" "}<strong className="text-white">{c.t268}</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t269,
                  c.t270,
                  c.t271,
                  c.t272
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
                  href={getWhatsappLink(c.t273)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t274}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t275}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title={c.t276}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t277}</span>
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
                    custom-wp-architecture.php
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-night-950">
                  <video
                    src="/websitedesign.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    title={c.t278}
                  />
                </div>

                <div className="p-4 bg-night-900 text-white grid grid-cols-3 gap-2 text-center border-t border-white/10">
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t279}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">96%+ Speed</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t280}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">WAF Secured</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t281}</span>
                    <span className="text-xs md:text-sm font-bold text-brand-300">Schema Ready</span>
                  </div>
                </div>

                <div className="p-4 bg-white/[0.03] flex items-center justify-between border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-brand-300 w-5 h-5" />
                    <span className="text-xs md:text-sm font-bold text-white/90">
                      {c.t282}
                    </span>
                  </div>
                  <a
                    href="#wp-order-form"
                    title={c.t283}
                    className="text-xs md:text-sm font-bold text-brand-300 hover:text-brand-300 underline"
                  >
                    {c.t284}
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
            {wpStats.map((stat, idx) => (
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
              {c.t285}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t286}{" "}<span className="text-brand-300">{c.t287}</span>{c.t288}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t289}{" "}<strong className="text-white">{c.t290}</strong>{c.t291}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6"
            >
              <div className="bg-white/[0.02] p-6 md:p-8 rounded-card border border-white/10 shadow-xl">
                <div className="bg-night-900 text-white p-6 rounded-2xl border border-white/10 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaCogs className="w-8 h-8 text-brand-300" />
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {c.t292}
                    </h3>
                  </div>
                  <p className="text-white/70 font-bold text-sm leading-relaxed mb-5">
                    {c.t293}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      c.t294,
                      c.t295,
                      c.t296,
                      c.t297,
                      c.t298,
                      c.t299,
                      c.t300,
                      c.t301
                    ].map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-night-800 border border-white/10 text-brand-300 px-3 py-2 rounded-xl text-xs font-bold"
                      >
                        ✓ {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-400/10 text-white p-5 rounded-2xl border border-white/10">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {c.t302}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-200 font-bold">
                      {c.t303}
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink(c.t304)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-brand-300" />
                    <span>{c.t305}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaBolt className="w-6 h-6 text-brand-300" />,
                  title: c.t306,
                  desc: c.t307
                },
                {
                  icon: <FaLock className="w-6 h-6 text-brand-300" />,
                  title: c.t308,
                  desc: c.t309
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-brand-300" />,
                  title: c.t310,
                  desc: c.t311
                },
                {
                  icon: <FaSlidersH className="w-6 h-6 text-brand-300" />,
                  title: c.t312,
                  desc: <ServiceTextLink text={c.t313} anchor="قابلية توسيع الموقع مستقبلاً" href={webmcpArticleHref} />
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
              {c.t314}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t315}{" "}<span className="text-brand-300">{c.t316}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t317}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wpServices.map((srv, idx) => (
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
                  href={getWhatsappLink(fmt(c.t318, srv.title))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={fmt(c.t319, srv.title)}
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{c.t320}</span>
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
              {c.t321}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t322}{" "}<span className="text-brand-300">WordPress & WooCommerce</span>{" "}{c.t323}
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t324}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {wpArchitectures.map((arch, idx) => (
              <button
                key={idx}
                onClick={() => setActiveArchTab(idx)}
                className={`p-5 rounded-2xl font-bold text-xs md:text-base transition-all border text-start flex flex-col justify-between ${
                  activeArchTab === idx
                    ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">{c.t325}</span>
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
                    {wpArchitectures[activeArchTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-brand-300 mb-4">
                    {wpArchitectures[activeArchTab].title}
                  </h3>
                  <p className="text-white/80 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {wpArchitectures[activeArchTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {wpArchitectures[activeArchTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-night-900 p-3.5 rounded-xl border border-white/10 flex items-start gap-2.5">
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-white">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-night-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-brand-300 font-bold text-xs block mb-1">
                      {c.t326}
                    </span>
                    <p className="text-white/70 font-bold text-xs md:text-sm">
                      {wpArchitectures[activeArchTab].recommendedFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-night-900 border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaWordpress className="w-14 h-14 text-brand-300 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">
                    {c.t327}
                  </h4>
                  <p className="text-white/70 text-sm font-bold mb-6 leading-relaxed">
                    {c.t328}
                  </p>
                  <a
                    href={getWhatsappLink(fmt(c.t329, wpArchitectures[activeArchTab].tabName))}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t330}</span>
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
              {c.t331}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t332}{" "}<span className="text-brand-300">{c.t333}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t334}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {wpPaymentEcosystems.map((eco, idx) => (
              <button
                key={idx}
                onClick={() => setActiveEcosystemTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all ${
                  activeEcosystemTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className="text-xl block mb-1">{eco.flag}</span>
                <span>{eco.country}</span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {wpPaymentEcosystems[activeEcosystemTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-8">
              {wpPaymentEcosystems[activeEcosystemTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {wpPaymentEcosystems[activeEcosystemTab].integrations.map((integ, iIdx) => (
                <div
                  key={iIdx}
                  className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-start gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-bold text-white text-xs md:text-sm">{integ}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(fmt(c.t335, wpPaymentEcosystems[activeEcosystemTab].country))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{c.t336}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t337}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t338}{" "}<span className="text-brand-300">{c.t339}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t340}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-card p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t341}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcWpTypes.map((wt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcWpType(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcWpType === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {wt.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t342}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcMarketsList.map((mk, idx) => (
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
                  {c.t343}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcSpeedOptions.map((so, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcSpeedSecurity(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcSpeedSecurity === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs mb-1">{so.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{so.score}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t344}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcLangSetupOptions.map((lo, idx) => (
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
                {c.t345}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-3">
                {calcWpTypes[calcWpType].title}
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {calcWpTypes[calcWpType].desc}
              </p>

              <div className="space-y-3 border-t border-b border-white/10 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t346}</span>
                  <span className="font-bold text-white">{calcWpTypes[calcWpType].arch}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t347}</span>
                  <span className="font-bold text-brand-300">{calcWpTypes[calcWpType].duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t348}</span>
                  <span className="font-bold text-white">{calcMarketsList[calcTargetMarket].setup}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t349}</span>
                  <span className="font-bold text-brand-300">{calcSpeedOptions[calcSpeedSecurity].score}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t350}</span>
                  <span className="font-bold text-white">{calcLangSetupOptions[calcLanguageSetup].langInfo}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  fmt(c.t351, calcWpTypes[calcWpType].title, calcMarketsList[calcTargetMarket].label, calcSpeedOptions[calcSpeedSecurity].label, calcLangSetupOptions[calcLanguageSetup].label)
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t352}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t353}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t354}{" "}<span className="text-brand-300">WordPress PHP</span>{" "}{c.t355}
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t356}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {wpCodeExamples.map((ex, idx) => (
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
                  wp-content/themes/amr-child/functions.php
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-brand-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{wpCodeExamples[activeCodeSnippetTab].code}</pre>
              </div>

              <div className="p-4 bg-night-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-white/70">
                  {c.t357}
                </span>
                <a
                  href={getWhatsappLink(c.t358)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  {c.t359}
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
              {c.t360}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t361}{" "}<span className="text-brand-300">{c.t362}</span>{c.t288}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t363}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {wpDiagnostics.map((diag, idx) => (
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
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t364}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{wpDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t365}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {wpDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaBolt className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t366}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {wpDiagnostics[activeDiagnosticTab].resultMetric}
                </div>
                <a
                  href={getWhatsappLink(fmt(c.t367, wpDiagnostics[activeDiagnosticTab].problem))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t368}</span>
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
              {c.t369}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t370}{" "}<span className="text-brand-300">{c.t371}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t372}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {wpIndustries.map((ind, idx) => (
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
                {wpIndustries[activeIndustryTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-6">
                {wpIndustries[activeIndustryTab].desc}
              </p>

              <h4 className="font-bold text-brand-300 text-base mb-4">
                {c.t373}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {wpIndustries[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(fmt(c.t374, wpIndustries[activeIndustryTab].sector))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-4 rounded-xl border border-white/10 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-brand-300" />
                <span>{c.t375}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t376}{" "}<span className="text-brand-300">{c.t377}</span>{" "}{c.t378}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t379}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t380}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t381}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t382}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t383}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {wpComparisonTable.map((row, idx) => (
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
                        {row.cheapWp}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.closedPlatforms}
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
              {c.t384}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t385}{" "}<span className="text-brand-300">{c.t386}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t387}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {wpPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(fmt(c.t388, pkg.name))}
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
        id="wp-order-form"
        className="py-24 px-4 md:px-10 bg-night-900 text-white border-b border-white/10 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white/[0.03] text-white rounded-card border border-white/10 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs font-bold inline-block mb-3">
                {c.t389}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
                {c.t390}{" "}<span className="text-brand-300">{c.t339}</span>
              </h2>
              <p className="text-muted font-bold text-sm md:text-base">
                {c.t391}
              </p>
            </div>

            <form onSubmit={handleWpFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t392}{" "}<span className="text-brand-300">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={c.t393}
                      className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 ps-10 pe-4 text-sm font-bold text-white outline-none"
                    />
                    <FaUser className="absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t394}{" "}<span className="text-brand-300">*</span>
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
                    {c.t395}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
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
                    {c.t396}
                  </label>
                  <select
                    value={projectTypeSelect}
                    onChange={(e) => setProjectTypeSelect(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t001}>{c.t001}</option>
                    <option value={c.t397}>{c.t397}</option>
                    <option value={c.t398}>{c.t398}</option>
                    <option value={c.t399}>{c.t399}</option>
                    <option value={c.t400}>{c.t400}</option>
                    <option value={c.t401}>{c.t401}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-white text-xs md:text-sm mb-2">
                    {c.t402}
                  </label>
                  <select
                    value={serviceGoalSelect}
                    onChange={(e) => setServiceGoalSelect(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-brand-400/40 rounded-2xl py-3.5 px-4 text-sm font-bold text-white outline-none cursor-pointer"
                  >
                    <option value={c.t002}>{c.t002}</option>
                    <option value={c.t139}>{c.t139}</option>
                    <option value={c.t403}>{c.t403}</option>
                    <option value={c.t404}>{c.t404}</option>
                    <option value={c.t405}>{c.t405}</option>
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
                <span>{c.t406}</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-5xl mx-auto bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 border-s-4 border-white/10 ps-4">
            {c.t407}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t408}{" "}<strong className="text-white">{c.t409}</strong>{" "}{c.t410}{" "}<strong className="text-brand-300">{c.t411}</strong>{" "}{c.t412}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t413}
            </h3>
            <p>
              {c.t414}{" "}<strong className="text-white">PHP</strong>{" "}{c.t415}{" "}<strong className="text-brand-300">Cloudflare CDN</strong>{c.t416}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t417}
            </h3>
            <p>
              {c.t418}{" "}<strong className="text-white">WooCommerce</strong>{" "}{c.t419}<strong className="text-brand-300">{c.t420}</strong>).
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t421}
            </h3>
            <p>
              {c.t422}{" "}<strong className="text-white">JSON-LD Schema</strong>{c.t423}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t424}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t425}{" "}<span className="text-brand-300">{c.t262}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {wpFaqs.map((faq, idx) => (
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
            {c.t426}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t427}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t428)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t429}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t430}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t431}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t432}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}