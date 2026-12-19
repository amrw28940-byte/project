"use client";

import { fmt } from "@/lib/fmt";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/nav";
import { useLocalHref } from "@/lib/use-local-href";

import React, { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaExternalLinkAlt,
  FaWhatsapp,
  FaRocket,
  FaCheckCircle,
  FaShieldAlt,
  FaDesktop,
  FaMobileAlt,
  FaSearch,
  FaLayerGroup,
  FaArrowRight,
  FaEye,
  FaCode,
  FaBolt,
} from "react-icons/fa";

type CategoryKey = "all" | "nextjs" | "corporate" | "tourism" | "ecommerce";

interface ProjectItem {
  id: string;
  name: string;
  domain: string;
  image: string;
  url: string;
  tagAr: string;
  category: Exclude<CategoryKey, "all">;
  stack: string[];
  summaryAr: string;
  highlights: string[];
  altAr: string;
  titleAr: string;
}

const getProjects = (c: Record<string, string>): ProjectItem[] => [
  {
    id: "kaia-abaya",
    name: "KAiA Abaya",
    domain: "kaiaabaya.com",
    image: "/kaiaabaya.webp",
    url: "https://kaiaabaya.com/",
    tagAr: c.t111,
    category: "ecommerce",
    stack: ["Next.js", "Headless Shopify", "E-Commerce"],
    summaryAr: c.t112,
    highlights: [c.t113, c.t114, c.t115],
    altAr: c.t116,
    titleAr: c.t117,
  },
  {
    id: "magic-partners",
    name: "Magic Partners",
    domain: "magic-herbal.com",
    image: "/magic-herbal.webp",
    url: "https://magic-herbal.com/",
    tagAr: c.t118,
    category: "ecommerce",
    stack: ["Next.js", "E-Commerce", "Cash on Delivery"],
    summaryAr: c.t119,
    highlights: [c.t120, c.t121, c.t122],
    altAr: c.t123,
    titleAr: c.t124,
  },
  {
    id: "wajiha-real-estate",
    name: "Wajiha Real Estate",
    domain: "wajiharealestate.com",
    image: "/wajiharealestate.webp",
    url: "https://wajiharealestate.com/",
    tagAr: c.t125,
    category: "corporate",
    stack: ["Next.js", "Real Estate", "SEO"],
    summaryAr: c.t126,
    highlights: [c.t127, c.t128, c.t129],
    altAr: c.t130,
    titleAr: c.t131,
  },
  {
    id: "baytek-real-estate",
    name: "Baytek Real Estate",
    domain: "baytekforrealestate.com",
    image: "/baytekforrealestate.webp",
    url: "https://baytekforrealestate.com/",
    tagAr: c.t132,
    category: "corporate",
    stack: ["WordPress", "Real Estate", "SEO"],
    summaryAr: c.t133,
    highlights: [c.t134, c.t135, c.t136],
    altAr: c.t137,
    titleAr: c.t138,
  },
  {
    id: "language-albayt",
    name: "Language Al-Bayt",
    domain: "language-albayt.com",
    image: "/language-albayt.webp",
    url: "https://www.language-albayt.com/",
    tagAr: c.t139,
    category: "nextjs",
    stack: ["Next.js", "Local SEO", "Home Services"],
    summaryAr: c.t140,
    highlights: [c.t141, c.t142, c.t143],
    altAr: c.t144,
    titleAr: c.t145,
  },
  {
    id: "tasli7-shasht",
    name: "Tasli7 Shasht",
    domain: "tasli7shasht.com",
    image: "/tasli7shasht.webp",
    url: "https://tasli7shasht.com/",
    tagAr: c.t146,
    category: "nextjs",
    stack: ["Next.js", "Local SEO", "WhatsApp Leads"],
    summaryAr: c.t147,
    highlights: [c.t148, c.t149, c.t150],
    altAr: c.t151,
    titleAr: c.t152,
  },
  {
    id: "pest-control-sa",
    name: "Pest Control SA",
    domain: "pest-control-sa.vercel.app",
    image: "/pest-control-sa.vercel.app.webp",
    url: "https://pest-control-sa.vercel.app/",
    tagAr: c.t001,
    category: "nextjs",
    stack: ["Next.js", "Tailwind CSS", "Local SEO"],
    summaryAr:
      c.t002,
    highlights: [c.t003, c.t004, c.t005],
    altAr: c.t006,
    titleAr: c.t007,
  },
  {
    id: "the-light-house",
    name: "The Light House",
    domain: "thelighthousee.com",
    image: "/the-light-house-kappa.vercel.appen.jpg",
    url: "https://www.thelighthousee.com/en",
    tagAr: c.t008,
    category: "tourism",
    stack: ["Next.js", "Multilingual", "High-Speed UI"],
    summaryAr:
      c.t009,
    highlights: [c.t010, c.t011, c.t012],
    altAr: c.t013,
    titleAr: c.t014,
  },
  {
    id: "ads-agency",
    name: "Ads Agency Marketing",
    domain: "adsagencymarketing.com",
    image: "/adsagencymarketing.com.jpg",
    url: "https://www.adsagencymarketing.com/",
    tagAr: c.t015,
    category: "corporate",
    stack: ["Web Design", "CRO", "SEO"],
    summaryAr:
      c.t016,
    highlights: [c.t017, c.t018, c.t019],
    altAr: c.t020,
    titleAr: c.t021,
  },
  {
    id: "ahmt-travel",
    name: "AHMT Egypt Travel",
    domain: "ahmtegypttravel.com",
    image: "/ahmtegypttravel.com.webp",
    url: "https://www.ahmtegypttravel.com/",
    tagAr: c.t022,
    category: "tourism",
    stack: ["Tourism Portal", "Booking UX", "SEO"],
    summaryAr:
      c.t023,
    highlights: [c.t024, c.t025, c.t026],
    altAr: c.t027,
    titleAr: c.t028,
  },
  {
    id: "amn-khaligi",
    name: "Amn Khaligi",
    domain: "amnkhaligi.com",
    image: "/amnkhaligi.com.webp",
    url: "https://www.amnkhaligi.com/",
    tagAr: c.t029,
    category: "corporate",
    stack: ["Corporate Web", "Security UI", "SEO"],
    summaryAr:
      c.t030,
    highlights: [c.t031, c.t032, c.t033],
    altAr: c.t034,
    titleAr: c.t035,
  },
  {
    id: "cobra-plast",
    name: "Cobra Plast",
    domain: "cobra-plast.com",
    image: "/cobra-plast.com.webp",
    url: "https://cobra-plast.com/",
    tagAr: c.t036,
    category: "corporate",
    stack: ["Industrial B2B", "Catalog", "SEO"],
    summaryAr:
      c.t037,
    highlights: [c.t038, c.t039, c.t040],
    altAr: c.t041,
    titleAr: c.t042,
  },
  {
    id: "el-subaie",
    name: "El Subaie",
    domain: "elsubaie.com",
    image: "/elsubaie.com.webp",
    url: "https://elsubaie.com/",
    tagAr: c.t043,
    category: "corporate",
    stack: ["Corporate Web", "Brand Identity", "SEO"],
    summaryAr:
      c.t044,
    highlights: [c.t045, c.t046, c.t047],
    altAr: c.t048,
    titleAr: c.t049,
  },
  {
    id: "hala-selim",
    name: "Hala Selim",
    domain: "halaselim.com",
    image: "/halaselim.com.webp",
    url: "https://www.halaselim.com/",
    tagAr: c.t050,
    category: "ecommerce",
    stack: ["Personal Brand", "Booking", "UX"],
    summaryAr:
      c.t051,
    highlights: [c.t052, c.t053, c.t054],
    altAr: c.t055,
    titleAr: c.t056,
  },
  {
    id: "mdadak",
    name: "Mdadak",
    domain: "mdadak.com",
    image: "/mdadak.com.webp",
    url: "https://mdadak.com/",
    tagAr: c.t057,
    category: "ecommerce",
    stack: ["Web Platform", "SEO", "Conversion UX"],
    summaryAr:
      c.t058,
    highlights: [c.t059, c.t060, c.t061],
    altAr: c.t062,
    titleAr: c.t063,
  },
  {
    id: "pure-husk-gold",
    name: "Pure Husk Gold",
    domain: "purehuskgold.myeasyorders.com",
    image: "/purehuskgold.myeasyorders.com.jpg",
    url: "https://purehuskgold.myeasyorders.com/",
    tagAr: c.t064,
    category: "ecommerce",
    stack: ["E-Commerce", "Sales Funnel", "CRO"],
    summaryAr:
      c.t065,
    highlights: [c.t066, c.t067, c.t068],
    altAr: c.t069,
    titleAr: c.t070,
  },
  {
    id: "travel-friend",
    name: "Travel Friend AG",
    domain: "travelfriend-ag.com",
    image: "/travelfriend-ag.com.webp",
    url: "https://www.travelfriend-ag.com/",
    tagAr: c.t071,
    category: "tourism",
    stack: ["International Tourism", "Multilingual", "SEO"],
    summaryAr:
      c.t072,
    highlights: [c.t073, c.t074, c.t075],
    altAr: c.t076,
    titleAr: c.t077,
  },
];

const getCategories = (c: Record<string, string>): { key: CategoryKey; label: string }[] => [
  { key: "all", label: c.t078 },
  { key: "nextjs", label: c.t079 },
  { key: "corporate", label: c.t080 },
  { key: "tourism", label: c.t081 },
  { key: "ecommerce", label: c.t082 },
];

export default function ProjectsShowcaseClient({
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
  const PROJECTS = getProjects(c);
  const CATEGORIES = getCategories(c);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(PROJECTS[0]);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  const stageRef = useRef<HTMLDivElement>(null);

  const whatsappNumber = WHATSAPP_NUMBER;
  const displayPhone = DISPLAY_PHONE;

  const buildWhatsappLink = (projectName?: string) => {
    const msg = projectName
      ? fmt(c.t083, projectName)
      : c.t084;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory =
        activeCategory === "all" || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagAr.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleInspectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-night-900 pt-32 pb-24 text-white relative z-10"
      
    >
      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-12">
        <div className="mb-6">
          <Link
            href={localHref("/")}
            className="inline-flex items-center gap-2 bg-white/[0.03] hover:bg-brand-400/20 text-white hover:text-white border border-white/10 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-colors shadow-sm"
          >
            <FaArrowRight className="w-3.5 h-3.5 ltr:-scale-x-100" />
            <span>{c.t085}</span>
          </Link>
        </div>

        <div className="bg-night-950 text-white rounded-card border border-white/10 p-7 sm:p-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.28)] relative overflow-hidden">
          <div className="absolute -top-24 -end-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -start-24 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/50 text-brand-300 px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm mb-4">
                <FaRocket className="w-3.5 h-3.5" />
                <span>{c.t086}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
                {c.t087}{" "}
                <span className="text-brand-300">{c.t088}</span>:{" "}
                {c.t089}
              </h1>

              <p className="text-white/70 font-bold text-sm sm:text-lg leading-relaxed max-w-2xl">
                {c.t090}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3.5">
              <div className="bg-night-900 border border-white/10 rounded-2xl p-4 text-center">
                <span className="block text-2xl sm:text-3xl font-bold text-brand-300">
                  17+
                </span>
                <span className="text-xs font-bold text-white/70">
                  {c.t091}
                </span>
              </div>
              <div className="bg-night-900 border border-white/10 rounded-2xl p-4 text-center">
                <span className="block text-2xl sm:text-3xl font-bold text-brand-300">
                  99%
                </span>
                <span className="text-xs font-bold text-white/70">
                  {c.t092}
                </span>
              </div>
              <div className="bg-night-900 border border-white/10 rounded-2xl p-4 text-center">
                <span className="block text-2xl sm:text-3xl font-bold text-brand-300">
                  4+
                </span>
                <span className="text-xs font-bold text-white/70">
                  {c.t093}
                </span>
              </div>
              <div className="bg-night-900 border border-white/10 rounded-2xl p-4 text-center">
                <span className="block text-2xl sm:text-3xl font-bold text-brand-300">
                  SEO
                </span>
                <span className="text-xs font-bold text-white/70">
                  {c.t094}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={stageRef}
        className="max-w-7xl mx-auto px-4 sm:px-8 mb-16 scroll-mt-28"
      >
        <div className="bg-white/[0.03] rounded-card border border-white/10 shadow-[0_25px_55px_-15px_rgba(0,0,0,0.14)] overflow-hidden">
          <div className="bg-night-900 px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-tide-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
              </div>
              <span className="text-brand-300 font-bold text-xs sm:text-sm flex items-center gap-1.5">
                <FaBolt className="w-3.5 h-3.5" />
                <span>{c.t095}{" "}{selectedProject.name}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                dir="ltr"
                className="flex items-center gap-2 bg-night-950 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs font-mono text-brand-300"
              >
                <FaShieldAlt className="text-brand-300 w-3 h-3" />
                <span>https://{selectedProject.domain}</span>
              </div>

              <div className="inline-flex bg-night-950 p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setPreviewDevice("desktop")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    previewDevice === "desktop"
                      ? "bg-brand-400 text-night-950 shadow"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <FaDesktop className="w-3.5 h-3.5" />
                  <span>{c.t096}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice("mobile")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    previewDevice === "mobile"
                      ? "bg-brand-400 text-night-950 shadow"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <FaMobileAlt className="w-3.5 h-3.5" />
                  <span>{c.t097}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-6 sm:p-9 bg-white/[0.02] border-b lg:border-b-0 lg:border-e-4 border-white/10 flex flex-col justify-between">
              <>
                <div
                  key={selectedProject.id}
                 
                 
                 
                 
                >
                  <span className="inline-block bg-brand-400/10 border border-white/10 text-brand-300 text-xs font-bold px-3 py-1 rounded-full mb-4">
                    {selectedProject.tagAr}
                  </span>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    {selectedProject.name}
                  </h2>

                  <p className="text-white/75 font-bold text-sm sm:text-base leading-relaxed mb-6">
                    {selectedProject.summaryAr}
                  </p>

                  <div className="mb-6">
                    <span className="text-xs font-bold text-subtle flex items-center gap-1.5 mb-2.5">
                      <FaCode className="text-brand-300 w-3.5 h-3.5" />
                      <span>{c.t098}</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="bg-night-900 text-brand-300 border border-white/10 px-3 py-1 rounded-lg text-xs font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-8 list-none ps-0">
                    {selectedProject.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2.5 text-sm font-bold text-white/90"
                      >
                        <FaCheckCircle className="text-brand-300 w-4 h-4 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/[0.06]">
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={selectedProject.titleAr}
                  className="flex-1 bg-night-900 hover:bg-brand-400/20 text-white font-bold text-xs sm:text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <span>{c.t099}</span>
                  <FaExternalLinkAlt className="w-3.5 h-3.5 text-brand-300" />
                </a>

                <a
                  href={buildWhatsappLink(selectedProject.name)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex-1 bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-xs sm:text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{c.t100}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white/[0.04] p-6 sm:p-10 flex items-center justify-center min-h-[420px] sm:min-h-[500px] relative">
              <div
               
               
                className={`relative bg-white/[0.03] overflow-hidden shadow-2xl border border-slate-900 transition-all ${
                  previewDevice === "mobile"
                    ? "w-[260px] sm:w-[290px] h-[460px] rounded-[2.5rem] border-[8px]"
                    : "w-full max-w-[640px] h-[420px] sm:h-[460px] rounded-2xl"
                }`}
              >
                {previewDevice === "mobile" && (
                  <div className="w-24 h-4 bg-night-900 rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-20" />
                )}

                <>
                  <div
                    key={`${selectedProject.id}-${previewDevice}`}
                   
                   
                   
                   
                    className="relative w-full h-full bg-white/[0.02]"
                  >
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.altAr}
                      title={selectedProject.titleAr}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-contain p-2"
                    />
                  </div>
                </>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-10">
        <div className="bg-white/[0.03] rounded-card border border-white/10 p-5 sm:p-6 shadow-md flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-night-900 text-brand-300 border-white/10 shadow-md"
                      : "bg-white/[0.02] text-white/90 border-white/[0.06] hover:border-brand-400/40"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-brand-300 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={c.t101}
              className="w-full bg-white/[0.02] border border-white/10 focus:border-brand-400/40 rounded-xl py-2.5 ps-11 pe-4 text-xs sm:text-sm font-bold text-white placeholder:text-subtle focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
        <div className="flex items-center gap-2.5 mb-6">
          <FaLayerGroup className="text-brand-300 w-5 h-5" />
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {c.t102}{filteredProjects.length})
          </h2>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-white/[0.03] rounded-card border border-white/10 p-12 text-center">
            <p className="text-white/75 font-bold text-lg mb-3">
              {c.t103}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="bg-brand-400 text-night-950 font-bold text-sm px-6 py-2.5 rounded-xl cursor-pointer"
            >
              {c.t104}
            </button>
          </div>
        ) : (
          <div
           
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <>
              {filteredProjects.map((proj) => {
                const isSelected = selectedProject.id === proj.id;
                return (
                  <div
                   
                    key={proj.id}
                   
                   
                   
                   
                    className={`group bg-white/[0.03] rounded-card border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                      isSelected
                        ? "border-slate-900 ring-4 ring-emerald-400/60 shadow-2xl"
                        : "border-white/10 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_55px_-10px_rgba(16,185,129,0.35)]"
                    }`}
                  >
                    <div className="bg-night-900 px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-tide-500 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" />
                      </div>
                      <span
                        dir="ltr"
                        className="text-[11px] font-mono text-brand-300 truncate max-w-[160px]"
                      >
                        {proj.domain}
                      </span>
                      <span className="bg-emerald-500/20 text-brand-300 border border-white/10 text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                        {proj.stack[0]}
                      </span>
                    </div>

                    <div className="relative h-64 w-full bg-white/[0.04] overflow-hidden p-2">
                      <Image
                        src={proj.image}
                        alt={proj.altAr}
                        title={proj.titleAr}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        loading="lazy"
                        className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      {isSelected && (
                        <span className="absolute top-3 start-3 bg-night-950 text-brand-300 border border-white/10 text-[11px] font-bold px-3 py-1 rounded-full shadow-lg">
                          {c.t105}
                        </span>
                      )}
                    </div>

                    <div className="p-5 border-t border-white/[0.06] flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-brand-300 bg-brand-400/10 px-2.5 py-0.5 rounded-md inline-block mb-2">
                          {proj.tagAr}
                        </span>
                        <h3 className="text-lg font-bold text-white mb-2">
                          {proj.name}
                        </h3>
                        <p className="text-muted font-bold text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                          {proj.summaryAr}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.06]">
                        <button
                          type="button"
                          onClick={() => handleInspectProject(proj)}
                          className="bg-white/[0.02] hover:bg-brand-400/10 text-brand-300 border border-white/10 font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <FaEye className="w-3.5 h-3.5" />
                          <span>{c.t106}</span>
                        </button>

                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          title={proj.titleAr}
                          className="bg-night-900 hover:bg-brand-400/20 text-white font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>{c.t107}</span>
                          <FaExternalLinkAlt className="w-3 h-3 text-brand-300" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          </div>
        )}
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="bg-night-900 text-white border border-white/10 rounded-card p-7 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-start">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {c.t108}
            </h2>
            <p className="text-white/70 font-bold text-sm sm:text-base">
              {c.t109}
            </p>
          </div>

          <a
            href={buildWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="w-full md:w-auto bg-brand-400 hover:bg-brand-300 text-night-950 font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2.5 whitespace-nowrap transition-transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="w-6 h-6" />
            <span>{c.t110}</span>
            <span
              className="font-mono text-xs bg-night-950 text-brand-300 px-2 py-0.5 rounded-md"
              dir="ltr"
            >
              {displayPhone}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}