"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import FloatingSocials from "@/components/FloatingSocials";
import { FAQS } from "./faqs";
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

export default function SeoServiceClient() {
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
  const [auditTargetMarket, setAuditTargetMarket] = useState<string>("السوق السعودي والخليجي");
  const [auditMainGoal, setAuditMainGoal] = useState<string>("تصدر الكلمات الشرائية ومضاعفة المبيعات");
  const [auditError, setAuditError] = useState<string>("");

  const whatsappNumber = "201020347946";
  const displayPhone = "01020347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditName.trim() || !auditPhone.trim() || !auditWebsiteUrl.trim()) {
      setAuditError("يرجى إدخال الاسم، رقم الجوال، ورابط الموقع أو اسم النشاط لإرسال طلب الفحص.");
      return;
    }
    setAuditError("");

    const message = `مرحباً م. عمرو، أرغب في طلب فحص سيو شامل (SEO Audit) وخطة تصدر جوجل:
----------------------------------
👤 *الاسم:* ${auditName}
📱 *رقم الهاتف:* ${auditPhone}
📧 *البريد الإلكتروني:* ${auditEmail || "غير محدد"}
🌐 *رابط الموقع / النشاط:* ${auditWebsiteUrl}
🌍 *السوق المستهدف:* ${auditTargetMarket}
🎯 *الهدف الرئيسي:* ${auditMainGoal}
----------------------------------
أرجو فحص الموقع والتواصل معي بالنتائج وعرض السعر.`;

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const seoHeroStats = [
    {
      number: "+420%",
      label: "نمو في الزيارات المجانية (Organic Traffic)",
      desc: "متوسط نمو الزيارات المستهدفة من بحث جوجل خلال أول 6 أشهر",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "Top 3",
      label: "سيطرة على النتائج الثلاثة الأولى",
      desc: "التمركز في المراكز التي تستحوذ على أكثر من 75% من نقرات المشترين",
      icon: <FaAward className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "99/100",
      label: "كفاءة السيو التقني والسرعة",
      desc: "ضبط هندسي لـ Core Web Vitals و Schema Markup وخرائط الزحف",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "Zero",
      label: "تكلفة النقرة (0$ CPC) للأبد",
      desc: "بناء أصل رقمي يجلب لك عملاء ومبيعات يومية دون استنزاف ميزانية الإعلانات",
      icon: <FaSearchDollar className="w-8 h-8 text-emerald-400" />
    }
  ];

  const seoCoreServices = [
    {
      icon: <FaCogs className="w-9 h-9" />,
      title: "السيو التقني المتقدم (Technical SEO Engineering)",
      badge: "الأساس البرمجي للأرشفة",
      description:
        "بصفتنا مبرمجين ومهندسي ويب، نعالج كافة العوائق التقنية التي تمنع عناكب جوجل (Googlebot) من قراءة وأرشفة موقعك. نضبط سرعة التحميل، ميزانية الزحف (Crawl Budget)، والروابط الأساسية لتفوق تقني ساحق.",
      features: [
        "تحسين مؤشرات Google Core Web Vitals (LCP, INP, CLS) إلى 99%",
        "إصلاح أخطاء الفهرسة والـ 404 والـ 301 Redirects والـ Canonical Tags",
        "بناء وتهيئة ملفات Robots.txt وخرائط XML Sitemaps الديناميكية",
        "تفعيل العرض من السيرفر (SSR) وحل مشاكل أرشفة الجافاسكريبت"
      ]
    },
    {
      icon: <FaCompass className="w-9 h-9" />,
      title: "هندسة الكلمات المفتاحية الشرائية (Buyer-Intent Keyword Research)",
      badge: "استهداف العملاء الجاهزين للشراء",
      description:
        "لا نضيع وقتك في كلمات بحثية عامة لا تجلب مبيعات! نحلل السوق والمنافسين لاستخراج الكلمات المفتاحية ذات النية الشرائية والتجارية العالية (Transactional & Commercial Keywords) التي يكتبها العميل قبل الدفع مباشرة.",
      features: [
        "تحليل فجوة الكلمات المفتاحية (Keyword Gap) لدى أقوى 5 منافسين",
        "تصنيف الكلمات حسب نية الباحث (شرائية، خدمية، معلوماتية، محلية)",
        "بناء خريطة توزيع الكلمات على صفحات الموقع (Keyword Mapping) لمنع التضارب",
        "استهداف الكلمات الطويلة الذهبية (Long-Tail Keywords) سريعة التصدر"
      ]
    },
    {
      icon: <FaFileAlt className="w-9 h-9" />,
      title: "السيو الداخلي وهيكلة الصفحات (On-Page & Semantic SEO)",
      badge: "إقناع الزائر وخوارزمية جوجل معاً",
      description:
        "نعيد هيكلة وتطوير صفحات خدماتك ومنتجاتك وفق معايير السيو الدلالي (Semantic SEO & NLP)، بحيث يفهم محرك البحث تخصصك الدقيق وتتصدر صفحتك لعشرات الكلمات المفتاحية المترابطة في نفس الوقت.",
      features: [
        "صياغة عناوين Meta Titles & Descriptions ترفع نسبة النقر (CTR)",
        "ضبط التسلسل الهرمي للترويسات (H1, H2, H3) وتوزيع الكلمات المرادفة LSI",
        "تحسين الصور وضغطها بصيغة WebP مع كتابة نصوص بديلة (Alt Text) ذكية",
        "بناء شبكة روابط داخلية استراتيجية (Internal Linking Silos) توزع قوة الموقع"
      ]
    },
    {
      icon: <FaMapMarkerAlt className="w-9 h-9" />,
      title: "السيو المحلي وتصدر خرائط جوجل (Local SEO & Google Maps)",
      badge: "سيطرة جغرافية في مدينتك",
      description:
        "إذا كان نشاطك يستهدف عملاء في مدينة أو منطقة محددة (الرياض، جدة، دبي، الشارقة، الكويت، القاهرة، الإسكندرية)، نضع شركتك في المراكز الثلاثة الأولى في حزمة الخرائط (Local 3-Pack) لجلب اتصالات وزيارات فورية.",
      features: [
        "إنشاء وتوثيق وتحسين ملف Google Business Profile بالكامل",
        "بناء صفحات هبوط محلية مخصصة للمدن والأحياء المستهدفة",
        "توحيد بيانات النشاط (NAP Consistency) في الأدلة التجارية المعتمدة",
        "زراعة أكواد LocalBusiness JSON-LD Schema بالإحداثيات الجغرافية"
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "سيو المتاجر الإلكترونية ومضاعفة المبيعات (E-Commerce SEO)",
      badge: "لـ Shopify, WooCommerce, سلة, وزد",
      description:
        "نحول متجرك الإلكتروني إلى مغناطيس للمتسوقين عبر تهيئة صفحات الأقسام (Categories) وصفحات المنتجات (Product Pages) لتظهر في النتائج الأولى مع تقييمات النجوم والأسعار وحالة التوفر.",
      features: [
        "تفعيل Product Schema لإظهار السعر، التقييمات (Stars)، والتوفر في جوجل",
        "معالجة مشاكل تكرار المحتوى الناتجة عن الفلاتر وتعدد صفحات الأقسام",
        "تحسين أوصاف المنتجات والأقسام بكلمات شرائية ترفع معدل التحويل (CRO)",
        "تهيئة المتجر للظهور المجاني في تبويب تسوق جوجل (Google Shopping)"
      ]
    },
    {
      icon: <FaLink className="w-9 h-9" />,
      title: "بناء الروابط الخارجية ورفع سلطة الدومين (Authority Link Building)",
      badge: "باك لينك آمن White-Hat 100%",
      description:
        "نبني لموقعك سمعة وسلطة رقمية قوية (Domain Authority & PageRank) من خلال الحصول على روابط خلفية (Backlinks) وإشارات مرجعية طبيعية من مواقع إخبارية وتخصصية موثوقة وذات صلة بمجالك.",
      features: [
        "استراتيجيات White-Hat SEO آمنة تماماً ومتوافقة مع إرشادات جوجل",
        "نشر مقالات جيست بوست (Guest Posts) وعلاقات عامة رقمية في مواقع قوية",
        "تنظيف ملف الروابط والتنصل من الروابط الضارة والسبام (Disavow Toxic Links)",
        "تحليل ومحاكاة أقوى مصادر الباك لينك التي يعتمد عليها منافسوك"
      ]
    },
    {
      icon: <FaLayerGroup className="w-9 h-9" />,
      title: "السيو الدلالي والسلطة الموضوعية (Topical Authority & Content)",
      badge: "بناء مرجعية شاملة في مجالك",
      description:
        "خوارزميات جوجل الحديثة تكافئ المواقع التي تغطي مجالها بالكامل. نصمم لك عناقيد محتوى (Topic Clusters & Pillar Pages) تجعل موقعك المرجع الأول في قطاعك، وتربط المقالات بصفحات البيع والخدمات.",
      features: [
        "تطبيق معايير الخبرة والتجربة والموثوقية (Google E-E-A-T Guidelines)",
        "كتابة محتوى معمق وحصري يجيب على كافة أسئلة العملاء في رحلة الشراء",
        "تحديث وإعادة هيكلة المحتوى القديم لرفع ترتيبه واستعادة الزيارات",
        "دمج الجداول، القوائم، والأسئلة الشائعة للفوز بـ Featured Snippets"
      ]
    },
    {
      icon: <FaRobot className="w-9 h-9" />,
      title: "التهيئة لمحركات بحث الذكاء الاصطناعي (GEO & AI Search Optimization)",
      badge: "تصدر في Google AI Overviews & ChatGPT",
      description:
        "المستقبل هنا! نحن لا نهيئ موقعك لبحث جوجل التقليدي فحسب، بل نؤسس بياناتك المهيكلة ومحتواك ليتم اقتباسه وترشيح شركتك كإجابة أولى داخل ملخصات الذكاء الاصطناعي في جوجل (SGE) و ChatGPT و Perplexity.",
      features: [
        "بناء رسوم بيانية معرفية (Knowledge Graph & Entity SEO) لعلامتك التجارية",
        "صياغة إجابات مباشرة ومهيكلة تلتقطها نماذج اللغة الكبيرة (LLMs)",
        "تشفير متقدم للبيانات المنظمة (Nested JSON-LD Schema Architecture)",
        "تعزيز الإشارات الرقمية لاسم شركتك عبر الويب لترسيخ الـ Brand Entity"
      ]
    }
  ];

  const seoMethodologyPillars = [
    {
      tabTitle: "1. الفحص الهندسي الشامل (Deep SEO Audit)",
      title: "تشخيص 200+ عامل من عوامل التصنيف في موقعك",
      description:
        "نبدأ كل مشروع بفحص جراحي شامل لموقعك باستخدام أدوات الفحص المتقدمة (Screaming Frog, Ahrefs, Semrush, Google Search Console) لاكتشاف كل ثغرة تقنية أو تسويقية تمنع موقعك من التصدر.",
      deliverables: [
        "تقرير فني مفصل بأخطاء الزحف والأرشفة والروابط المعطلة",
        "فحص سرعة الموقع على الجوال والكمبيوتر وتحليل حجم الأكواد",
        "تقييم جودة المحتوى الحالي وكشف الصفحات الضعيفة أو المكررة",
        "تحليل شامل لملف الباك لينك الحالي والتأكد من خلوه من العقوبات"
      ]
    },
    {
      tabTitle: "2. هندسة الكلمات والمنافسين (Competitor Intelligence)",
      title: "كشف أسرار منافسيك والسيطرة على كلماتك الذهبية",
      description:
        "ندرس المواقع المتصدرة حالياً في مجالك بدقة؛ لنعرف ما هي الكلمات التي تجلب لهم أعلى مبيعات، كيف يبنون صفحاتهم، ومن أين يحصلون على الروابط، ثم نصمم خطة تتفوق عليهم بخطوات.",
      deliverables: [
        "قائمة شاملة بالكلمات المفتاحية مقسمة حسب الأولوية وحجم البحث",
        "خريطة توزيع الكلمات على الصفحات الحالية والصفحات الجديدة المقترحة",
        "تحليل نقاط الضعف في محتوى وتجربة مستخدم المنافسين لاستغلالها",
        "تحديد الفرص السريعة (Quick Wins) للكلمات الموجودة في الصفحة الثانية"
      ]
    },
    {
      tabTitle: "3. الإصلاح التقني والهيكلي (Technical & Schema Fix)",
      title: "بناء بنية تحتية برمجية يعشقها محرك بحث جوجل",
      description:
        "نتدخل برمجياً لإصلاح كافة المشاكل التقنية، تحسين هيكلة الروابط (URL Structure)، تسريع استجابة السيرفر، وزراعة أكواد الـ Schema المخصصة لكي يظهر موقعك بنجوم التقييم والأسئلة الشائعة في نتائج البحث.",
      deliverables: [
        "رفع مؤشرات Core Web Vitals وضغط الصور والملفات البرمجية",
        "إعداد وسوم Hreflang للمواقع ثنائية ومتعددة اللغات (عربي/إنجليزي)",
        "تركيب أكواد JSON-LD Schema (Service, Product, FAQ, LocalBusiness)",
        "ضبط الترابط الداخلي (Internal Linking) لرفع قوة صفحات البيع الأساسية"
      ]
    },
    {
      tabTitle: "4. تطوير المحتوى والـ On-Page (Content Optimization)",
      title: "محتوى بيعي ودلالي يتصدر البحث ويقنع العميل بالشراء",
      description:
        "نطور محتوى صفحاتك الرئيسية وصفحات الخدمات والمنتجات والمقالات ليكون شاملاً، غنياً بالمصطلحات الدلالية (NLP Entities)، ومصمماً في نفس الوقت لتحويل القارئ إلى عميل يتواصل معك عبر الواتساب.",
      deliverables: [
        "إعادة صياغة العناوين والـ Meta Descriptions لرفع نسبة النقر (CTR)",
        "توسيع وتطوير صفحات الخدمات لتغطي كافة أسئلة العميل المستهدف",
        "كتابة مقالات متخصصة تبني السلطة الموضوعية (Topical Authority)",
        "دمج أزرار وعناصر الـ Call To Action بذكاء داخل المحتوى"
      ]
    }
  ];

  const schemaExamples = [
    {
      typeLabel: "سكيما الشركات والأنشطة المحلية (LocalBusiness)",
      benefit: "تظهر بيانات شركتك، الهاتف، ساعات العمل، والموقع الجغرافي في جوجل وخرائط جوجل.",
      codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "اسم شركتك أو مؤسستك",
  "telephone": "+201020347946",
  "priceRange": "$$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Riyadh / Dubai / Cairo",
    "addressCountry": "SA / AE / EG"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "185"
  }
}`
    },
    {
      typeLabel: "سكيما المتاجر والمنتجات (Product & Offer Schema)",
      benefit: "تظهر نجوم التقييم، سعر المنتج، العملة، وحالة التوفر (متوفر بالمخزون) مباشرة في نتائج بحث جوجل.",
      codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "اسم المنتج في متجرك الإلكتروني",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "SAR / AED / EGP",
    "price": "299.00",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "94"
  }
}`
    },
    {
      typeLabel: "سكيما الأسئلة الشائعة والخدمات (FAQ & Service Schema)",
      benefit: "تضاعف مساحة ظهور موقعك في شاشة جوجل وتجذب عين الباحث قبل المنافسين.",
      codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "كيف نضاعف مبيعاتك عبر السيو؟",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "عبر تصدر الكلمات المفتاحية الشرائية وتحسين سرعة وتجربة المستخدم."
    }
  }]
}`
    }
  ];

  const platformSeoMatrix = [
    {
      platform: "سيو مواقع Next.js & React (Custom SSR SEO)",
      badge: "الأقوى عالمياً للأداء والأرشفة",
      title: "تحسين محركات البحث للمنصات المبرمجة بـ Next.js و React",
      desc: "كثير من المبرمجين يبنون مواقع React بتقنية CSR فلا يراها جوجل! نحن خبراء في هندسة Next.js App Router؛ نفعّل التوليد من السيرفر (SSR & SSG)، ونبرمج Metadata ديناميكية وخرائط موقع آلية تجعل أرشفة موقعك فورية وتقييم سرعته 99/100.",
      techPoints: [
        "تحويل الصفحات الهامة إلى Server-Side Rendering (SSR) لقراءة فورية من Googlebot",
        "برمجة Dynamic Metadata & OpenGraph Tags تلقائية لكل صفحة ومنتج",
        "إنشاء ملفات sitemap.ts و robots.ts ديناميكية تحدث نفسها مع كل محتوى جديد",
        "تحسين تحميل الخطوط والصور عبر مكونات next/image و next/font لمنع الـ CLS"
      ]
    },
    {
      platform: "سيو مواقع ووردبريس ووكومرس (WordPress & WooCommerce SEO)",
      badge: "تنظيف الكود وتسريع الأرشفة",
      title: "تطوير سيو مواقع ووردبريس ومتاجر ووكومرس وتخليصها من البطء",
      desc: "مواقع ووردبريس تعاني غالباً من تضخم الأكواد، بطء القوالب، وتكرار الصفحات (Duplicate Content) بسبب الوسوم والأرشيفات. نقوم بإعادة هيكلة ووردبريس هندسياً، تسريعه عبر الكاش والـ CDN، وضبط إعدادات RankMath / Yoast المتقدمة لتصدر جوجل.",
      techPoints: [
        "إلغاء فهرسة الصفحات الضارة بميزانية الزحف (Tags, Author Archives, Pagination)",
        "تنظيف قاعدة البيانات وإزالة الإضافات الثقيلة لرفع سرعة الموبايل فوق 90%",
        "إصلاح مشاكل تكرار روابط المنتجات والفلاتر في متاجر WooCommerce",
        "بناء هيكلة Silo احترافية تربط المقالات بصفحات الخدمات والمنتجات"
      ]
    },
    {
      platform: "سيو متاجر شوبيفاي وسلة وزد (Shopify, Salla & Zid SEO)",
      badge: "مخصص لمتاجر مصر والخليج",
      title: "تهيئة المتاجر الإلكترونية على شوبيفاي وسلة وزد لتصدر الكلمات الشرائية",
      desc: "نعرف خبايا منصات التجارة الإلكترونية؛ في شوبيفاي نعالج مشكلة تكرار روابط المنتجات داخل الـ Collections (`/collections/.../products/...`) عبر تعديل أكواد Liquid، وفي متاجر سلة وزد نطور هيكلة الأقسام، الميتا تاج، والمحتوى الدلالي لمضاعفة المبيعات المجانية.",
      techPoints: [
        "إصلاح روابط Canonical في قوالب Shopify Liquid لمنع تشتيت قوة المنتج",
        "كتابة أوصاف أقسام ومنتجات غنية بالكلمات المفتاحية الشرائية في السعودية ومصر",
        "تفعيل وتدقيق Product Schema لإظهار الأسعار والتقييمات بالريال والدرهم والجنيه",
        "تحسين سرعة قوالب المتجر وضغط صور المنتجات عالية الدقة دون فقدان الجودة"
      ]
    }
  ];

  const regionalSeoStrategies = [
    {
      market: "السوق السعودي (الرياض، جدة، الدمام)",
      flag: "🇸🇦",
      title: "تحسين محركات البحث للشركات والمتاجر في المملكة العربية السعودية",
      desc: "المستهلك السعودي يعتمد بشكل هائل على بحث جوجل وخرائط جوجل قبل اتخاذ قرار الشراء أو التعاقد. نصمم استراتيجية سيو تستهدف اللهجة والمصطلحات البحثية السعودية، مع التركيز على البحث عبر الجوال وتصدر خرائط جوجل في أحياء الرياض وجدة والشرقية.",
      highlights: [
        "استهداف الكلمات الشرائية عالية القيمة في قطاعات الخدمات، العقارات، العيادات، والمتاجر",
        "تحسين الظهور المحلي في Google Maps لأحياء شمال وشرق الرياض وجدة والخبر",
        "تهيئة متاجر سلة وزد وشوبيفاي وووردبريس لتصدر بحث المتسوق السعودي",
        "بناء باك لينك وعلاقات عامة رقمية في مواقع وأدلة سعودية وخليجية موثوقة"
      ]
    },
    {
      market: "السوق الإماراتي (دبي، أبوظبي، الشارقة)",
      flag: "🇦🇪",
      title: "سيو ثنائي ومتعدد اللغات (Bilingual SEO) للسوق الإماراتي العالمي",
      desc: "في دبي وأبوظبي والشارقة، يبحث العملاء باللغتين الإنجليزية والعربية (وأحياناً الروسية والفرنسية). نطبق هندسة سيو دولية ومحلية تضبط وسوم Hreflang وتستهدف الكلمات المفتاحية بكلا اللغتين لاقتناص المستثمرين والسياح والمقيمين.",
      highlights: [
        "تأسيس سيو مزدوج (Arabic & English SEO) بدون أي تضارب في الأرشفة",
        "استراتيجيات خاصة لقطاع عقارات دبي، تأجير السيارات واليخوت، والعيادات، وتأسيس الشركات",
        "رفع ترتيب الموقع لتقليل الاعتماد على إعلانات Google Ads ذات التكلفة المرتفعة في دبي",
        "تحسين الظهور الجغرافي في مناطق Business Bay، المارينا، مصفح، والمجاز"
      ]
    },
    {
      market: "السوق الكويتي (العاصمة، حولي، السالمية)",
      flag: "🇰🇼",
      title: "تطوير السيو وتصدر نتائج جوجل للشركات والمبادرين في دولة الكويت",
      desc: "نمتلك خبرة دقيقة في سلوك الباحث الكويتي؛ سواء كان يبحث عن عيادة طبية في السالمية والجابرية، أو شركة مقاولات ومكاتب محاماة في العاصمة وشرق، أو يتسوق من براندات العطور والأزياء والمطاعم.",
      highlights: [
        "السيطرة على الكلمات المفتاحية المحلية في محافظات الكويت الستة",
        "تهيئة المتاجر والمواقع باللغتين العربية والإنجليزية للسوق الكويتي",
        "تحسين ظهور العيادات، المكاتب القانونية، والشركات في بحث وخرائط جوجل الكويت",
        "مضاعفة الزيارات العضوية المستهدفة ذات القوة الشرائية المرتفعة"
      ]
    },
    {
      market: "السوق المصري والتصدير (القاهرة، الإسكندرية)",
      flag: "🇪🇬",
      title: "تحسين محركات البحث للشركات، المصانع، والسياحة، والمتاجر في مصر",
      desc: "نقدم شقين للسوق المصري: سيو محلي قوي للشركات، العقارات، العيادات، والبراندات التي تستهدف ملايين المستهلكين داخل مصر، وسيو دولي (International Export & Tourism SEO) للمصانع وشركات السياحة والبرمجيات المصرية التي تستهدف العملاء بالخارج.",
      highlights: [
        "تصدر الكلمات التنافسية في القاهرة الكبرى، التجمع، الشيخ زايد، والإسكندرية",
        "سيو دولي بلغات متعددة لشركات السياحة والفنادق (الغردقة، شرم الشيخ، الأقصر) والمصانع المصدرة",
        "تهيئة المتاجر الإلكترونية المصرية لزيادة المبيعات وتقليل تكلفة إعلانات الممول",
        "بناء سلطة موضوعية (Topical Authority) تجعل موقعك رقم #1 في مجالك بمصر"
      ]
    }
  ];

  const simIndustries = [
    { name: "عقارات، مقاولات، أو ديكور وتشطيبات", avgCpc: 2.5, convRate: 0.035 },
    { name: "عيادة طبية، مركز أسنان، أو تجميل", avgCpc: 1.8, convRate: 0.045 },
    { name: "متجر إلكتروني أو براند (E-Commerce)", avgCpc: 0.9, convRate: 0.03 },
    { name: "شركة خدمات، شحن، سياحة، أو مصنع B2B", avgCpc: 2.0, convRate: 0.04 }
  ];

  const simCountries = [
    { name: "السعودية / الإمارات / الكويت (الخليج)", multiplier: 1.8, currency: "دولار ما يعادله من إعلانات" },
    { name: "جمهورية مصر العربية", multiplier: 1.0, currency: "دولار قيمة زيارات إعلانية" },
    { name: "استهداف دولي متعدد الدول", multiplier: 2.2, currency: "دولار قيمة زيارات دولية" }
  ];

  const simStatuses = [
    { label: "موقع جديد أو قيد الإنشاء", baseTraffic: 4500 },
    { label: "موقع قائم بزيارات ضعيفة حالياً", baseTraffic: 9500 },
    { label: "موقع متوسط يريد السيطرة على القمة", baseTraffic: 22000 }
  ];

  const simPackages = [
    { label: "خطة نمو السيو الأساسي والمحلي", factor: 1.0 },
    { label: "خطة السيو الاحترافي والسلطة (الأكثر طلباً)", factor: 1.7 },
    { label: "خطة الهيمنة الشاملة والبرمجة التقنية", factor: 2.6 }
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
      catName: "السيو التقني والأرشفة (Technical & Indexing)",
      items: [
        { title: "سرعة فتح الموقع على الجوال أقل من 1.5 ثانية (LCP < 2.5s)", impact: "حاسم جداً" },
        { title: "وجود شهادة أمان SSL وتحويل كافة الروابط تلقائياً إلى HTTPS", impact: "أساسي" },
        { title: "خلو الموقع من أخطاء الأرشفة (Indexing Errors) في Search Console", impact: "حاسم جداً" },
        { title: "ضبط وسوم Canonical في جميع الصفحات لمنع عقوبة المحتوى المكرر", impact: "عالي الأهمية" },
        { title: "وجود خريطة موقع XML Sitemap محدثة وملف Robots.txt مضبوط بدقة", impact: "أساسي" }
      ]
    },
    {
      catName: "هيكلة الصفحات والمحتوى (On-Page & Content)",
      items: [
        { title: "احتواء كل صفحة على وسم H1 واحد فقط يتضمن الكلمة المفتاحية الرئيسية", impact: "حاسم جداً" },
        { title: "كتابة Meta Title & Description جذابة وفريدة لكل صفحة لرفع الـ CTR", impact: "عالي الأهمية" },
        { title: "تغطية الموضوع بعمق دلالي (Semantic NLP) يتفوق على المنافسين في الصفحة الأولى", impact: "حاسم جداً" },
        { title: "ضغط جميع الصور بصيغة WebP مع كتابة وصف Alt Text دقيق", impact: "متوسط إلى عالي" },
        { title: "وجود شبكة روابط داخلية (Internal Links) بنصوص رابط (Anchor Text) مدروسة", impact: "عالي الأهمية" }
      ]
    },
    {
      catName: "البيانات المنظمة والسيو المحلي (Schema & Local SEO)",
      items: [
        { title: "تفعيل أكواد JSON-LD Schema المخصصة (LocalBusiness / Product / FAQ)", impact: "عالي الأهمية" },
        { title: "توثيق وتحسين ملف Google Business Profile بالكامل مع الصور والخدمات", impact: "حاسم للسيو المحلي" },
        { title: "وجود صفحات مخصصة للمدن أو المناطق الجغرافية التي تخدمها الشركة", impact: "عالي الأهمية" },
        { title: "توافق الموقع 100% مع شاشات الهواتف الذكية وسهولة النقر على الأزرار", impact: "حاسم جداً" },
        { title: "توافر عناصر الثقة (من نحن، سياسة الخصوصية، بيانات الاتصال الحقيقية E-E-A-T)", impact: "عالي الأهمية" }
      ]
    }
  ];

  const seoDiagnostics = [
    {
      problem: "الموقع موجود منذ شهور أو سنوات ولكنه لا يظهر في الصفحة الأولى نهائياً",
      symptom: "عند البحث عن خدماتك أو منتجاتك في جوجل، لا تجد موقعك إلا إذا كتبت اسم شركتك حرفياً.",
      engineeringFix:
        "السبب هو غياب استراتيجية الكلمات المفتاحية وضعف الـ On-Page SEO والسلطة الموضوعية. نقوم بإعادة هيكلة صفحات موقعك بالكامل، إنشاء صفحات مخصصة لكل خدمة ومنطقة تبحث عنها الفئة المستهدفة، وتدعيمها بروابط داخلية وخارجية ترفعها للصفحة الأولى.",
      expectedOutcome: "القفز من الصفحات المتأخرة إلى الصفحة الأولى في الكلمات الشرائية"
    },
    {
      problem: "مشكلة (تم اكتشاف الصفحة ولكن لم تتم فهرستها حاليًا) في Search Console",
      symptom: "تنشر صفحات أو منتجات أو مقالات جديدة، ولكن جوجل يرفض أرشفتها أو يتأخر أسابيع طويلة (Crawled - currently not indexed).",
      engineeringFix:
        "هذه مشكلة تقنية وهندسية تتعلق بضعف ميزانية الزحف (Crawl Budget)، بطء السيرفر، أو ضعف جودة وهيكلة الصفحة. نعالج ذلك بتحسين سرعة الاستجابة، تنظيف الروابط الزائدة، تقوية الترابط الداخلي، وربط Indexing API للأرشفة السريعة.",
      expectedOutcome: "أرشفة سريعة ومنتظمة لكافة صفحات ومنتجات موقعك في جوجل"
    },
    {
      problem: "نحصل على زيارات من جوجل ولكنها لا تتحول إلى اتصالات أو مبيعات",
      symptom: "مؤشر الزيارات في Google Analytics يرتفع، لكن رسائل الواتساب والطلبات الفعلية ما زالت ضعيفة.",
      engineeringFix:
        "المشكلة هنا هي استهداف كلمات معلوماتية عامة بدلاً من الكلمات الشرائية (Buyer-Intent Keywords)، بالإضافة إلى ضعف تجربة المستخدم (CRO). نعيد توجيه البوصلة نحو الكلمات التي يبحث بها المشتري الجاهز للدفع، ونضيف عناصر إقناع وأزرار تواصل واضحة داخل كل صفحة.",
      expectedOutcome: "تحويل زيارات جوجل المجانية إلى عملاء وعقود ومبيعات حقيقية"
    },
    {
      problem: "تراجع مفاجئ في ترتيب الموقع بعد تحديثات جوجل الأخيرة (Core Updates)",
      symptom: "كان الموقع متصدراً في عدة كلمات، ثم فقد ترتيبه لصالح المنافسين بعد تحديث خوارزميات جوجل.",
      engineeringFix:
        "تحديثات جوجل الحديثة تعاقب المحتوى السطحي أو المنسوخ والروابط العشوائية. نقوم بعمل فحص استرداد (Penalty & Core Update Recovery)، نحذف أو ندمج الصفحات الضعيفة، نطبق معايير الخبرة والموثوقية (E-E-A-T)، ونحدث المحتوى ليتفوق في العمق والحداثة.",
      expectedOutcome: "استعادة الترتيب المفقود وبناء حصانة للموقع أمام التحديثات المستقبلية"
    }
  ];

  const seoIndustries = [
    {
      sector: "العيادات، الأطباء، والمراكز الطبية",
      title: "السيو الطبي (Medical SEO) لتصدر بحث المرضى في مدينتك",
      desc: "المريض يبحث في جوجل عن (أفضل دكتور أسنان، عيادة تجميل وليزر، علاج عظام، أو عملية جراحية) قبل حجز الموعد. نطبق معايير جوجل الصارمة للقطاع الصحي (YMYL & E-E-A-T) لتصدر عيادتك في البحث والخرائط.",
      deliverables: [
        "تهيئة صفحات مستقلة لكل خدمة طبية ولكل طبيب في المركز",
        "السيطرة على نتائج خرائط جوجل (Local Pack) في الحي والمدينة",
        "كتابة مقالات طبية موثوقة تجيب على أسئلة المرضى وتقودهم للحجز",
        "إضافة MedicalClinic & Physician Schema لتعزيز ثقة جوجل"
      ]
    },
    {
      sector: "العقارات، المقاولات، والتصميم الداخلي",
      title: "السيو العقاري والهندسي لاقتناص المستثمرين وطلبات التسعير",
      desc: "في أسواق العقارات والمقاولات في الرياض، دبي، والقاهرة، تكلفة النقرة الإعلانية مرتفعة جداً. السيو العقاري يمنحك مصدراً مجانياً دائماً للمشترين والمستثمرين الباحثين عن المشاريع والكمبوندات وخدمات التشطيب.",
      deliverables: [
        "بناء صفحات مخصصة للمناطق العقارية، المشاريع، والمطورين",
        "استهداف الكلمات البحثية باللغتين العربية والإنجليزية للمستثمرين",
        "تصدر كلمات المقاولات، التشطيبات، والتوريدات الهندسية (B2B & B2C)",
        "ربط صفحات الهبوط المتصدرة مباشرة بنماذج الـ Leads والواتساب"
      ]
    },
    {
      sector: "المتاجر الإلكترونية والبراندات (E-Commerce)",
      title: "سيو المتاجر الإلكترونية لمضاعفة مبيعات المنتجات دون إعلانات",
      desc: "اجعل منتجاتك تظهر في أول نتيجة عندما يبحث المشتري عن (شراء عطر، عبايات، إلكترونيات، أثاث، أو مستلزمات). نحول أقسام متجرك إلى صفحات متصدرة تبيع تلقائياً على مدار 24 ساعة.",
      deliverables: [
        "هيكلة شجرة الأقسام (Category Tree) بناءً على حجم البحث الشهري",
        "تحسين عناوين وأوصاف وصور مئات المنتجات بمعايير السيو",
        "تفعيل الـ Rich Snippets لإظهار السعر والتقييمات والخصومات في جوجل",
        "علاج المشاكل التقنية في متاجر شوبيفاي، ووكومرس، سلة، وزد"
      ]
    },
    {
      sector: "شركات السياحة، الفنادق، وتأجير السيارات",
      title: "السيو السياحي المحلي والدولي (Tourism & Rental SEO)",
      desc: "السائح والمسافر يبدأ رحلته دائماً من محرك بحث جوجل. نهيئ موقعك السياحي أو موقع تأجير السيارات واليخوت بلغات متعددة ليتصدر بحث المسافرين من كل دول العالم قبل وصولهم.",
      deliverables: [
        "استهداف كلمات الحجز المباشر (رحلات، فنادق، تأجير سيارات، عمرة)",
        "تأسيس سيو متعدد اللغات (إنجليزي، عربي، روسي، ألماني، فرنسي)",
        "تحسين سرعة الموقع على الجوال وإضافة باقات الأسعار المهيكلة",
        "بناء روابط قوية في المدونات والمواقع السياحية العالمية"
      ]
    },
    {
      sector: "المصانع، الاستيراد والتصدير، والخدمات (B2B)",
      title: "سيو الشركات والمصانع لجلب عقود التوريد والتصدير",
      desc: "نساعد المصانع، شركات الشحن والتخليص الجمركي، مكاتب المحاماة، وشركات البرمجيات على الظهور أمام مديري المشتريات والشركات الباحثة عن موردين معتمدين محلياً ودولياً.",
      deliverables: [
        "استهداف الكلمات التجارية والصناعية (توريد، تصنيع، جملة، تصدير)",
        "تحسين ظهور كتالوجات المنتجات الصناعية وملفات المواصفات الفنية",
        "بناء حضور رقمي قوي باللغتين العربية والإنجليزية لفتح أسواق خارجية",
        "تحويل الزيارات المؤسسية إلى طلبات عروض أسعار (RFQ)"
      ]
    }
  ];

  const seoComparisonTable = [
    {
      criteria: "استدامة الزيارات والعملاء",
      ourSeo: "أصل رقمي مستدام يجلب لك عملاء ومبيعات مجانية لسنوات طويلة على مدار الساعة",
      paidAds: "تتوقف الزيارات والمبيعات في نفس اللحظة التي يتوقف فيها شحن ميزانية الإعلان",
      cheapSeo: "نتائج مؤقتة أو معدومة بسبب استخدام طرق قديمة قد تعرض الموقع لعقوبات جوجل"
    },
    {
      criteria: "تكلفة الحصول على العميل على المدى المتوسط",
      ourSeo: "تنخفض تدريجياً حتى تقترب من الصفر كلما زادت قوة الموقع وتصدر كلمات أكثر",
      paidAds: "تزداد ارتفاعاً كل عام بسبب زيادة المنافسة في مزادات النقرات الإعلانية",
      cheapSeo: "إهدار للوقت والمال في كلمات لا يبحث عنها أحد أو لا تحقق أي مبيعات"
    },
    {
      criteria: "الخبرة البرمجية والـ Technical SEO",
      ourSeo: "تنفيذ برمجي مباشر (Next.js / WP / Liquid) لإصلاح السرعة والأكواد والـ Schema",
      paidAds: "لا يعالج مشاكل الموقع التقنية بل يتضرر منها بارتفاع تكلفة النقرة",
      cheapSeo: "يكتفي بتقارير نظرية ولا يمتلك الخبرة البرمجية لتنفيذ الإصلاحات المعقدة"
    },
    {
      criteria: "ثقة العميل في علامتك التجارية",
      ourSeo: "ثقة عالية جداً؛ لأن 80% من المشترين يثقون في النتائج الطبيعية الأولى أكثر من الإعلانات",
      paidAds: "يعلم العميل أنها نتيجة مدفوعة (Sponsored) وقد يتخطاها للنتائج الطبيعية",
      cheapSeo: "محتوى ركيك ومشتت يضعف من صورة الشركة أمام الزائر"
    },
    {
      criteria: "التركيز على معدل التحويل (CRO)",
      ourSeo: "نجمع بين تصدر جوجل وبين هندسة الصفحة لتحويل الزائر إلى رسالة واتساب أو طلب شراء",
      paidAds: "يعتمد كلياً على جودة صفحة الهبوط وميزانية الإنفاق اليومي",
      cheapSeo: "يركز على حشو الكلمات المفتاحية فقط دون الاهتمام بتحويل الزائر إلى عميل"
    }
  ];

  const seoPackages = [
    {
      name: "باقة التأسيس والسيو المحلي (Foundation & Local SEO)",
      badge: "مثالية للشركات المحلية، العيادات، والمواقع الجديدة",
      featured: false,
      desc: "تأسيس هندسي وتقني متكامل لموقعك مع السيطرة على البحث المحلي وخرائط جوجل في مدينتك ومنطقتك.",
      features: [
        "فحص سيو تقني شامل (Full Technical SEO Audit) وإصلاح أخطاء الأرشفة",
        "دراسة الكلمات المفتاحية الشرائية والمحلية (حتى 25 كلمة رئيسية وفرعية)",
        "تهيئة شاملة لصفحات الموقع الأساسية (On-Page SEO & Meta Tags)",
        "ضبط سرعة الموقع ومؤشرات Google Core Web Vitals على الجوال",
        "تركيب أكواد البيانات المنظمة (LocalBusiness, Service & FAQ Schema)",
        "إنشاء وتوثيق وتحسين ملف خرائط جوجل (Google Business Profile)",
        "بناء خريطة الترابط الداخلي (Internal Linking) وخرائط XML Sitemap",
        "ربط وضبط Google Search Console & Google Analytics 4 مع تقرير أداء"
      ],
      cta: "اطلب باقة التأسيس والسيو المحلي"
    },
    {
      name: "باقة النمو والسيطرة التنافسية (Growth & E-Commerce SEO)",
      badge: "الأكثر طلباً للشركات والمتاجر الطموحة",
      featured: true,
      desc: "خطة سيو هجومية شاملة لتصدر الكلمات التنافسية عالية القيمة، تطوير المحتوى الدلالي، ومضاعفة الزيارات والمبيعات شهرياً.",
      features: [
        "كل ما في باقة التأسيس + استهداف حتى 60 كلمة مفتاحية شرائية وتنافسية",
        "تحليل عميق لأقوى 5 منافسين وبناء خطة التفوق عليهم (Competitor Gap)",
        "تطوير وتوسيع صفحات الخدمات أو الأقسام والمنتجات بالسيو الدلالي (NLP)",
        "كتابة ونشر مقالات سيو احترافية شهرياً لبناء السلطة الموضوعية (Topical Authority)",
        "بناء روابط خارجية آمنة وعالية الجودة (White-Hat Backlinks & PR)",
        "تهيئة متقدمة للمتاجر الإلكترونية (Product Schema, Filters & Categories)",
        "تحسين معدل التحويل (CRO) داخل الصفحات المتصدرة لزيادة طلبات الواتساب",
        "متابعة شهرية مستمرة، تقارير ترتيب الكلمات، ودعم تقني مباشر"
      ],
      cta: "ابدأ باقة النمو والسيطرة الآن"
    },
    {
      name: "باقة الهيمنة الشاملة والشركات الكبرى (Enterprise & Global SEO)",
      badge: "للمنصات الكبرى، العقارات، والأسواق المتعددة",
      featured: false,
      desc: "الحل الهندسي والتسويقي الأقصى للمنصات الضخمة، المتاجر الكبرى، والشركات التي تستهدف عدة دول ولغات (عربي / إنجليزي).",
      features: [
        "استهداف عدد غير محدود من الكلمات المفتاحية في عدة مدن أو دول",
        "هندسة سيو دولي متعدد اللغات (Multilingual SEO & Hreflang Architecture)",
        "تطوير برمجي مخصص لسرعة الأداء (Next.js SSR Optimization / Core Fixes)",
        "بناء شبكات محتوى ضخمة (Pillar Pages & Content Clusters) للهيمنة على القطاع",
        "حملات بناء باك لينك قوية في مواقع إخبارية وتخصصية ذات DA/DR مرتفع",
        "تهيئة متقدمة للظهور في محركات الذكاء الاصطناعي (Google AI Overviews & ChatGPT)",
        "مراجعة وتطوير مستمر لتجربة المستخدم ومسارات البيع داخل الموقع",
        "أولوية قصوى في التنفيذ واجتماعات استشارية دورية مع م. عمرو سالم"
      ],
      cta: "احجز باقة الهيمنة الشاملة"
    }
  ];

  const seoFaqs = FAQS;

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-900 overflow-x-hidden" dir="rtl">
      <FloatingSocials />
      <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-28 px-4 md:px-10 overflow-hidden bg-[#f5f7f5] border-b-4 border-emerald-500">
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
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col items-start text-right"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-100 border-2 border-emerald-500 text-emerald-900 px-4 py-1.5 rounded-full font-black text-xs md:text-sm mb-6 shadow-sm">
                <FaSearchDollar className="text-emerald-600 w-4 h-4" />
                <span>هندسة تصدر نتائج البحث الأولى ومضاعفة المبيعات (SEO & GEO 2026)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.22] mb-6">
                خدمة <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">تحسين محركات البحث (SEO)</span> التي تضع شركتك في قمة جوجل
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                امتلاك موقع إلكتروني لا يظهر في الصفحة الأولى في جوجل يشبه افتتاح متجر فاخر في صحراء بلا زوار! نحن ندمج بين <strong className="text-slate-900">الهندسة البرمجية المتقدمة (Technical SEO & Core Web Vitals)</strong> وبين <strong className="text-emerald-700">السيو الدلالي والمحلي وبناء السلطة الرقمية</strong>، لنجعل موقعك أو متجرك الإلكتروني يتصدر الكلمات المفتاحية الشرائية في <strong className="text-slate-900">مصر، السعودية، الإمارات، والكويت</strong> ويجلب لك عملاء مجانيين على مدار الساعة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "تصدر الكلمات الشرائية التي تجلب عملاء جاهزين للدفع",
                  "إصلاح برمجي شامل للسرعة والأرشفة والـ Schema Markup",
                  "سيطرة محلية في خرائط جوجل (Google Maps 3-Pack)",
                  "تهيئة حديثة لمحركات بحث الذكاء الاصطناعي و Google SGE"
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 bg-white/95 border border-emerald-300 px-3.5 py-2.5 rounded-xl shadow-sm"
                  >
                    <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <a
                  href="#free-audit-section"
                  title="اطلب فحص سيو مجاني لموقعك"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaClipboardCheck className="w-6 h-6" />
                  <span>اطلب فحص سيو مجاني لموقعك</span>
                </a>

                <a
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن خدمة تحسين محركات البحث SEO وتصدر جوجل لموقعي")}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تواصل عبر واتساب مع خبير السيو"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                  <span>واتساب مباشر: {displayPhone}</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="bg-slate-900 rounded-3xl border-4 border-emerald-500 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden">
                <div className="bg-slate-950 px-4 py-3 border-b-2 border-emerald-500/60 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-teal-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-bold tracking-wider">
                    google-search-console-analytics.tsx
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  <div className="bg-white rounded-2xl p-4 border-2 border-emerald-400 text-right shadow-md">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="bg-emerald-100 text-emerald-900 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-400">
                        النتيجة رقم #1 في بحث جوجل
                      </span>
                      <span className="text-xs font-mono text-slate-400" dir="ltr">
                        https://your-company.com
                      </span>
                    </div>
                    <h3 className="text-base md:text-lg font-black text-blue-700 hover:underline cursor-pointer mb-1">
                      اسم شركتك | الخيار الأول لخدماتك ومنتجاتك في السوق
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-black mb-1.5">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                      <span className="text-slate-600 text-[11px] mr-1">تقييم 5.0 (240+ مراجعة) • متوفر الآن</span>
                    </div>
                    <p className="text-xs text-slate-600 font-bold leading-relaxed">
                      ظهور احترافي مع نجوم التقييم (Rich Snippets) والأقسام الفرعية التي تجذب أكثر من 45% من نقرات الباحثين في جوجل مجاناً...
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-slate-800/90 p-3.5 rounded-2xl border border-emerald-500/50">
                      <span className="text-xs text-slate-300 font-bold block mb-1">إجمالي النقرات (Clicks)</span>
                      <span className="text-2xl font-black text-emerald-400">+84.5K</span>
                      <span className="text-[11px] text-emerald-300 font-black block mt-0.5">↑ 390% نمو عضوي</span>
                    </div>
                    <div className="bg-slate-800/90 p-3.5 rounded-2xl border border-emerald-500/50">
                      <span className="text-xs text-slate-300 font-bold block mb-1">مرات الظهور (Impressions)</span>
                      <span className="text-2xl font-black text-teal-300">1.42M</span>
                      <span className="text-[11px] text-emerald-300 font-black block mt-0.5">متوسط الترتيب: #1.8</span>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <FaCheckDouble className="w-4 h-4" />
                      <span>Core Web Vitals: 99% Passed</span>
                    </div>
                    <span className="text-slate-400 font-mono" dir="ltr">JSON-LD Active</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 flex items-center justify-between border-t border-emerald-500/40">
                  <span className="text-xs font-black text-slate-300">
                    هل تريد هذه الأرقام لموقعك؟
                  </span>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أريد وضع خطة سيو لتصدر موقعي في جوجل")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-black text-emerald-400 hover:text-emerald-300 underline"
                  >
                    ابدأ خطة التصدر الآن ←
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <section className="py-14 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoHeroStats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/90 border-2 border-emerald-500/70 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:border-emerald-400 transition-all"
              >
                <div className="bg-slate-900 p-3.5 rounded-2xl border border-emerald-500/40 mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black text-emerald-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-lg font-black text-white mb-2">
                  {stat.label}
                </div>
                <p className="text-xs md:text-sm text-slate-300 font-bold">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-sm font-black inline-block mb-4">
              عندما يجتمع المبرمج المحترف مع خبير الـ SEO
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا تتفوق مواقع عملائنا في <span className="text-emerald-600">الصفحة الأولى لجوجل</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              خوارزميات جوجل في 2026 لم تعد تنخدع بحشو الكلمات المفتاحية؛ بل تقيس <strong className="text-slate-900">سرعة الكود البرمجي، تجربة المستخدم على الجوال، هيكل البيانات المنظمة (Schema)، والعمق الدلالي للمحتوى</strong>. لأننا مطورون بالأساس، ننفذ لك ما تعجز عنه وكالات التسويق العادية:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="bg-[#f5f7f5] p-6 md:p-8 rounded-3xl border-4 border-emerald-500 shadow-xl">
                <div className="bg-slate-900 text-white p-6 rounded-2xl border-2 border-emerald-400 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaBrain className="w-8 h-8 text-emerald-400" />
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      منظومة السيو الحديث والذكاء الاصطناعي (SEO + GEO)
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    نهيئ موقعك ليتصدر في كافة قنوات البحث الحديثة التي يستخدمها عملاؤك اليوم:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      "بحث جوجل الطبيعي (Google Organic)",
                      "خرائط جوجل (Google Maps 3-Pack)",
                      "ملخصات جوجل الذكية (AI Overviews)",
                      "ترشيحات ChatGPT & Perplexity",
                      "تسوق جوجل (Google Shopping)",
                      "بحث الصور والفيديو (Visual Search)"
                    ].map((channel, cIdx) => (
                      <div
                        key={cIdx}
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3 py-2 rounded-xl text-xs font-black"
                      >
                        ✓ {channel}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-300 mb-6">
                  <h4 className="font-black text-slate-900 text-base md:text-lg mb-2">
                    السيو كأصل استثماري مقابل الإيجار الإعلاني المؤقت:
                  </h4>
                  <p className="text-xs md:text-sm text-slate-600 font-bold leading-relaxed">
                    الإعلانات الممولة تشبه استئجار شقة؛ بمجرد التوقف عن الدفع تصبح بلا مأوى. أما السيو (SEO) فهو بناء عقار ملك لك على الشارع الرئيسي في جوجل يجلب لك العملاء مجاناً لسنوات طويلة.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400">
                  <div>
                    <h4 className="font-black text-white text-base md:text-lg">
                      اكشف فرص الكلمات الذهبية في مجالك
                    </h4>
                    <p className="text-xs md:text-sm text-emerald-200 font-bold">
                      تواصل معنا لنرسل لك تحليلاً مبدئياً لأقوى الكلمات الشرائية لنشاطك.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أرغب في معرفة أهم الكلمات المفتاحية الشرائية لمجالي وخطة السيو")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-emerald-50 text-slate-900 font-black text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-emerald-600" />
                    <span>تواصل عبر واتساب</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaCode className="w-6 h-6 text-emerald-600" />,
                  title: "تنفيذ برمجي مباشر للـ Technical SEO بدون وسيط",
                  desc: "لا نعطيك ملفات PDF معقدة لتبحث عمن ينفذها؛ نحن ندخل للكود البرمجي لموقعك، نصلح السرعة، نضبط الـ SSR، ونزرع أكواد الـ Schema بأنفسنا."
                },
                {
                  icon: <FaBullseye className="w-6 h-6 text-emerald-600" />,
                  title: "التركيز على الكلمات التي تولد مبيعات وليس مجرد زيارات",
                  desc: "نستهدف الكلمات التي يبحث بها العميل الجاهز للشراء (مثل: شركة تصميم، سعر، توريد، حجز، شراء) لتحقيق عائد مالي سريع وملموس."
                },
                {
                  icon: <FaSitemap className="w-6 h-6 text-emerald-600" />,
                  title: "بناء معمارية صفحات محلية وإقليمية (Multi-City Silos)",
                  desc: "نبني لموقعك صفحات مستهدفة لكل مدينة ومنطقة تخدمها في مصر أو السعودية أو الإمارات أو الكويت للسيطرة الكاملة على السوق."
                },
                {
                  icon: <FaUserCheck className="w-6 h-6 text-emerald-600" />,
                  title: "دمج السيو مع تحسين معدل التحويل (SEO + CRO)",
                  desc: "بعد جلب الزائر من جوجل لموقعك، نضمن وجود تجربة مستخدم مقنعة وأزرار تواصل واتساب ونماذج طلب تحول هذا الزائر إلى عميل فعلي."
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#f5f7f5] border-2 border-emerald-500/80 hover:border-emerald-600 rounded-2xl p-5 flex items-start gap-4 shadow-sm transition-all"
                >
                  <div className="bg-white p-3 rounded-xl border-2 border-emerald-400 shadow-sm flex-shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-black text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              منظومة سيو متكاملة 360 درجة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا التخصصية في <span className="text-emerald-600">تحسين محركات البحث (SEO)</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نغطي كافة جوانب السيو التقني، الداخلي، المحلي، والخارجي لنضع موقعك في القمة ونحافظ على صدارته:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seoCoreServices.map((srv, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border-4 border-emerald-500 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.1)] p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="bg-emerald-50 border-2 border-emerald-500 text-emerald-700 p-3.5 rounded-2xl">
                      {srv.icon}
                    </div>
                    <span className="bg-slate-900 text-emerald-400 border border-emerald-500 text-[11px] font-black px-2.5 py-1 rounded-full">
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-3 leading-snug">
                    {srv.title}
                  </h3>

                  <p className="text-slate-600 font-bold text-xs md:text-sm leading-relaxed mb-5">
                    {srv.description}
                  </p>

                  <ul className="space-y-2 mb-6 border-t border-emerald-100 pt-4">
                    {srv.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs font-black text-slate-800"
                      >
                        <FaCheckCircle className="text-emerald-600 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب خدمة (${srv.title}) لموقعي`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`اطلب ${srv.title}`}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>اطلب هذه الخدمة الآن</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              التفوق البرمجي في البيانات المنظمة (Structured Data)
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              مختبر أكواد <span className="text-emerald-400">JSON-LD Schema</span> لتصدر نتائج جوجل الغنية
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              نحن نبرمج أكواد Schema مخصصة داخل صفحات موقعك لتتحدث مباشرة مع خوارزميات جوجل ومحركات الذكاء الاصطناعي وتبرز نجوم التقييم والأسعار والأسئلة:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {schemaExamples.map((scm, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSchemaType(idx)}
                  className={`w-full p-5 rounded-2xl border-2 text-right transition-all ${
                    activeSchemaType === idx
                      ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                      : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                  }`}
                >
                  <div className="font-black text-base md:text-lg mb-1.5 flex items-center justify-between">
                    <span>{scm.typeLabel}</span>
                    <FaCode className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <p className={`text-xs font-bold leading-relaxed ${activeSchemaType === idx ? "text-slate-900" : "text-slate-400"}`}>
                    {scm.benefit}
                  </p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-slate-950 border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-slate-900 px-5 py-3 border-b border-emerald-500/40 flex items-center justify-between" dir="ltr">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-teal-500 inline-block" />
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  application/ld+json — Rich Snippet Engine
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{schemaExamples[activeSchemaType].codeSnippet}</pre>
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-300">
                  ✓ يتم توليد هذا الكود ديناميكياً لكل صفحة ومنتج في موقعك
                </span>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أريد تفعيل (${schemaExamples[activeSchemaType].typeLabel}) وتطوير السيو التقني لموقعي`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  اطلب تفعيل الـ Schema لموقعك ←
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أداة محاكاة النمو والتوفير الإعلاني
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              احسب عائد استثمارك في <span className="text-emerald-600">السيو (SEO ROI Simulator)</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              حدد مجال عملك والسوق المستهدف لترى حجم الزيارات المجانية والعملاء وقيمة الميزانية الإعلانية التي سيوفرها السيو لمشروعك شهرياً:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-6 md:p-8 space-y-6">
              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  1. اختر قطاع ومجال عملك:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {simIndustries.map((ind, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimIndustry(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        simIndustry === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {ind.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  2. اختر السوق الجغرافي المستهدف:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {simCountries.map((cnt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimTargetCountry(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs transition-all ${
                        simTargetCountry === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {cnt.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  3. ما هو الوضع الحالي لموقعك الإلكتروني؟
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {simStatuses.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimCurrentStatus(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs transition-all ${
                        simCurrentStatus === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  4. اختر مستوى خطة السيو المطلوبة:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {simPackages.map((pk, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSimPackageLevel(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        simPackageLevel === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {pk.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-emerald-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                النتائج التقديرية بعد تصدر الكلمات
              </div>
              <h3 className="text-xl md:text-2xl font-black text-emerald-400 mb-5">
                عائد النمو العضوي لموقعك شهرياً
              </h3>

              <div className="space-y-4 mb-6">
                <div className="bg-slate-800 p-4 rounded-2xl border border-emerald-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-300 font-bold block">الزيارات المجانية المتوقعة شهرياً</span>
                    <span className="text-[11px] text-emerald-400 font-bold">من الباحثين في جوجل</span>
                  </div>
                  <span className="text-2xl md:text-3xl font-black text-white">
                    +{estimatedMonthlyTraffic.toLocaleString()}
                  </span>
                </div>

                <div className="bg-slate-800 p-4 rounded-2xl border border-emerald-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-300 font-bold block">العملاء والطلبات المتوقعة شهرياً</span>
                    <span className="text-[11px] text-emerald-400 font-bold">اتصالات، واتساب، ومبيعات</span>
                  </div>
                  <span className="text-2xl md:text-3xl font-black text-emerald-400">
                    +{estimatedMonthlyLeads.toLocaleString()}
                  </span>
                </div>

                <div className="bg-emerald-950 p-4 rounded-2xl border-2 border-emerald-400 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-emerald-200 font-black block">قيمة التوفير الإعلاني الشهري</span>
                    <span className="text-[11px] text-emerald-300 font-bold">لو اشتريت هذه النقرات من Google Ads</span>
                  </div>
                  <span className="text-2xl font-black text-white" dir="ltr">
                    ${savedAdSpendMonthly.toLocaleString()}/mo
                  </span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  `مرحباً م. عمرو، قمت بتجربة محاكي السيو:\n- المجال: ${simIndustries[simIndustry].name}\n- السوق: ${simCountries[simTargetCountry].name}\n- الخطة: ${simPackages[simPackageLevel].label}\nأرغب في بدء خطة السيو لموقعي.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>احصل على خطة تحقيق هذه الأرقام الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              خبرة برمجية في كافة أنظمة إدارة المحتوى
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              تهيئة سيو مخصصة حسب <span className="text-emerald-600">منصة موقعك أو متجرك</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              كل منصة برمجية لها أسرارها في الأرشفة؛ اختر منصة موقعك لترى كيف نطورها هندسياً لتتصدر جوجل:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {platformSeoMatrix.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformSeoTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all ${
                  activePlatformSeoTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 block mb-1">{plat.badge}</span>
                <span>{plat.platform}</span>
              </button>
            ))}
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {platformSeoMatrix[activePlatformSeoTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {platformSeoMatrix[activePlatformSeoTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {platformSeoMatrix[activePlatformSeoTab].techPoints.map((pt, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-[#f5f7f5] p-4 rounded-xl border-2 border-emerald-300 flex items-start gap-2.5"
                >
                  <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-black text-slate-900 text-xs md:text-sm">{pt}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، موقعي يعمل على (${platformSeoMatrix[activePlatformSeoTab].platform}) وأريد تحسين السيو الخاص به`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>اطلب تهيئة السيو لمنصتك الآن</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              فهم عميق لسلوك الباحث في كل دولة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              خطط سيو مخصصة لأسواق <span className="text-emerald-600">السعودية، الإمارات، الكويت، ومصر</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              المصطلحات البحثية وطبيعة المنافسة تختلف من دولة لأخرى؛ اختر سوقك المستهدف لتستعرض خطتنا له:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {regionalSeoStrategies.map((reg, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMarketTab(idx)}
                className={`p-4 rounded-2xl border-2 text-right font-black text-xs md:text-sm transition-all flex flex-col justify-between ${
                  activeMarketTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className="text-xl mb-1 block">{reg.flag}</span>
                <span>{reg.market}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {regionalSeoStrategies[activeMarketTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-6">
              {regionalSeoStrategies[activeMarketTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {regionalSeoStrategies[activeMarketTab].highlights.map((hl, hIdx) => (
                <div key={hIdx} className="bg-white p-4 rounded-xl border border-emerald-300 flex items-start gap-2.5 shadow-sm">
                  <FaCheckDouble className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-xs md:text-sm">{hl}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، أستهدف (${regionalSeoStrategies[activeMarketTab].market}) وأرغب في خطة سيو لتصدر نتائج جوجل`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-3.5 rounded-xl border-2 border-emerald-500 transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5 text-emerald-400" />
              <span>اطلب خطة تصدر هذا السوق الآن</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              علاج جذري لمشاكل الأرشفة والترتيب
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              لماذا لا يظهر موقعك في <span className="text-emerald-600">الصفحة الأولى لجوجل</span> حتى الآن؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اضغط على المشكلة التي تواجه موقعك حالياً لتعرف كيف نشخصها ونعالجها هندسياً:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {seoDiagnostics.map((diag, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDiagnosticTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeDiagnosticTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span>{diag.problem}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeDiagnosticTab === idx ? "text-emerald-400" : "text-slate-400"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">العَرَض الذي تلاحظه:</span>
                <p className="text-slate-800 font-black text-base md:text-lg mb-5 bg-[#f5f7f5] p-4 rounded-xl border border-emerald-200">
                  &ldquo;{seoDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-black text-emerald-700 uppercase block mb-1">التدخل الهندسي والتسويقي الذي نطبقه:</span>
                <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                  {seoDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl border-2 border-emerald-400 text-center">
                <FaChartBar className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <div className="text-xs text-emerald-200 font-bold mb-2">النتيجة بعد المعالجة:</div>
                <div className="text-lg font-black text-white mb-6">
                  {seoDiagnostics[activeDiagnosticTab].expectedOutcome}
                </div>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أعاني من مشكلة (${seoDiagnostics[activeDiagnosticTab].problem}) وأريد فحص وتطوير السيو لموقعي`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-emerald-50 text-slate-900 font-black py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>اطلب حل هذه المشكلة الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              معايير الجودة الصارمة لدينا
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              أهم المعايير التي نضبطها في <span className="text-emerald-600">موقعك لتصدر جوجل</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              استعرض قائمة الفحص الهندسية التي نطبقها على كل موقع ونتأكد من اجتيازها بنسبة 100%:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {auditChecklistCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAuditCategory(idx)}
                className={`p-4 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all ${
                  activeAuditCategory === idx
                    ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                {cat.catName}
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-6 md:p-10 shadow-lg space-y-3.5">
            {auditChecklistCategories[activeAuditCategory].items.map((item, iIdx) => (
              <div
                key={iIdx}
                className="bg-white p-4 rounded-2xl border-2 border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-emerald-600 w-5 h-5 flex-shrink-0" />
                  <span className="font-black text-slate-900 text-xs md:text-base">{item.title}</span>
                </div>
                <span className="bg-slate-900 text-emerald-400 text-[11px] font-black px-3 py-1 rounded-full self-start sm:self-center whitespace-nowrap">
                  الأثر: {item.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              استراتيجيات مفصلة لطبيعة عميلك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              خطط سيو متخصصة لأهم <span className="text-emerald-600">القطاعات التجارية</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر قطاعك التجاري لترى كيف نهيئ موقعك ليتصدر الكلمات الأكثر ربحية في مجالك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {seoIndustries.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustrySeoTab(idx)}
                  className={`w-full text-right p-4 rounded-2xl font-black text-base transition-all border-2 flex items-center justify-between ${
                    activeIndustrySeoTab === idx
                      ? "bg-emerald-600 text-white border-emerald-700 shadow-md"
                      : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                  }`}
                >
                  <span>{ind.sector}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                {seoIndustries[activeIndustrySeoTab].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {seoIndustries[activeIndustrySeoTab].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                ما ننفذه لتصدر موقعك في هذا القطاع:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {seoIndustries[activeIndustrySeoTab].deliverables.map((del, i) => (
                  <div
                    key={i}
                    className="bg-[#f5f7f5] p-3.5 rounded-xl border border-emerald-300 flex items-start gap-2.5 shadow-sm"
                  >
                    <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="font-black text-slate-800 text-xs md:text-sm">{del}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في قطاع (${seoIndustries[activeIndustrySeoTab].sector}) وأريد خطة سيو لتصدر نتائج جوجل`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب خطة سيو لقطاعك الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مقارنة بين <span className="text-emerald-600">السيو الهندسي معنا</span> والخيارات الأخرى
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              لماذا يُعد الاستثمار في السيو التقني والتسويقي القرار الأذكى لنمو شركتك على المدى الطويل؟
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-base">معيار المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-emerald-400 bg-slate-800">
                      السيو الهندسي معنا (Technical + Semantic SEO)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-300">
                      الاعتماد على الإعلانات الممولة فقط
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-400">
                      السيو التقليدي العشوائي
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {seoComparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-black text-slate-900 text-xs md:text-sm bg-[#f5f7f5]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-black text-emerald-800 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.ourSeo}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-600 text-xs md:text-sm">
                        {row.paidAds}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-sm">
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

      <section id="packages" className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              خطط مدروسة تناسب حجم وأهداف مشروعك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تحسين محركات البحث وتصدر جوجل (SEO)</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الباقة المناسبة لمرحلة موقعك الحالية، مع تنفيذ برمجي وتسويقي كامل بأيدي خبراء:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {seoPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between border-4 transition-all ${
                  pkg.featured
                    ? "bg-slate-900 text-white border-emerald-500 shadow-[0_25px_60px_-15px_rgba(16,185,129,0.35)] lg:-translate-y-4"
                    : "bg-white text-slate-900 border-emerald-500 shadow-lg"
                }`}
              >
                <div>
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-xs font-black mb-4 ${
                      pkg.featured
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-emerald-100 text-emerald-900 border border-emerald-400"
                    }`}
                  >
                    {pkg.badge}
                  </span>

                  <h3 className="text-2xl font-black mb-3">{pkg.name}</h3>
                  <p
                    className={`text-sm font-bold mb-6 leading-relaxed ${
                      pkg.featured ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {pkg.desc}
                  </p>

                  <div
                    className={`border-t pt-6 mb-8 space-y-3 ${
                      pkg.featured ? "border-slate-700" : "border-emerald-200"
                    }`}
                  >
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-black">
                        <FaCheckCircle
                          className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                            pkg.featured ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في الاشتراك في (${pkg.name})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={pkg.cta}
                  className={`w-full py-4 px-6 rounded-2xl font-black text-center flex items-center justify-center gap-2 transition-all shadow-md ${
                    pkg.featured
                      ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white"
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
        className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white text-slate-900 rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 px-4 py-1 rounded-full text-xs font-black inline-block mb-3">
                فحص تقني وتسويقي مجاني 100%
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-3">
                احصل على <span className="text-emerald-600">تقرير فحص سيو مجاني</span> لموقعك الآن
              </h2>
              <p className="text-slate-600 font-bold text-sm md:text-base">
                أدخل بياناتك ورابط موقعك (أو مجال عملك)، وسنقوم بفحصه وإرسال أهم فرص التصدر والمشاكل التقنية مباشرة إليك عبر الواتساب:
              </p>
            </div>

            <form onSubmit={handleAuditSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    الاسم الكامل <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={auditName}
                      onChange={(e) => setAuditName(e.target.value)}
                      placeholder="اسمك أو اسم الشركة"
                      className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-black text-slate-900 outline-none"
                    />
                    <FaUserCheck className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    رقم الجوال (واتساب) <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={auditPhone}
                      onChange={(e) => setAuditPhone(e.target.value)}
                      placeholder="010xxxxxxx / +9665xxxxxxx"
                      className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-black text-slate-900 outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaPhoneAlt className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    البريد الإلكتروني (اختياري)
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={auditEmail}
                      onChange={(e) => setAuditEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-black text-slate-900 outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaEnvelope className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    رابط موقعك الإلكتروني (أو اكتب مجال عملك إذا لم يوجد موقع) <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={auditWebsiteUrl}
                      onChange={(e) => setAuditWebsiteUrl(e.target.value)}
                      placeholder="https://example.com أو مجال النشاط"
                      className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-black text-slate-900 outline-none"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                    <FaGlobe className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    السوق الجغرافي المستهدف
                  </label>
                  <select
                    value={auditTargetMarket}
                    onChange={(e) => setAuditTargetMarket(e.target.value)}
                    className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 px-4 text-sm font-black text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="السوق السعودي والخليجي">السوق السعودي والخليجي</option>
                    <option value="السوق الإماراتي (دبي وأبوظبي والشارقة)">السوق الإماراتي (دبي وأبوظبي والشارقة)</option>
                    <option value="السوق الكويتي">السوق الكويتي</option>
                    <option value="السوق المصري">السوق المصري</option>
                    <option value="استهداف دولي متعدد الدول واللغات">استهداف دولي متعدد الدول واللغات</option>
                  </select>
                </div>
              </div>

              {auditError && (
                <div className="bg-amber-50 border-2 border-amber-500 text-amber-900 px-4 py-3 rounded-xl text-xs md:text-sm font-black">
                  ⚠️ {auditError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg py-4 px-8 rounded-2xl shadow-lg border-2 border-emerald-800 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>إرسال طلب الفحص المجاني عبر الواتساب الآن</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            الدليل الشامل لتحسين محركات البحث (SEO) وتصدر نتائج جوجل في 2026
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              شهدت خوارزميات محرك البحث جوجل تطوراً جذرياً مع دمج تقنيات الذكاء الاصطناعي والبحث الدلالي. لم يعد <strong className="text-slate-900">تحسين محركات البحث (SEO)</strong> مجرد تكرار للكلمات المفتاحية داخل نص قصير، بل أصبح هندسة متكاملة تجمع بين <strong className="text-emerald-700">الأداء التقني الفائق (Technical Performance)، السلطة الموضوعية (Topical Authority)، وتجربة المستخدم المقنعة (User Experience & E-E-A-T)</strong>.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. لماذا يعتبر السيو التقني (Technical SEO) حجر الزاوية لأي موقع متصدر؟
            </h3>
            <p>
              تخيل أنك دعوت حكماً لتقييم كتابك، لكن صفحات الكتاب ملتصقة ببعضها ومكتوبة بلغة غير مفهومة! هذا بالضبط ما يحدث عندما يزور Googlebot موقعاً بطيئاً أو مليئاً بأخطاء الجافاسكريبت والروابط المكررة. نحن نضمن أن تكون البنية البرمجية لموقعك (سواء كان مبنياً بـ <strong className="text-slate-900">Next.js أو WordPress أو Shopify</strong>) نظيفة وسريعة بنسبة 99%، ومزودة بخرائط XML وأكواد <strong className="text-emerald-700">JSON-LD Schema</strong> التي تشرح لجوجل كل تفصيلة في خدماتك ومنتجاتك.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. الفرق بين الكلمات المعلوماتية والكلمات الشرائية (Commercial & Transactional Intent)
            </h3>
            <p>
              نجاح حملة السيو لا يقاس فقط بعدد الزوار، بل بعدد العملاء الفعليين الذين يتواصلون معك أو يشترون من متجرك. لذلك نركز في استراتيجيتنا على استهداف الكلمات ذات النية الشرائية العالية ومصطلحات البحث المحلية في مدينتك ودولتك، مما يضمن أن كل زائر يدخل لموقعك من جوجل هو مشروع عميل حقيقي يبحث عن خدمتك الآن.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. التهيئة لمحركات الإجابة والذكاء الاصطناعي (GEO - Generative Engine Optimization)
            </h3>
            <p>
              مع انتشار ملخصات الذكاء الاصطناعي في أعلى بحث جوجل (AI Overviews) واعتماد الملايين على ChatGPT في البحث عن أفضل الشركات والخدمات، نؤسس موقعك بهيكلة إجابات مباشرة وبيانات منظمة تجعل نماذج الذكاء الاصطناعي تعتمد موقعك كمصدر موثوق وترشح اسم شركتك للعملاء الباحثين.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-3">
              إجابات شاملة لكل استفساراتك حول السيو
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              الأسئلة الشائعة حول <span className="text-emerald-600">تحسين محركات البحث (SEO)</span>
            </h2>
          </div>

          <div className="space-y-4">
            {seoFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-emerald-500 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 md:p-6 text-right flex items-center justify-between gap-4 font-black text-base md:text-lg text-slate-900 hover:text-emerald-700 transition-colors"
                >
                  <span>{faq.q}</span>
                  <FaChevronDown
                    className={`w-5 h-5 text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-5 pb-6 md:px-6 text-slate-700 font-bold text-sm md:text-base leading-relaxed border-t border-emerald-200 pt-4 bg-[#f5f7f5]/60"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 bg-gradient-to-br from-emerald-700 to-emerald-900 border-4 border-emerald-400 rounded-3xl p-8 md:p-14 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            هل أنت مستعد لانتزاع الصدارة من منافسيك في جوجل؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على فحص شامل لموقعك وخطة عمل واضحة لتصدر الكلمات المفتاحية الشرائية ومضاعفة أرباحك.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في خطة تحسين محركات البحث SEO لموقعي")}
              target="_blank"
              rel="noopener noreferrer"
              title="تواصل عبر واتساب الآن"
              className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-slate-900 font-black text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-emerald-600" />
              <span>تواصل عبر واتساب: {displayPhone}</span>
            </a>

            <Link
              href="/ar/contact"
              title="صفحة اتصل بنا"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-black text-lg px-8 py-5 rounded-2xl border-2 border-emerald-300 transition-colors"
            >
              أرسل تفاصيل مشروعك
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}