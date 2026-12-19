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
  FaMapMarkerAlt,
  FaUsers,
  FaFileInvoiceDollar,
  FaBullseye,
  FaRegClock,
  FaCheckDouble,
  FaTools,
  FaVideo,
  FaFilm,
  FaMicrophoneAlt,
  FaMagic,
  FaPlayCircle,
  FaPhotoVideo,
  FaLanguage,
  FaBrain,
  FaSlidersH,
  FaEye
} from "react-icons/fa";

export default function AiVideoServiceClient({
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
  const [activePlatformTab, setActivePlatformTab] = useState<number>(0);
  const [activeEngineTab, setActiveEngineTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeAudioTab, setActiveAudioTab] = useState<number>(0);
  const [activeProblemTab, setActiveProblemTab] = useState<number>(0);
  const [activeAnatomyTab, setActiveAnatomyTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [calcVideoStyle, setCalcVideoStyle] = useState<number>(0);
  const [calcDuration, setCalcDuration] = useState<number>(1);
  const [calcVoiceDialect, setCalcVoiceDialect] = useState<number>(0);
  const [calcAspectRatio, setCalcAspectRatio] = useState<number>(0);

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const aiVideoStats = [
    {
      number: "-75%",
      label: c.t001,
      desc: c.t002,
      icon: <FaFileInvoiceDollar className="w-8 h-8 text-brand-300" />
    },
    {
      number: "4K UHD",
      label: c.t003,
      desc: c.t004,
      icon: <FaFilm className="w-8 h-8 text-brand-300" />
    },
    {
      number: "3.5s",
      label: c.t005,
      desc: c.t006,
      icon: <FaEye className="w-8 h-8 text-brand-300" />
    },
    {
      number: "4.2X",
      label: c.t007,
      desc: c.t008,
      icon: <FaChartLine className="w-8 h-8 text-brand-300" />
    }
  ];

  const aiVideoServices = [
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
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
      icon: <FaUsers className="w-9 h-9" />,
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
      icon: <FaMobileAlt className="w-9 h-9" />,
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
      icon: <FaBuilding className="w-9 h-9" />,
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
      icon: <FaLaptopCode className="w-9 h-9" />,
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
    },
    {
      icon: <FaMicrophoneAlt className="w-9 h-9" />,
      title: c.t051,
      badge: c.t052,
      description:
        c.t053,
      features: [
        c.t054,
        c.t055,
        c.t056,
        c.t057
      ]
    },
    {
      icon: <FaFilm className="w-9 h-9" />,
      title: c.t058,
      badge: c.t059,
      description:
        c.t060,
      features: [
        c.t061,
        c.t062,
        c.t063,
        c.t064
      ]
    }
  ];

  const videoPlatforms = [
    {
      platformName: c.t065,
      badge: c.t066,
      title: c.t067,
      description:
        c.t068,
      specs: [
        c.t069,
        c.t070,
        c.t071,
        c.t072
      ],
      bestFor: c.t073
    },
    {
      platformName: c.t074,
      badge: c.t075,
      title: c.t076,
      description:
        c.t077,
      specs: [
        c.t078,
        c.t079,
        c.t080,
        c.t081
      ],
      bestFor: c.t082
    },
    {
      platformName: c.t083,
      badge: c.t084,
      title: c.t085,
      description:
        c.t086,
      specs: [
        c.t087,
        c.t088,
        c.t089,
        c.t090
      ],
      bestFor: c.t091
    },
    {
      platformName: c.t092,
      badge: c.t093,
      title: c.t094,
      description:
        c.t095,
      specs: [
        c.t096,
        c.t097,
        c.t098,
        c.t099
      ],
      bestFor: c.t100
    }
  ];

  const aiEngines = [
    {
      tabName: c.t101,
      title: c.t102,
      desc: c.t103,
      tools: [
        c.t104,
        c.t105,
        c.t106,
        c.t107,
        c.t108,
        c.t109
      ]
    },
    {
      tabName: c.t110,
      title: c.t111,
      desc: c.t112,
      tools: [
        c.t113,
        c.t114,
        c.t115,
        c.t116,
        c.t117,
        c.t118
      ]
    },
    {
      tabName: c.t119,
      title: c.t120,
      desc: c.t121,
      tools: [
        c.t122,
        c.t123,
        c.t124,
        c.t125,
        c.t126,
        c.t127
      ]
    }
  ];

  const videoStyleOptions = [
    {
      title: c.t128,
      techUsed: "Midjourney + Runway Gen-3 + After Effects",
      deliveryTime: c.t129,
      desc: c.t130
    },
    {
      title: c.t131,
      techUsed: "HeyGen Pro + ElevenLabs + Dynamic B-Roll",
      deliveryTime: c.t132,
      desc: c.t133
    },
    {
      title: c.t134,
      techUsed: "Kling AI + Viral Hooks + Motion Captions",
      deliveryTime: c.t135,
      desc: c.t136
    },
    {
      title: c.t137,
      techUsed: "Full AI Cinema Pipeline + 4K Upscaling",
      deliveryTime: c.t138,
      desc: c.t139
    }
  ];

  const durationOptions = [
    { label: c.t140, scenes: c.t141 },
    { label: c.t142, scenes: c.t143 },
    { label: c.t144, scenes: c.t145 }
  ];

  const voiceDialectOptions = [
    { label: c.t146, note: c.t147 },
    { label: c.t148, note: c.t149 },
    { label: c.t150, note: c.t151 }
  ];

  const aspectRatioOptions = [
    { label: c.t152, note: c.t153 },
    { label: c.t154, note: c.t155 },
    { label: c.t156, note: c.t157 }
  ];

  const videoAnatomy = [
    {
      timeRange: c.t158,
      stageName: c.t159,
      desc: c.t160,
      elements: [
        c.t161,
        c.t162,
        c.t163,
        c.t164
      ]
    },
    {
      timeRange: c.t165,
      stageName: c.t166,
      desc: c.t167,
      elements: [
        c.t168,
        c.t169,
        c.t170,
        c.t171
      ]
    },
    {
      timeRange: c.t172,
      stageName: c.t173,
      desc: c.t174,
      elements: [
        c.t175,
        c.t176,
        c.t177,
        c.t178
      ]
    },
    {
      timeRange: c.t179,
      stageName: c.t180,
      desc: c.t181,
      elements: [
        c.t182,
        c.t183,
        c.t184,
        c.t185
      ]
    }
  ];

  const industryVideos = [
    {
      sectorName: c.t186,
      title: c.t187,
      desc: c.t188,
      deliverables: [
        c.t189,
        c.t190,
        c.t191,
        c.t192
      ]
    },
    {
      sectorName: c.t193,
      title: c.t194,
      desc: c.t195,
      deliverables: [
        c.t196,
        c.t197,
        c.t198,
        c.t199
      ]
    },
    {
      sectorName: c.t200,
      title: c.t201,
      desc: c.t202,
      deliverables: [
        c.t203,
        c.t204,
        c.t205,
        c.t206
      ]
    },
    {
      sectorName: c.t207,
      title: c.t208,
      desc: c.t209,
      deliverables: [
        c.t210,
        c.t211,
        c.t212,
        c.t213
      ]
    },
    {
      sectorName: c.t214,
      title: c.t215,
      desc: c.t216,
      deliverables: [
        c.t217,
        c.t218,
        c.t219,
        c.t220
      ]
    }
  ];

  const videoProblems = [
    {
      problemTitle: c.t221,
      symptom: c.t222,
      ourAiFix:
        c.t223,
      resultBadge: c.t224
    },
    {
      problemTitle: c.t225,
      symptom: c.t226,
      ourAiFix:
        c.t227,
      resultBadge: c.t228
    },
    {
      problemTitle: c.t229,
      symptom: c.t230,
      ourAiFix:
        c.t231,
      resultBadge: c.t232
    },
    {
      problemTitle: c.t233,
      symptom: c.t234,
      ourAiFix:
        c.t235,
      resultBadge: c.t236
    }
  ];

  const comparisonData = [
    {
      feature: c.t237,
      us: c.t238,
      traditional: c.t239,
      amateurs: c.t240
    },
    {
      feature: c.t241,
      us: c.t242,
      traditional: c.t243,
      amateurs: c.t244
    },
    {
      feature: c.t245,
      us: c.t246,
      traditional: c.t247,
      amateurs: c.t248
    },
    {
      feature: c.t249,
      us: c.t250,
      traditional: c.t251,
      amateurs: c.t252
    },
    {
      feature: c.t253,
      us: c.t254,
      traditional: c.t255,
      amateurs: c.t256
    }
  ];

  const productionSteps = [
    {
      num: "01",
      title: c.t257,
      desc: c.t258
    },
    {
      num: "02",
      title: c.t259,
      desc: c.t260
    },
    {
      num: "03",
      title: c.t261,
      desc: c.t262
    },
    {
      num: "04",
      title: c.t263,
      desc: c.t264
    },
    {
      num: "05",
      title: c.t265,
      desc: c.t266
    },
    {
      num: "06",
      title: c.t267,
      desc: c.t268
    }
  ];

  const videoPackages = [
    {
      name: c.t269,
      badge: c.t270,
      featured: false,
      desc: c.t271,
      features: [
        c.t272,
        c.t273,
        c.t274,
        c.t275,
        c.t276,
        c.t277,
        c.t278,
        c.t279
      ],
      cta: c.t280
    },
    {
      name: c.t281,
      badge: c.t282,
      featured: true,
      desc: c.t283,
      features: [
        c.t284,
        c.t285,
        c.t286,
        c.t287,
        c.t288,
        c.t289,
        c.t290,
        c.t291
      ],
      cta: c.t292
    },
    {
      name: c.t293,
      badge: c.t294,
      featured: false,
      desc: c.t295,
      features: [
        c.t296,
        c.t297,
        c.t298,
        c.t299,
        c.t300,
        c.t301,
        c.t302,
        c.t303
      ],
      cta: c.t304
    }
  ];

  const aiVideoFaqs = faq;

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
                <FaMagic className="text-brand-300 w-4 h-4" />
                <span>{c.t305}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.25] mb-6">
                {c.t306}{" "}<span className="text-brand-300 underline decoration-brand-400 decoration-4 underline-offset-8">{c.t307}</span>{" "}{c.t308}
              </h1>

              <p className="text-base md:text-xl text-white/75 font-bold leading-relaxed mb-8">
                {c.t309}{" "}<strong className="text-white">{c.t310}</strong>{" "}{c.t311}{" "}<strong className="text-brand-300">(Runway, Sora, Kling, HeyGen)</strong>{" "}{c.t312}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  c.t313,
                  c.t314,
                  c.t315,
                  c.t316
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
                  href={getWhatsappLink(c.t317)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t318}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border border-brand-400/40 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>{c.t319}{" "}{displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title={c.t320}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold text-base md:text-lg px-7 py-4 rounded-2xl border border-white/10 shadow-md transition-all"
                >
                  <span>{c.t321}</span>
                  <FaArrowLeft className="w-4 h-4 text-brand-300 ltr:-scale-x-100" />
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <PagePortrait portrait="hologram" alt={portraitAlt} priority className="max-w-[420px]" />
              <div className="relative z-10 -mt-24 backdrop-blur bg-white/[0.03] rounded-card border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] overflow-hidden">
                <div className="bg-night-900 px-4 py-3 border-b border-white/10 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-brand-300 font-bold tracking-wider">
                    ai-cinema-production-4k.mp4
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-night-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title={c.t322}
                  />
                </div>

                <div className="p-4 bg-night-900 text-white grid grid-cols-3 gap-2 text-center border-t border-white/10">
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t323}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">4K Cinema</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t324}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">{c.t325}</span>
                  </div>
                  <div className="bg-night-800 p-2 rounded-xl border border-white/10">
                    <span className="text-[11px] text-white/70 font-bold block">{c.t326}</span>
                    <span className="text-sm md:text-base font-bold text-brand-300">9:16 & 16:9</span>
                  </div>
                </div>

                <div className="p-4 bg-white/[0.03] flex items-center justify-between border-t border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <FaPlayCircle className="text-brand-300 w-5 h-5" />
                    <span className="text-xs md:text-sm font-bold text-white/90">
                      {c.t327}
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink(c.t328)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t329}
                    className="text-xs md:text-sm font-bold text-brand-300 hover:text-brand-300 underline"
                  >
                    {c.t330}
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
            {aiVideoStats.map((stat, idx) => (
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
              {c.t331}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {c.t332}{" "}<span className="text-brand-300">{c.t333}</span>{" "}{c.t334}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg leading-relaxed">
              {c.t335}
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
                      {c.t336}
                    </h3>
                  </div>
                  <p className="text-white/70 font-bold text-sm leading-relaxed mb-5">
                    {c.t337}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Runway Gen-3 Alpha",
                      "OpenAI Sora & Kling",
                      "HeyGen AI Avatars",
                      "ElevenLabs Arabic Pro",
                      "Midjourney 8K Art",
                      "Adobe After Effects VFX",
                      "Premiere Pro Editing",
                      "DaVinci Color Grading"
                    ].map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-night-800 border border-white/10 text-brand-300 px-3 py-1.5 rounded-xl text-xs font-bold"
                      >
                        ✓ {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/[0.08] mb-6">
                  <h4 className="font-bold text-white text-base md:text-lg mb-2">
                    {c.t338}
                  </h4>
                  <p className="text-xs md:text-sm text-muted font-bold leading-relaxed">
                    {c.t339}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-400/10 text-white p-5 rounded-2xl border border-white/10">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {c.t340}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-200 font-bold">
                      {c.t341}
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink(c.t342)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t343}
                    className="bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-brand-300" />
                    <span>{c.t343}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaEye className="w-6 h-6 text-brand-300" />,
                  title: c.t344,
                  desc: c.t345
                },
                {
                  icon: <FaMicrophoneAlt className="w-6 h-6 text-brand-300" />,
                  title: c.t346,
                  desc: c.t347
                },
                {
                  icon: <FaBolt className="w-6 h-6 text-brand-300" />,
                  title: c.t348,
                  desc: c.t349
                },
                {
                  icon: <FaChartLine className="w-6 h-6 text-brand-300" />,
                  title: c.t350,
                  desc: c.t351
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
              {c.t352}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t353}{" "}<span className="text-brand-300">{c.t354}</span>
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t355}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiVideoServices.map((srv, idx) => (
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
                  href={getWhatsappLink(fmt(c.t356, srv.title))}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={fmt(c.t357, srv.title)}
                  className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{c.t358}</span>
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
              {c.t359}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {c.t360}{" "}<span className="text-brand-300">TikTok, Reels, Snapchat & YouTube</span>
            </h2>
            <p className="text-white/70 font-bold text-base md:text-lg">
              {c.t361}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {videoPlatforms.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformTab(idx)}
                className={`p-4 rounded-2xl font-bold text-xs md:text-sm transition-all border text-start flex flex-col justify-between ${
                  activePlatformTab === idx
                    ? "bg-brand-400 text-night-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-night-800 text-white/80 border-white/10 hover:border-brand-400/40"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">{c.t362}</span>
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
                    {videoPlatforms[activePlatformTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-brand-300 mb-4">
                    {videoPlatforms[activePlatformTab].title}
                  </h3>
                  <p className="text-white/80 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {videoPlatforms[activePlatformTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {videoPlatforms[activePlatformTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-night-900 p-3.5 rounded-xl border border-white/10 flex items-start gap-2.5">
                        <FaCheckCircle className="text-brand-300 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-white">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-night-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-brand-300 font-bold text-xs block mb-1">
                      {c.t363}
                    </span>
                    <p className="text-white/70 font-bold text-xs md:text-sm">
                      {videoPlatforms[activePlatformTab].bestFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-night-900 border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaPhotoVideo className="w-14 h-14 text-brand-300 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">
                    {c.t364}
                  </h4>
                  <p className="text-white/70 text-sm font-bold mb-6 leading-relaxed">
                    {c.t365}
                  </p>
                  <a
                    href={getWhatsappLink(fmt(c.t366, videoPlatforms[activePlatformTab].platformName))}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title={c.t367}
                    className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>{c.t368}</span>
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
            <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-card p-6 md:p-8 space-y-6">
              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t373}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {videoStyleOptions.map((vs, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVideoStyle(idx)}
                      className={`p-3.5 rounded-xl border text-start font-bold text-xs md:text-sm transition-all ${
                        calcVideoStyle === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      {vs.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t374}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {durationOptions.map((dur, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcDuration(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                        calcDuration === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <span className="font-bold text-xs md:text-sm">{dur.label}</span>
                      <span className={`text-[11px] font-bold ${calcDuration === idx ? "text-brand-200" : "text-subtle"}`}>
                        {dur.scenes}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t375}
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {voiceDialectOptions.map((vd, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVoiceDialect(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcVoiceDialect === idx
                          ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs md:text-sm mb-0.5">{vd.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{vd.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-white text-base mb-3">
                  {c.t376}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {aspectRatioOptions.map((ar, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcAspectRatio(idx)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        calcAspectRatio === idx
                          ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                          : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                      }`}
                    >
                      <div className="font-bold text-xs mb-1">{ar.label}</div>
                      <div className={`text-[10px] font-bold ${calcAspectRatio === idx ? "text-brand-200" : "text-subtle"}`}>
                        {ar.note}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-night-900 text-white border border-white/10 rounded-card p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-brand-400 text-night-950 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                {c.t377}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-300 mb-3">
                {videoStyleOptions[calcVideoStyle].title}
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {videoStyleOptions[calcVideoStyle].desc}
              </p>

              <div className="space-y-3 border-t border-b border-white/10 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t378}</span>
                  <span className="font-bold text-white">{videoStyleOptions[calcVideoStyle].techUsed}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t379}</span>
                  <span className="font-bold text-brand-300">{durationOptions[calcDuration].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t380}</span>
                  <span className="font-bold text-white">{durationOptions[calcDuration].scenes}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t381}</span>
                  <span className="font-bold text-brand-300">{voiceDialectOptions[calcVoiceDialect].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t382}</span>
                  <span className="font-bold text-white">{aspectRatioOptions[calcAspectRatio].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-subtle font-bold">{c.t383}</span>
                  <span className="font-bold text-brand-300">{videoStyleOptions[calcVideoStyle].deliveryTime}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  fmt(c.t384, videoStyleOptions[calcVideoStyle].title, durationOptions[calcDuration].label, voiceDialectOptions[calcVoiceDialect].label, aspectRatioOptions[calcAspectRatio].label)
                )}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t385}
                className="w-full bg-brand-400 hover:bg-brand-300 text-night-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>{c.t386}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400 text-night-950 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t387}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t388}{" "}<span className="text-brand-300">{c.t371}</span>{c.t389}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t390}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {videoAnatomy.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAnatomyTab(idx)}
                className={`p-4 rounded-2xl border text-start transition-all ${
                  activeAnatomyTab === idx
                    ? "bg-night-900 text-white border-white/10 shadow-lg"
                    : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                <span className={`text-xs font-mono font-bold block mb-1 ${activeAnatomyTab === idx ? "text-brand-300" : "text-brand-300"}`}>
                  ⏱ {item.timeRange}
                </span>
                <span className="font-bold text-xs md:text-sm leading-snug block">
                  {item.stageName}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-night-900 text-brand-300 px-4 py-1 rounded-full text-xs font-bold mb-3">
              {c.t391}{" "}{videoAnatomy[activeAnatomyTab].timeRange}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {videoAnatomy[activeAnatomyTab].stageName}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-6">
              {videoAnatomy[activeAnatomyTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {videoAnatomy[activeAnatomyTab].elements.map((el, eIdx) => (
                <div key={eIdx} className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.08] flex items-center gap-3">
                  <FaCheckDouble className="text-brand-300 w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white/90 text-xs md:text-sm">{el}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t392}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t393}{" "}<span className="text-brand-300">{c.t394}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t395}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {aiEngines.map((eng, idx) => (
              <button
                key={idx}
                onClick={() => setActiveEngineTab(idx)}
                className={`p-5 rounded-2xl border text-start font-bold text-sm md:text-base transition-all ${
                  activeEngineTab === idx
                    ? "bg-night-900 text-brand-300 border-white/10 shadow-lg"
                    : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                }`}
              >
                {eng.tabName}
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {aiEngines[activeEngineTab].title}
            </h3>
            <p className="text-white/75 font-bold text-base leading-relaxed mb-8">
              {aiEngines[activeEngineTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 mb-8">
              {aiEngines[activeEngineTab].tools.map((tool, tIdx) => (
                <div
                  key={tIdx}
                  className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.08] flex items-center gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-brand-300 w-4 h-4 flex-shrink-0" />
                  <span className="font-bold text-white text-xs md:text-sm">{tool}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(fmt(c.t396, aiEngines[activeEngineTab].tabName))}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t397}
              className="inline-flex items-center gap-2 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{c.t398}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t399}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t400}{" "}<span className="text-brand-300">{c.t401}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t402}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {industryVideos.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-start p-4 rounded-2xl font-bold text-base transition-all border flex items-center justify-between ${
                    activeIndustryTab === idx
                      ? "bg-brand-400 text-night-950 border-brand-400/40 shadow-md"
                      : "bg-white/[0.03] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                  }`}
                >
                  <span>{ind.sectorName}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-card p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {industryVideos[activeIndustryTab].title}
              </h3>
              <p className="text-white/75 font-bold text-base md:text-lg leading-relaxed mb-6">
                {industryVideos[activeIndustryTab].desc}
              </p>

              <h4 className="font-bold text-brand-300 text-base mb-4">
                {c.t403}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {industryVideos[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(fmt(c.t404, industryVideos[activeIndustryTab].sectorName))}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={c.t405}
                className="inline-flex items-center gap-2 bg-night-900 hover:bg-night-800 text-white font-bold px-7 py-4 rounded-xl border border-white/10 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-brand-300" />
                <span>{c.t406}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-4">
              {c.t407}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t408}{" "}<span className="text-brand-300">{c.t409}</span>{c.t389}
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t410}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {videoProblems.map((prob, idx) => (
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
                <FaSlidersH className={`w-5 h-5 flex-shrink-0 ${activeProblemTab === idx ? "text-brand-300" : "text-subtle"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-card p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-bold text-subtle uppercase block mb-1">{c.t411}</span>
                <p className="text-white/90 font-bold text-base md:text-lg mb-5 bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
                  &ldquo;{videoProblems[activeProblemTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-bold text-brand-300 uppercase block mb-1">{c.t412}</span>
                <p className="text-white/75 font-bold text-sm md:text-base leading-relaxed">
                  {videoProblems[activeProblemTab].ourAiFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-brand-400/10 text-white p-6 rounded-2xl border border-white/10 text-center">
                <FaVideo className="w-12 h-12 text-brand-300 mx-auto mb-3" />
                <div className="text-xs text-brand-200 font-bold mb-2">{c.t413}</div>
                <div className="text-lg font-bold text-white mb-6">
                  {videoProblems[activeProblemTab].resultBadge}
                </div>
                <a
                  href={getWhatsappLink(c.t414)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={c.t415}
                  className="w-full bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-brand-300" />
                  <span>{c.t416}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t417}{" "}<span className="text-brand-300">{c.t418}</span>{" "}{c.t419}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t420}
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-card overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-night-900 text-white border-b border-white/10">
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base">{c.t421}</th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-brand-300 bg-night-800">
                      {c.t422}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-white/70">
                      {c.t423}
                    </th>
                    <th className="p-4 md:p-6 font-bold text-sm md:text-base text-subtle">
                      {c.t424}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-bold text-white text-xs md:text-sm bg-white/[0.02]">
                        {row.feature}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-brand-300 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-brand-300 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.us}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-muted text-xs md:text-sm">
                        {row.traditional}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-subtle text-xs md:text-sm">
                        {row.amateurs}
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
              {c.t425}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t426}{" "}<span className="text-brand-300">{c.t371}</span>{" "}{c.t427}
            </h2>
            <p className="text-white/75 font-bold text-base md:text-lg">
              {c.t428}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productionSteps.map((step, idx) => (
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
                      {c.t429}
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
              {c.t430}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {c.t431}{" "}<span className="text-brand-300">{c.t432}</span>
            </h2>
            <p className="text-muted font-bold text-base md:text-lg">
              {c.t433}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {videoPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(fmt(c.t434, pkg.name))}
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
            {c.t435}
          </h2>

          <div className="space-y-6 text-white/75 font-bold text-base leading-relaxed">
            <p>
              {c.t436}{" "}<strong className="text-white">{c.t437}</strong>{" "}{c.t438}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t439}
            </h3>
            <p>
              {c.t440}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t441}
            </h3>
            <p>
              {c.t442}{" "}<strong className="text-white">{c.t443}</strong>{c.t444}<strong className="text-brand-300">After Effects & Premiere Pro</strong>{c.t445}
            </p>

            <h3 className="text-xl md:text-2xl font-bold text-brand-300 pt-2">
              {c.t446}
            </h3>
            <p>
              {c.t447}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-night-900 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-brand-400/10 text-brand-300 border border-white/10 px-4 py-1 rounded-full text-xs md:text-sm font-bold inline-block mb-3">
              {c.t448}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {c.t449}{" "}<span className="text-brand-300">{c.t450}</span>
            </h2>
          </div>

          <div className="space-y-4">
            {aiVideoFaqs.map((faq, idx) => (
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
            {c.t451}
          </h2>
          <p className="text-brand-200 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {c.t452}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink(c.t453)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title={c.t454}
              className="w-full sm:w-auto bg-white/[0.03] hover:bg-brand-400/10 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-brand-300" />
              <span>{c.t455}{" "}{displayPhone}</span>
            </a>

            <Link
              href={contactHref}
              title={c.t456}
              className="w-full sm:w-auto bg-night-900 hover:bg-night-800 text-white font-bold text-lg px-8 py-5 rounded-2xl border border-white/[0.08] transition-colors"
            >
              {c.t457}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}