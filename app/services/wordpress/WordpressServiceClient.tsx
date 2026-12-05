"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Footer from "../../../components/Footer";
import FloatingSocials from "../../../components/FloatingSocials";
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

export default function WordpressServiceClient() {
  // =====================================================================
  // حالات التفاعل (States) داخل صفحة خدمة تصميم مواقع ووردبريس
  // =====================================================================
  const [activeArchTab, setActiveArchTab] = useState<number>(0);
  const [activeEcosystemTab, setActiveEcosystemTab] = useState<number>(0);
  const [activeCodeSnippetTab, setActiveCodeSnippetTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeDiagnosticTab, setActiveDiagnosticTab] = useState<number>(0);
  const [activeSecurityTab, setActiveSecurityTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // حالات حاسبة ومخطط مشروع ووردبريس التفاعلي (WordPress Project Planner)
  const [calcWpType, setCalcWpType] = useState<number>(0);
  const [calcTargetMarket, setCalcTargetMarket] = useState<number>(0);
  const [calcSpeedSecurity, setCalcSpeedSecurity] = useState<number>(1);
  const [calcLanguageSetup, setCalcLanguageSetup] = useState<number>(1);

  // حالات نموذج طلب موقع ووردبريس أو تطوير موقع حالي (Direct to WhatsApp)
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [projectTypeSelect, setProjectTypeSelect] = useState<string>("موقع شركة تعريفي / خدمي (Corporate)");
  const [serviceGoalSelect, setServiceGoalSelect] = useState<string>("تصميم وبناء موقع ووردبريس جديد من الصفر");
  const [formError, setFormError] = useState<string>("");

  // إعدادات رقم الواتساب الرسمي المعتمد
  const whatsappNumber = "201020347946";
  const displayPhone = "01020347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  // دالة إرسال طلب موقع ووردبريس تلقائياً إلى الواتساب
  const handleWpFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setFormError("يرجى إدخال الاسم ورقم الجوال (الواتساب) لإرسال طلبك.");
      return;
    }
    setFormError("");

    const message = `مرحباً م. عمرو، أرغب في طلب خدمة تصميم وتطوير موقع ووردبريس (WordPress):
----------------------------------
👤 *الاسم / الشركة:* ${clientName}
📱 *رقم الجوال:* ${clientPhone}
📧 *البريد الإلكتروني:* ${clientEmail || "غير محدد"}
🏢 *نوع الموقع:* ${projectTypeSelect}
🚀 *الخدمة المطلوبة:* ${serviceGoalSelect}
----------------------------------
أرجو التواصل معي لمناقشة خطة التنفيذ وعرض السعر.`;

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  // =====================================================================
  // 1. الإحصائيات والأرقام القياسية لمواقع ووردبريس المطورة لدينا
  // =====================================================================
  const wpStats = [
    {
      number: "+195",
      label: "موقع ومتجر ووردبريس ناجح",
      desc: "شركات، عيادات، منصات طبية وتعليمية، ومتاجر ووكومرس في مصر والخليج",
      icon: <FaWordpress className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "96/100",
      label: "سرعة أداء على Google PageSpeed",
      desc: "بنية كود نظيفة بدون قوالب ثقيلة مع تفعيل Cloudflare CDN والكاش",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "100%",
      label: "حماية وتأمين سيبراني متقدم",
      desc: "تشفير قواعد البيانات، إخفاء مسارات الدخول، وجدران حماية ضد الاختراق",
      icon: <FaShieldAlt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "#1 SEO",
      label: "صدارة مطلقة في محركات البحث",
      desc: "تأسيس سيو تقني ودلالي متكامل يجعل موقعك يتصدر نتائج جوجل",
      icon: <FaSearchDollar className="w-8 h-8 text-emerald-400" />
    }
  ];

  // =====================================================================
  // 2. الخدمات الثمانية المتكاملة في تطوير ووردبريس وووكومرس (8 Core Services)
  // =====================================================================
  const wpServices = [
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: "تصميم مواقع الشركات والمؤسسات (Corporate WordPress)",
      badge: "هوية مؤسسية فاخرة",
      description:
        "نصمم ونبرمج واجهات رقمية رسمية للشركات، المصانع، شركات المقاولات، ومكاتب المحاماة والاستشارات. مواقع تعكس الهيبة المؤسسية، تعرض سابقة الأعمال والخدمات، وتحول الزوار إلى طلبات عروض أسعار.",
      features: [
        "تصميم UI/UX مخصص 100% متناسق مع الهوية البصرية لشركتك",
        "عرض تفاعلي للمشاريع، الشهادات، والملف التعريفي (Company Profile PDF)",
        "لوحة تحكم عربية سهلة لإضافة الأخبار، الخدمات، والمقالات في دقائق",
        "ربط مباشر بالواتساب ونماذج طلب التسعير وأنظمة الـ CRM"
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "تصميم وتطوير متاجر ووكومرس (Custom WooCommerce Stores)",
      badge: "امتلك متجرك بالكامل بدون عمولات",
      description:
        "نبني متاجر إلكترونية متكاملة على نظام WooCommerce تمنحك ملكية كاملة 100% بدون أي اشتراكات منصات شهرية أو عمولات خفية على مبيعاتك، مع تخصيص كامل لصفحة المنتج وسلة الشراء.",
      features: [
        "تصميم متجر عصري سريع التصفح عبر الجوال يرفع معدل الشراء (CRO)",
        "ربط بوابات الدفع (Paymob، فوري، فاليو، مدى، تابي، تمارا، KNET)",
        "ربط أوتوماتيكي مع شركات الشحن (بوسطة، سمسا، أرامكس) وحساب شحن المحافظات",
        "برمجة صفحة إتمام دفع مختصرة في خطوة واحدة (One-Page Checkout)"
      ]
    },
    {
      icon: <FaCode className="w-9 h-9" />,
      title: "برمجة قوالب وإضافات خاصة (Custom PHP, Astra & Elementor Pro)",
      badge: "كود نظيف بدون إضافات زائدة",
      description:
        "لا نعتمد على القوالب الجاهزة البطيئة! نحن نبرمج أكواد PHP Shortcodes مخصصة، ونبني ترويسات وفوتر وشبكات عرض مخصصة (Custom Post Grids & Astra Hooks) تمنحك تصميماً فريداً وسرعة خارقة.",
      features: [
        "بناء قوالب فرعية مخصصة (Custom Child Themes) قابلة للتحديث بأمان",
        "برمجة أنواع منشورات وحقول مخصصة (Custom Post Types & ACF Pro)",
        "كتابة دوال PHP نظيفة تغنيك عن تثبيت عشرات الإضافات الخارجية",
        "توافق تام 100% مع كافة شاشات الجوال والتابلت والكمبيوتر"
      ]
    },
    {
      icon: <FaLanguage className="w-9 h-9" />,
      title: "مواقع ووردبريس ثنائية ومتعددة اللغات (Bilingual WPML / Polylang)",
      badge: "عربي RTL + إنجليزي LTR",
      description:
        "للشركات في الإمارات والسعودية ومصر وشركات السياحة والتصدير؛ نؤسس مواقع متعددة اللغات بهندسة صحيحة تفصل بين اتجاهات الـ RTL للعربية والـ LTR للإنجليزية مع تهيئة السيو لكل لغة.",
      features: [
        "ترجمة وهيكلة احترافية لكافة الصفحات، القوائم، والنماذج بكل لغة",
        "ضبط وسوم Hreflang البرمجية لأرشفة جميع اللغات في جوجل بدون تضارب",
        "سهولة إدارة وتعديل النص العربي والإنجليزي من نفس لوحة التحكم",
        "دعم تعدد العملات في متاجر ووكومرس حسب دولة الزائر"
      ]
    },
    {
      icon: <FaStethoscope className="w-9 h-9" />,
      title: "تصميم مواقع العيادات، المنصات الطبية، والمجلات الرقمية",
      badge: "أرشفة قوية وسرعة استثنائية",
      description:
        "نمتلك خبرة واسعة في بناء المنصات الطبية والدوائية، مواقع العيادات والمستشفيات، والمدونات والصحف الإخبارية الكبرى التي تحتوي على آلاف المقالات وتحتاج إلى أرشفة لحظية في جوجل.",
      features: [
        "تصميم بطاقات عرض مقالات وأدوية وخدمات طبية بفلترة وبحث فوري",
        "نظام حجز مواعيد إلكتروني للعيادات مرتبط بالواتساب والاستقبال",
        "توزيع ذكي للمساحات الإعلانية (AdSense Ready) للمنصات والمجلات",
        "تهيئة سيو طبي ومعلوماتي متقدم يتوافق مع معايير Google E-E-A-T"
      ]
    },
    {
      icon: <FaGraduationCap className="w-9 h-9" />,
      title: "منصات التعليم الإلكتروني والكورسات والسياحة (LMS & Booking)",
      badge: "حجز برامج وبيع دورات أونلاين",
      description:
        "نحول ووردبريس إلى منصة تعليمية متكاملة للأكاديميات والمدربين (LearnDash / TutorLMS)، أو منصة حجز فنادق وبرامج سياحية وتأجير سيارات مع الدفع الإلكتروني المباشر.",
      features: [
        "نظام إدارة طلاب، اختبارات إلكترونية، شهادات، وحماية الفيديوهات",
        "كتالوج برامج سياحية وفنادق مع فلاتر بحث ونماذج حجز فورية",
        "تفعيل الاشتراكات آلياً عبر فوري، فودافون كاش، مدى، أو الفيزا",
        "لوحة تحكم شاملة لمتابعة الحجوزات والمشتركين والتقارير المالية"
      ]
    },
    {
      icon: <FaBolt className="w-9 h-9" />,
      title: "تسريع مواقع ووردبريس وتأمينها (Speed & Security Hardening)",
      badge: "علاج بطء ووردبريس والاختراق",
      description:
        "هل موقعك الحالي على ووردبريس بطيء أو تعرض للاختراق؟ نقوم بتنظيف قاعدة البيانات، إزالة الأكواد الضارة، ضغط الملفات، وإعداد جدران الحماية السحابية ليصبح موقعك كالصاروخ.",
      features: [
        "رفع سرعة الموقع على الجوال والكمبيوتر لتجاوز اختبارات Core Web Vitals",
        "إعداد الكاش المتقدم (LiteSpeed Cache / WP Rocket) وشبكة Cloudflare CDN",
        "تأمين شامل ضد هجمات التخمين (Brute Force) والملفات الخبيثة (Malware)",
        "نظام نسخ احتياطي خارجي تلقائي يضمن عدم ضياع أي بيانات أبداً"
      ]
    },
    {
      icon: <FaRocket className="w-9 h-9" />,
      title: "تطوير Headless WordPress مع واجهة Next.js 15",
      badge: "قوة إدارة ووردبريس + سرعة Next.js",
      description:
        "للمنصات الكبرى التي تعشق سهولة لوحة تحكم ووردبريس ولكنها تريد سرعة وأمان Next.js الخارق؛ نربط ووردبريس كـ Back-end عبر WPGraphQL / REST API مع واجهة أمامية مبنية بـ Next.js 15.",
      features: [
        "فصل كامل بين لوحة إدارة المحتوى وبين واجهة الزوار لحماية 100%",
        "سرعة فتح صفحات أقل من 0.5 ثانية وتقييم أداء 99% في جوجل",
        "تحرير ونشر المقالات والصفحات من لوحة ووردبريس المعتادة لفريقك",
        "استقرار تام تحت ضغط ملايين الزيارات دون سقوط السيرفر"
      ]
    }
  ];

  // =====================================================================
  // 3. مقارنة معمارية ووردبريس لدينا (Architecture Tabs)
  // =====================================================================
  const wpArchitectures = [
    {
      tabName: "1. ووردبريس المطور هندسياً (Custom Astra / Hello + Clean PHP)",
      badge: "الأفضل للشركات، العيادات، والمنصات الخدمية",
      title: "بنية ووردبريس خفيفة ومخصصة الكود تجمع بين السرعة وسهولة الإدارة",
      description:
        "نبني موقعك باستخدام أنظف بنية برمجية في عالم ووردبريس؛ نعتمد على نواة خفيفة جداً مع كتابة أكواد التخصيص والشورت كود بـ PHP و CSS نقي. هذا يمنحك موقعاً يفتح بسرعة البرق، ويسمح لك في نفس الوقت بتعديل أي نص أو صورة بسهولة تامة.",
      specs: [
        "حجم صفحة خفيف جداً (أقل من 1 ميجابايت) لسرعة فتح فورية على الموبايل",
        "عدم الاعتماد على قوالب Envato/ThemeForest الثقيلة والمليئة بالمشاكل",
        "تخصيص كامل للهيدر والفوتر وشبكات عرض المقالات والخدمات برمجياً",
        "توافق تام مع إضافات السيو مثل RankMath Pro و Yoast SEO"
      ],
      recommendedFor: "مواقع الشركات، المكاتب الهندسية، العيادات، شركات السياحة، والمدونات الطبية والتقنية."
    },
    {
      tabName: "2. متاجر ووكومرس عالية التحويل (High-Performance WooCommerce)",
      badge: "الأفضل للتجار والبراندات الباحثة عن الملكية الكاملة",
      title: "متجر إلكتروني متكامل على ووكومرس مهيأ للمبيعات الضخمة",
      description:
        "نعيد هندسة WooCommerce ليتفوق في سرعة التصفح وسهولة الشراء؛ نفعل جداول الطلبات عالية الأداء (HPOS - High-Performance Order Storage)، ونصمم صفحة منتج وسلة شراء تفاعلية ترفع معدل التحويل وتتكامل مع كل بوابات الدفع والشحن في دولتك.",
      specs: [
        "تفعيل تقنية HPOS في قاعدة البيانات لمضاعفة سرعة معالجة الطلبات",
        "سلة جانبية منزلقة (Ajax Slide Cart) مع شريط شحن مجاني وعروض كميات",
        "صفحة دفع مختصرة (One-Step Checkout) مصممة خصيصاً لمستخدمي الجوال",
        "ملكية كاملة 100% للمتجر وقاعدة البيانات بدون عمولات منصات على مبيعاتك"
      ],
      recommendedFor: "المتاجر الإلكترونية، المصانع، تجار الجملة والتجزئة، والبراندات في مصر والخليج."
    },
    {
      tabName: "3. معمارية Headless WordPress + Next.js 15",
      badge: "للصحف الكبرى، المنصات الضخمة، والشركات النخبوية",
      title: "الدمج العبقري: لوحة تحكم ووردبريس الخلفية مع واجهة Next.js 15 الأمامية",
      description:
        "إذا كان فريق المحتوى لديك معتاداً على لوحة تحكم ووردبريس، ولكنك تريد واجهة موقع تعمل بأحدث تقنيات العالم (Next.js 15 & React)؛ نقوم بفصل الواجهة الأمامية واستضافتها على سحابة Vercel مع سحب المحتوى لحظياً عبر الـ API من ووردبريس.",
      specs: [
        "استحالة اختراق الموقع لأن لوحة ووردبريس مخفية ومعزولة تماماً عن الزوار",
        "سرعة أداء 99% وانتقال لحظي بين الصفحات بدون إعادة تحميل للمتصفح",
        "قدرة هائلة على تحمل ملايين الزوار في نفس اللحظة دون تأثر السيرفر",
        "أفضلية كاسحة في أرشفة وتصدر نتائج بحث جوجل (SSR Technical SEO)"
      ],
      recommendedFor: "البوابات الإخبارية والإعلامية، المنصات الطبية الكبرى، والشركات متعددة الجنسيات."
    }
  ];

  // =====================================================================
  // 4. منظومة الربط المالي والشحن لووكومرس في مصر والخليج
  // =====================================================================
  const wpPaymentEcosystems = [
    {
      country: "السوق المصري (Egypt WooCommerce)",
      flag: "🇪🇬",
      title: "ربط متكامل لبوابات الدفع والشحن لمواقع ومتاجر ووردبريس في مصر",
      desc: "نجهز موقعك أو متجر ووكومرس الخاص بك في مصر ليستقبل المدفوعات بالجنيه المصري عبر كافة الوسائل التي يفضلها العميل المصري، مع أتمتة الشحن لجميع المحافظات.",
      integrations: [
        "ربط رسمي مع Paymob باي موب (الفيزا، ماستركارد، وميزة)",
        "تفعيل الدفع عبر فودافون كاش، اتصالات كاش، وأكواد فوري (Fawry)",
        "تفعيل الشراء بالتقسيط عبر فاليو (ValU)، سهولة، وسيمبل",
        "ربط أوتوماتيكي مع شركة بوسطة (Bosta) ومايلرز لإصدار بوالص الشحن",
        "ضبط أسعار شحن مخصصة لكل محافظة ومناطق القاهرة والإسكندرية والدلتا والصعيد",
        "إرسال رسائل تأكيد الطلب وتتبع الشحنة تلقائياً للعميل عبر الواتساب"
      ]
    },
    {
      country: "السوق السعودي (Saudi Arabia WooCommerce)",
      flag: "🇸🇦",
      title: "تهيئة ووردبريس وووكومرس للسوق السعودي مع مدى وتابي وتمارا",
      desc: "نربط متجر ووكومرس أو موقعك الخدمي في السعودية بأقوى بوابات الدفع المعتمدة من البنك المركزي السعودي وشركات الشحن المحلية، مع التوافق مع الفوترة الضريبية.",
      integrations: [
        "ربط بطاقات مدى (Mada)، Apple Pay، و STC Pay عبر ميسر أو PayTabs أو هايبر باي",
        "تفعيل تقسيط المشتريات عبر تابي (Tabby) وتمارا (Tamara) على 4 دفعات",
        "ربط شركات الشحن السعودية (سمسا SMSA، أرامكس، سبل، وبوابة أوتو OTO)",
        "ضبط حساب ضريبة القيمة المضافة السعودية (15% VAT) وإصدار الفواتير",
        "حقول عنوان وطني مبسطة وتحديد الموقع على الخريطة لتسهيل التوصيل",
        "توافق كامل مع متطلبات توثيق المتاجر في منصة الأعمال السعودية"
      ]
    },
    {
      country: "السوق الإماراتي والكويتي (UAE & Kuwait WooCommerce)",
      flag: "🇦🇪 🇰🇼",
      title: "ربط Stripe وتابي وتمارا في الإمارات وكي نت (KNET) في الكويت",
      desc: "سواء كنت تستهدف دبي والإمارات بالدرهم الإماراتي (AED) أو دولة الكويت بالدينار الكويتي (KWD)، نوفر لك ربطاً برمجياً مستقراً لكافة وسائل الدفع والتوصيل السريع.",
      integrations: [
        "ربط Stripe UAE, Network International, PayTabs, و Telr في الإمارات",
        "ربط بوابة كي نت (KNET) عبر ماي فاتورة (MyFatoorah) أو تاب (Tap) أو Upayments في الكويت",
        "تفعيل Apple Pay وتقسيط تابي وتمارا لرفع معدل إتمام الشراء",
        "ربط شركات التوصيل في الإمارات (Quiqup, Aramex, Jeebly) والكويت (مشكور، أرمادا)",
        "تقسيم آلي لإمارات الدولة السبع أو محافظات ومناطق الكويت الستة في صفحة الدفع",
        "دعم تعدد العملات (AED, KWD, SAR, USD) واللغتين العربية والإنجليزية"
      ]
    }
  ];

  // =====================================================================
  // 5. مختبر أكواد ووردبريس المخصصة (Custom WordPress PHP Code Lab)
  // =====================================================================
  const wpCodeExamples = [
    {
      snippetTitle: "1. تسريع ووردبريس وإزالة الملفات الزائدة (Performance Optimization Hook)",
      benefit: "يقوم هذا الكود المخصص بتنظيف رأس الصفحة (WP Head) وإزالة سكربتات الإيموجي والملفات غير الضرورية التي يضيفها ووردبريس افتراضياً، مما يرفع سرعة التحميل ومؤشر LCP على الجوال فوراً.",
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
      snippetTitle: "2. شورت كود PHP مخصص لعرض البطاقات والخدمات بسرعة خارقة",
      benefit: "بدلاً من استخدام إضافات ثقيلة تبطئ قاعدة البيانات، نبرمج Shortcodes مخصصة بـ PHP لعرض شبكات المقالات أو الخدمات أو المنتجات بتصميم عصري واستعلام قاعدة بيانات فائق السرعة.",
      code: `<?php
/**
 * Amr Salem Custom Shortcode: Fast Service/Post Card Grid [amr_custom_grid]
 */
add_shortcode('amr_custom_grid', function($atts) {
    $q = new WP_Query([
        'post_type'      => 'post',
        'posts_per_page' => 6,
        'no_found_rows'  => true, // Boost SQL Query Speed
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
      snippetTitle: "3. تبسيط حقول الدفع في ووكومرس لمضاعفة المبيعات (WooCommerce CRO)",
      benefit: "يزيل الحقول المعقدة وغير الضرورية في صفحة الدفع (مثل الرمز البريدي والشركة والفاكس) ليتمكن العميل في مصر أو الخليج من إتمام طلبه في 10 ثوانٍ فقط.",
      code: `<?php
/**
 * Amr Salem WooCommerce CRO: Simplify Checkout Fields for Higher Conversion
 */
add_filter('woocommerce_checkout_fields', function($fields) {
    unset($fields['billing']['billing_company']);
    unset($fields['billing']['billing_postcode']);
    unset($fields['billing']['billing_address_2']);
    
    $fields['billing']['billing_phone']['placeholder'] = 'رقم الجوال (واتساب) لتأكيد الطلب';
    $fields['billing']['billing_phone']['priority']    = 25;
    return $fields;
});`
    }
  ];

  // =====================================================================
  // 6. بيانات حاسبة ومخطط موقع ووردبريس التفاعلي (WP Project Planner)
  // =====================================================================
  const calcWpTypes = [
    {
      title: "موقع شركة تعريفي / خدمي / مقاولات (Corporate WP)",
      arch: "Custom Lightweight Theme + Clean PHP",
      duration: "7 - 10 أيام عمل",
      desc: "واجهة مؤسسية فخمة وسريعة جداً لاستعراض خدماتك ومشاريعك وجلب العملاء."
    },
    {
      title: "متجر إلكتروني متكامل (WooCommerce Pro Store)",
      arch: "High-Performance WooCommerce + HPOS",
      duration: "12 - 18 يوم عمل",
      desc: "متجر كامل بملكيتك 100% مربوط ببوابات الدفع، التقسيط، وشركات الشحن."
    },
    {
      title: "منصة طبية / تعليمية كورسات / سياحة وحجوزات",
      arch: "Custom Post Types + Dynamic Booking/LMS",
      duration: "14 - 21 يوم عمل",
      desc: "منصة متخصصة بفلاتر بحث ذكية، أنظمة حجز، أو إدارة طلاب ودورات."
    },
    {
      title: "تطوير وتسريع وتأمين موقع ووردبريس حالي",
      arch: "Code Refactoring + Core Web Vitals & Security Fix",
      duration: "4 - 7 أيام عمل",
      desc: "إصلاح بطء موقعك الحالي، تنظيف الكود، تحديث التصميم، وتأسيس السيو."
    }
  ];

  const calcMarketsList = [
    { label: "السوق المصري (ربط Paymob / فوري / بوسطة / واتساب)", setup: "Egypt Localization & Gateways" },
    { label: "السوق السعودي (ربط مدى / تابي / تمارا / سمسا)", setup: "Saudi Localization & VAT Ready" },
    { label: "السوق الإماراتي أو الكويتي (Stripe / KNET / Tabby)", setup: "UAE & Kuwait Gateways" },
    { label: "موقع عالمي متعدد الدول والعملات", setup: "Global Multi-Region Setup" }
  ];

  const calcSpeedOptions = [
    { label: "تهيئة سرعة وحماية أساسية (SSL + Caching)", score: "أداء 90%+ وحماية قياسية" },
    { label: "تهيئة قصوى (Cloudflare CDN + WebP + جدار ناري + Schema SEO)", score: "أداء 96%+ وحماية سيبرانية مشددة" }
  ];

  const calcLangSetupOptions = [
    { label: "اللغة العربية فقط (تصميم RTL أصيل ومتقن)", langInfo: "واجهة عربية احترافية 100%" },
    { label: "ثنائي اللغة (عربي RTL + إنجليزي LTR مع سيو مزدوج)", langInfo: "Bilingual AR / EN + Hreflang" }
  ];

  // =====================================================================
  // 7. تشخيص مشاكل مواقع ووردبريس التقليدية وكيف نعالجها هندسياً
  // =====================================================================
  const wpDiagnostics = [
    {
      problem: "الموقع بطيء جداً في التحميل ولوحة التحكم ثقيلة ومليئة بالأخطاء",
      symptom: "الصفحات تستغرق أكثر من 5 ثوانٍ للفتح على الموبايل، وتظهر أخطاء في السيرفر عند دخول عدد قليل من الزوار.",
      engineeringFix:
        "السبب هو استخدام قوالب تجارية متضخمة وتثبيت أكثر من 30 إضافة غير متوافقة تستهلك رامات السيرفر. نقوم بحذف الإضافات الزائدة واستبدالها بأكواد PHP خفيفة، ننظف جداول قاعدة البيانات (wp_options autoload)، ونضبط الكاش السحابي ليفتح الموقع في أقل من ثانية.",
      resultMetric: "رفع سرعة الموقع من 40% إلى أكثر من 96% على Google PageSpeed"
    },
    {
      problem: "تعرض الموقع للاختراق أو ظهور إعلانات وروابط سبام غريبة في جوجل",
      symptom: "استيقظت لتجد موقعك محولاً لمواقع غريبة أو ظهرت آلاف الصفحات اليابانية/الأجنبية المفهرسة باسم موقعك في جوجل.",
      engineeringFix:
        "يحدث هذا بسبب استخدام قوالب أو إضافات مقرصنة (Nulled Plugins) تحتوي على أبواب خلفية (Backdoors). نقوم بعمل مسح جراحي لملفات السيرفر، نحذف كافة البرمجيات الخبيثة، نعتمد فقط على أكواد أصلية ونظيفة، ونغلق ثغرات `xmlrpc.php` ومسارات الدخول بجدار ناري سحابي.",
      resultMetric: "تطهير وحماية الموقع بنسبة 100% واستعادة ثقة محرك بحث جوجل"
    },
    {
      problem: "تكرار التصميم وظهور الموقع بشكل تقليدي لا يعكس قوة الشركة",
      symptom: "موقعك يشبه مئات المواقع الأخرى لأن من صممه اعتمد على قالب جاهز دون أي تخصيص للهوية البصرية أو تجربة المستخدم.",
      engineeringFix:
        "نصمم لك واجهة مستخدم (UI/UX) مخصصة بالكامل من الصفر؛ نبرمج هيدر وفوتر وبطاقات عرض خاصة بشركتك فقط، مع تناسق لوني وخطوط عربية تعكس الفخامة وتجعل الزائر يثق في علامتك التجارية من النظرة الأولى.",
      resultMetric: "هوية رقمية فريدة تميزك عن كافة المنافسين وتضاعف طلبات التواصل"
    },
    {
      problem: "عدم ظهور صفحات ومقالات الموقع في الصفحة الأولى لمحرك بحث جوجل",
      symptom: "تنشر محتوى أو تضيف خدمات ومنتجات، لكن الموقع لا يتصدر نتائج البحث وتضطر للاعتماد الدائم على الإعلانات الممولة.",
      engineeringFix:
        "نضبط البنية التقنية للسيو داخل ووردبريس؛ نعالج مشاكل أرشفة الوسوم والأرشيفات المكررة، نضبط ترويسات H1-H3، نزرع أكواد JSON-LD Schema المخصصة، ونبني شبكة روابط داخلية ترفع صفحات خدماتك ومنتجاتك إلى قمة نتائج جوجل.",
      resultMetric: "نمو مستدام في الزيارات المجانية والعملاء من بحث جوجل"
    }
  ];

  // =====================================================================
  // 8. حلول ووردبريس حسب القطاع التجاري (Industries Section)
  // =====================================================================
  const wpIndustries = [
    {
      sector: "الشركات، المصانع، والمقاولات",
      title: "تصميم مواقع ووردبريس للشركات القابضة، المصانع، وشركات المقاولات",
      desc: "نبني للشركات والمصانع بوابات رقمية رصينة باللغتين العربية والإنجليزية تستعرض خطوط الإنتاج، المشاريع الهندسية، وشهادات الجودة، مع كتالوجات منتجات PDF ونماذج طلب تسعير (RFQ).",
      deliverables: [
        "تصميم مؤسسي فاخر يبرز سابقة الأعمال والمشاريع المنفذة بالصور والفيديو",
        "كتالوج خدمات ومنتجات منظم باستخدام Custom Post Types",
        "دعم كامل للغتين العربية والإنجليزية لمخاطبة العملاء المحليين والدوليين",
        "تأسيس سيو قوي لتصدر الكلمات البحثية الخاصة بمجال شركتك أو مصنعك"
      ]
    },
    {
      sector: "المنصات الطبية، الأدوية، والعيادات",
      title: "تطوير المواقع الطبية، الموسوعات الدوائية، ومواقع العيادات والمراكز",
      desc: "نمتلك خبرة عملية متقدمة في هندسة المواقع الطبية والمرجعية؛ نبرمج قوالب سريعة جداً لعرض آلاف المقالات الطبية أو الأدوية في بطاقات منظمة مع بحث فوري، أو مواقع عيادات لحجز المواعيد.",
      deliverables: [
        "برمجة شبكات عرض مخصصة (Custom Post Grids) وتخصيص Astra/Elementor بكود نقي",
        "سرعة أرشفة فورية في جوجل وتوافق تام مع معايير السيو الطبي (E-E-A-T)",
        "نظام حجز مواعيد كشوفات واستشارات للعيادات مرتبط بالواتساب",
        "تجاوب مثالي مع الجوال وسهولة قراءة فائقة للباحثين والمرضى"
      ]
    },
    {
      sector: "المتاجر الإلكترونية والبراندات (WooCommerce)",
      title: "تصميم متاجر ووكومرس احترافية للأزياء، العطور، الأثاث، والتجزئة",
      desc: "امتلك متجرك الإلكتروني بالكامل على ووكومرس بتصميم يضاهي كبرى المنصات، مع ربط شامل لبوابات الدفع والتقسيط وشركات الشحن دون دفع أي عمولات على مبيعاتك.",
      deliverables: [
        "فلاتر بحث متقدمة حسب القسم، السعر، اللون، والمقاس بدون إعادة تحميل الصفحة",
        "ربط Paymob، فوري، فاليو، مدى، تابي، تمارا، كي نت، وشركات الشحن",
        "سلة شراء منزلقة وصفحة دفع مختصرة ترفع معدل إتمام الطلبات",
        "تهيئة Product Schema لظهور أسعار وتقييمات منتجاتك في بحث جوجل"
      ]
    },
    {
      sector: "شركات السياحة، الفنادق، والعقارات",
      title: "تصميم مواقع السياحة والرحلات والمنصات العقارية على ووردبريس",
      desc: "نطور لشركات السياحة والسفر وشركات التسويق العقاري منصات ديناميكية تستعرض البرامج السياحية أو الوحدات العقارية مع فلاتر بحث متطورة وحجز مباشر عبر الموقع أو الواتساب.",
      deliverables: [
        "صفحات تفصيلية للبرامج السياحية أو المشاريع العقارية مع معارض صور وخطط أسعار",
        "دعم تعدد اللغات (إنجليزي، ألماني، روسي، فرنسي، عربي) وتعدد العملات",
        "نماذج حجز وتسجيل اهتمام مرتبطة فوراً بالواتساب وأنظمة الـ CRM",
        "سرعة تحميل عالية للصور والفيديوهات بفضل تقنيات الضغط والتحميل الكسول"
      ]
    },
    {
      sector: "الأكاديميات، المدربون، والصحف الرقمية",
      title: "تصميم المنصات التعليمية (LMS) والمدونات والمواقع الإخبارية",
      desc: "سواء كنت تطلق أكاديمية لبيع الدورات التدريبية أونلاين أو موقعاً إخبارياً ومجلة متخصصة؛ نبني لك منصة ووردبريس تتحمل ضغط الزيارات العالي وتوفر تجربة مستخدم سلسة.",
      deliverables: [
        "نظام كورسات متكامل مع حماية المحتوى، اختبارات، وشهادات إتمام تلقائية",
        "أو تخطيط مجلة/صحيفة احترافية عالية السرعة ومهيأة لأرباح Google AdSense",
        "لوحة تحكم مبسطة للمحررين والمدربين لإضافة المحتوى بسهولة",
        "ربط وسائل الدفع المحلية والدولية لتحصيل رسوم الدورات والاشتراكات"
      ]
    }
  ];

  // =====================================================================
  // 9. جدول المقارنة: تطوير ووردبريس معنا vs المستقلين التقليديين vs المنصات المغلقة
  // =====================================================================
  const wpComparisonTable = [
    {
      criteria: "جودة الكود وسرعة الموقع",
      withUs: "هندسة كود نظيفة (Custom PHP & Lightweight Theme) تحقق سرعة 95%+ على الجوال",
      cheapWp: "تركيب قوالب جاهزة ثقيلة وعشرات الإضافات التي تجعل الموقع بطيئاً ومعرضاً للعطل",
      closedPlatforms: "سرعة متوسطة ولكن بدون أي قدرة على الوصول للكود أو تحسينه برمجياً"
    },
    {
      criteria: "الحماية والأمان السيبراني",
      withUs: "أكواد أصلية 100%، جدار حماية سحابي، إخفاء مسارات الإدارة، ونسخ احتياطي تلقائي",
      cheapWp: "استخدام قوالب وإضافات مقرصنة (Nulled) تفتح ثغرات خطيرة لاختراق الموقع",
      closedPlatforms: "أمان جيد ولكنك مقيد بشروط المنصة وقد يغلق حسابك لأي سبب"
    },
    {
      criteria: "الملكية الكاملة والتكاليف المستمرة",
      withUs: "ملكية 100% للكود وقاعدة البيانات والدومين، وبدون أي عمولات أو اشتراكات شهرية إجبارية",
      cheapWp: "غالباً ما يحتكر المنفذ بيانات الاستضافة أو يسلمك موقعاً يحتاج لصيانة مكلفة باستمرار",
      closedPlatforms: "أنت مستأجر للمتجر؛ تدفع اشتراكاً شهرياً بالدولار + عمولة على كل عملية بيع"
    },
    {
      criteria: "التخصيص والمرونة المستقبلية",
      withUs: "مرونة مطلقة لإضافة أي فكرة أو قسم جديد أو ربط الموقع بأي نظام خارجي (API / CRM)",
      cheapWp: "مقيد بما يوفره القالب الجاهز، وأي تعديل بسيط يفسد شكل الموقع",
      closedPlatforms: "مقيد تماماً بقوالب المنصة ولا يمكنك الخروج عن إطارها المحدود"
    },
    {
      criteria: "القوة في محركات البحث (SEO)",
      withUs: "ووردبريس معنا هو الملك في الـ SEO بفضل الهيكلة الدلالية، السرعة، وأكواد الـ Schema",
      cheapWp: "ترك أخطاء الأرشفة وتكرار الصفحات بدون ضبط مما يمنع تصدر الموقع في جوجل",
      closedPlatforms: "إمكانيات سيو محدودة جداً في التحكم بالروابط والبيانات المنظمة"
    }
  ];

  // =====================================================================
  // 10. باقات تصميم وبرمجة مواقع ووردبريس وووكومرس (3 باقات)
  // =====================================================================
  const wpPackages = [
    {
      name: "باقة موقع الشركة والخدمات (Corporate WordPress Pro)",
      badge: "مثالية للشركات، المكاتب، والعيادات",
      featured: false,
      desc: "موقع تعريفي وخدمي احترافي على ووردبريس يبرز قوة شركتك، يفتح بسرعة البرق، ويحول الزوار إلى عملاء واتصالات يومية.",
      features: [
        "تصميم UI/UX مخصص وعصري متجاوب 100% مع الجوال وكافة الشاشات",
        "حتى 10 صفحات متكاملة (الرئيسية، من نحن، خدماتنا، أعمالنا، المدونة، اتصل بنا)",
        "بناء هندسي نظيف الكود (أداء 95%+ على اختبارات سرعة جوجل)",
        "إمكانية عمل الموقع باللغة العربية أو ثنائي اللغة (عربي / إنجليزي)",
        "ربط مباشر بالواتساب ونماذج طلب عروض أسعار أو حجز مواعيد",
        "تأسيس سيو داخلي وتقني شامل (RankMath Pro + Schema + XML Sitemap)",
        "تأمين شامل للموقع وشهادة SSL مجانية + ربط خرائط جوجل والسوشيال ميديا",
        "تدريب عملي كامل على لوحة التحكم العربية + دعم فني مجاني"
      ],
      cta: "اطلب باقة موقع الشركة الآن"
    },
    {
      name: "باقة متجر ووكومرس المتكامل (WooCommerce Growth Pro)",
      badge: "الأكثر طلباً للتجار والبراندات في مصر والخليج",
      featured: true,
      desc: "متجر إلكتروني متكامل الأركان بملكيتك الحصرية 100% بدون عمولات شهرية، مربوط بالدفع والتقسيط والشحن وجاهز للمبيعات.",
      features: [
        "تصميم واجهة متجر فاخرة ترفع معدل التحويل والمبيعات (CRO)",
        "إضافة الأقسام والمنتجات مع الفلاتر الذكية (اللون، المقاس، السعر) والبحث الفوري",
        "برمجة سلة شراء منزلقة ذكية + صفحة إتمام دفع مختصرة في خطوة واحدة",
        "ربط بوابات الدفع (Paymob، فوري، فودافون كاش، مدى، Stripe، KNET) و COD",
        "تفعيل خدمات التقسيط الذكية (تابي Tabby، تمارا Tamara، وفاليو ValU)",
        "ربط شركات الشحن (بوسطة، مايلرز، سمسا، أرامكس) وضبط شحن المحافظات/المدن",
        "تأسيس سيو متكامل للمنتجات والأقسام + ربط Meta & TikTok & Snap Pixels",
        "حماية سيبرانية مشددة + تدريب كامل + دعم فني واستشارات مستمرة"
      ],
      cta: "ابدأ متجر ووكومرس المتكامل الآن"
    },
    {
      name: "باقة المنصات المخصصة و Headless WP (Enterprise & Custom WP)",
      badge: "للمنصات الكبرى، السياحة، العقارات، والتعليم",
      featured: false,
      desc: "الحل الهندسي الأقوى لبناء منصات ووردبريس مخصصة البرمجة (Custom PHP) أو ربط ووردبريس بواجهة Next.js 15 خارقة السرعة.",
      features: [
        "برمجة قوالب وشورت كود وحقول مخصصة بالكامل (Custom PHP & ACF Pro)",
        "أو بناء معمارية Headless WordPress مع واجهة أمامية بـ Next.js 15",
        "مثالي للمنصات الطبية، العقارية، السياحية، والأكاديميات التعليمية (LMS)",
        "دعم تعدد اللغات (عربي، إنجليزي، فرنسي، ألماني، روسي) وتعدد العملات",
        "أداء خارق (99/100) وإعداد خوادم سحابية وشبكة Cloudflare CDN متقدمة",
        "ربط برمجي مخصص (API Integration) مع أنظمة الـ CRM والـ ERP",
        "خطة سيو شاملة لبناء السلطة الموضوعية وتصدر الكلمات التنافسية في جوجل",
        "أولوية قصوى في التنفيذ والتطوير والدعم الفني المباشر مع م. عمرو سالم"
      ],
      cta: "احجز باقة المنصات المخصصة"
    }
  ];

  // =====================================================================
  // 11. الأسئلة الشائعة الموسعة (12 سؤالاً شائعاً حول تصميم مواقع ووردبريس)
  // =====================================================================
  const wpFaqs = FAQS;

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-900 overflow-x-hidden" dir="rtl">
      {/* الأيقونات العائمة والهيدر */}
      <FloatingSocials />

      {/* =====================================================================
          1. قسم الهيرو الرئيسي لخدمة ووردبريس (WORDPRESS HERO SECTION)
      ===================================================================== */}
      <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-28 px-4 md:px-10 overflow-hidden bg-[#f5f7f5] border-b-4 border-emerald-500">
        {/* خلفية الشبكة الهندسية */}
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

        {/* توهج زمردي خلفي */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[480px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%)",
            filter: "blur(95px)",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* العمود الأيمن: المحتوى التسويقي الرئيسي وأزرار الـ CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col items-start text-right"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-100 border-2 border-emerald-500 text-emerald-900 px-4 py-1.5 rounded-full font-black text-xs md:text-sm mb-6 shadow-sm">
                <FaWordpress className="text-emerald-600 w-5 h-5" />
                <span>هندسة وتطوير مواقع ووردبريس وووكومرس (Custom WordPress & WooCommerce)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.22] mb-6">
                خدمة <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">تصميم مواقع ووردبريس</span> فائقة السرعة والأمان والمؤسسة لتصدر جوجل
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                انسَ القوالب الجاهزة الثقيلة والمواقع البطيئة! نحن نصمم ونبرمج <strong className="text-slate-900">مواقع شركات، منصات طبية وتعليمية، ومتاجر ووكومرس (WooCommerce)</strong> بهندسة كود نظيفة <strong className="text-emerald-700">(Custom PHP & Lightweight Architecture)</strong>، تمنحك سرعة أداء 96%+، حماية سيبرانية كاملة، ولوحة تحكم عربية سلسة مع ربط شامل لبوابات الدفع والشحن في <strong className="text-slate-900">مصر، السعودية، الإمارات، والكويت</strong>.
              </p>

              {/* نقاط القوة السريعة في الهيرو */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "كود برمجي نقي وسرعة تحميل 96%+ على الجوال",
                  "تأمين سيبراني شامل وملكية كاملة 100% للموقع",
                  "ربط Paymob، فاليو، مدى، تابي، تمارا، KNET، وبوسطة",
                  "تأسيس هندسي للـ SEO لتصدر الصفحة الأولى في جوجل"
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

              {/* أزرار الـ Call To Action */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <a
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن تصميم وتطوير موقع ووردبريس احترافي")}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تواصل عبر واتساب لتصميم موقع ووردبريس"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>اطلب موقعك الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم مواقع ووردبريس"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف باقات ووردبريس</span>
                  <FaArrowLeft className="w-4 h-4 text-emerald-400" />
                </a>
              </div>
            </motion.div>

            {/* العمود الأيسر: عرض فيديو الخدمة + مؤشرات أداء الكود */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="bg-white rounded-3xl border-4 border-emerald-500 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] overflow-hidden">
                <div className="bg-slate-900 px-4 py-3 border-b-2 border-emerald-500 flex items-center justify-between" dir="ltr">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-teal-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-slate-600 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-emerald-300 font-bold tracking-wider">
                    custom-wp-architecture.php
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-slate-950">
                  <video
                    src="/websitedesign.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    title="تصميم وتطوير مواقع ووردبريس الاحترافية"
                  />
                </div>

                {/* شريط مؤشرات الأداء والأمان */}
                <div className="p-4 bg-slate-900 text-white grid grid-cols-3 gap-2 text-center border-t-2 border-emerald-500">
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">سرعة الأداء</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">96%+ Speed</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">الحماية</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">WAF Secured</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">تهيئة السيو</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">Schema Ready</span>
                  </div>
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      ملكية كاملة 100% بدون عمولات شهرية
                    </span>
                  </div>
                  <a
                    href="#wp-order-form"
                    title="اطلب موقعك الآن"
                    className="text-xs md:text-sm font-black text-emerald-700 hover:text-emerald-900 underline"
                  >
                    ابدأ مشروعك ←
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          2. شريط الإحصائيات والأرقام القياسية (WP STATS SECTION)
      ===================================================================== */}
      <section className="py-14 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wpStats.map((stat, idx) => (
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

      {/* =====================================================================
          3. لماذا يختلف تطوير ووردبريس الهندسي لدينا عن السوق التقليدي؟
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-sm font-black inline-block mb-4">
              هندسة برمجية وليست مجرد تركيب قوالب
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا نحن الخيار الأفضل لـ <span className="text-emerald-600">تصميم وتطوير موقع ووردبريس</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              الفرق بين موقع ووردبريس بطيء ومعرض للأعطال وبين منصة ووردبريس صاروخية تتصدر جوجل يكمن في <strong className="text-slate-900">طريقة بناء الكود البرمجي</strong>. نحن نتعامل مع ووردبريس كمهندسي برمجيات محترفين:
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
                    <FaCogs className="w-8 h-8 text-emerald-400" />
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      معمارية ووردبريس النظيفة (Clean Code WP Architecture)
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    بدلاً من إغراق موقعك بعشرات الإضافات الثقيلة، نبني لك المميزات المطلوبة بأكواد مخصصة خفيفة تضمن استقرار وأمان موقعك لسنوات:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      "أكواد PHP Shortcodes مخصصة وسريعة",
                      "تخصيص Astra / Hello Theme بكود نقي",
                      "حقول مخصصة ACF Pro لإدارة مرنة",
                      "قاعدة بيانات منظفة ومفهرسة (HPOS)",
                      "ضغط تلقائي للصور بصيغة WebP",
                      "جدار ناري سحابي Cloudflare WAF",
                      "تأسيس RankMath Pro & JSON Schema",
                      "لوحة تحكم عربية مبسطة لفريقك"
                    ].map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3 py-2 rounded-xl text-xs font-black"
                      >
                        ✓ {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400">
                  <div>
                    <h4 className="font-black text-white text-base md:text-lg">
                      هل تريد بناء موقع جديد أو تطوير موقعك الحالي؟
                    </h4>
                    <p className="text-xs md:text-sm text-emerald-200 font-bold">
                      تواصل معنا الآن للحصول على استشارة تقنية مجانية وعرض سعر.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أرغب في استشارة مجانية لتصميم أو تطوير موقع ووردبريس")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-emerald-50 text-slate-900 font-black text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5 text-emerald-600" />
                    <span>تحدث معنا الآن</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaBolt className="w-6 h-6 text-emerald-600" />,
                  title: "سرعة فتح قياسية ترفع مبيعاتك وتقييمك في جوجل",
                  desc: "نزيل كافة الأكواد غير المستخدمة (CSS/JS Bloat) ونضبط الكاش على مستوى السيرفر ليفتح موقعك في أقل من ثانية واحدة على الهواتف المحمولة."
                },
                {
                  icon: <FaLock className="w-6 h-6 text-emerald-600" />,
                  title: "حصانة أمنية كاملة ضد الاختراق والبرمجيات الخبيثة",
                  desc: "لا نستخدم أبداً أي قوالب أو إضافات غير رسمية؛ ونقوم بتأمين مسارات الدخول وقاعدة البيانات بجدران حماية متقدمة ونسخ احتياطي دوري."
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-emerald-600" />,
                  title: "الصديق المفضل لمحرك بحث جوجل (SEO Powerhouse)",
                  desc: "ووردبريس المهندس بطريقة صحيحة هو أقوى نظام لإدارة المحتوى وتصدر نتائج البحث في الكلمات الشرائية والمقالات المتخصصة."
                },
                {
                  icon: <FaSlidersH className="w-6 h-6 text-emerald-600" />,
                  title: "حرية مطلقة في الإدارة والتوسع بدون قيود",
                  desc: "تحكم كامل في كل صفحة وقسم ومنتج من لوحة تحكم عربية بديهية، مع قابلية توسيع الموقع مستقبلاً لأي فكرة دون إعادة بنائه."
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

      {/* =====================================================================
          4. الخدمات الثمانية المتكاملة في تطوير ووردبريس (8 CORE SERVICES)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول ووردبريس شاملة لكل نشاط تجاري
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا التخصصية في <span className="text-emerald-600">تطوير مواقع ووردبريس</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              من المواقع التعريفية للشركات والمنصات الطبية إلى المتاجر العملاقة على ووكومرس:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wpServices.map((srv, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب خدمة (${srv.title})`)}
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

      {/* =====================================================================
          5. مقارنة معمارية ووردبريس (ARCHITECTURE TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تقنيات بناء حديثة تتجاوز الطرق التقليدية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              معماريات تطوير <span className="text-emerald-400">WordPress & WooCommerce</span> لدينا
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              نختار لمشروعك الهيكل البرمجي الأنسب الذي يحقق المعادلة الصعبة بين السرعة الفائقة وسهولة الإدارة:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {wpArchitectures.map((arch, idx) => (
              <button
                key={idx}
                onClick={() => setActiveArchTab(idx)}
                className={`p-5 rounded-2xl font-black text-xs md:text-base transition-all border-2 text-right flex flex-col justify-between ${
                  activeArchTab === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">⚙️ الهيكل الهندسي</span>
                <span>{arch.tabName}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeArchTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                    {wpArchitectures[activeArchTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {wpArchitectures[activeArchTab].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {wpArchitectures[activeArchTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {wpArchitectures[activeArchTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-slate-900 p-3.5 rounded-xl border border-emerald-500/40 flex items-start gap-2.5">
                        <FaCheckCircle className="text-emerald-400 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-black text-white">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-emerald-400 font-black text-xs block mb-1">
                      المشاريع الأنسب لهذه المعمارية:
                    </span>
                    <p className="text-slate-300 font-bold text-xs md:text-sm">
                      {wpArchitectures[activeArchTab].recommendedFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaWordpress className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    اختر هذه المعمارية لموقعك
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    تواصل معنا عبر الواتساب لتحديد المتطلبات الدقيقة لمشروعك والحصول على عرض سعر فوري.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، أرغب في بناء موقع ووردبريس بمعمارية (${wpArchitectures[activeArchTab].tabName})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>اطلب عرض سعر الآن</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          6. منظومة الربط المالي والشحن لووكومرس (PAYMENT & SHIPPING TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تكامل مالي ولوجستي شامل في مصر والخليج
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              ربط بوابات الدفع والشحن في <span className="text-emerald-600">ووردبريس وووكومرس</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نسلمك موقعك أو متجرك جاهزاً لاستقبال المدفوعات وإصدار بوالص الشحن تلقائياً في دولتك:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {wpPaymentEcosystems.map((eco, idx) => (
              <button
                key={idx}
                onClick={() => setActiveEcosystemTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all ${
                  activeEcosystemTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className="text-xl block mb-1">{eco.flag}</span>
                <span>{eco.country}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {wpPaymentEcosystems[activeEcosystemTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {wpPaymentEcosystems[activeEcosystemTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {wpPaymentEcosystems[activeEcosystemTab].integrations.map((integ, iIdx) => (
                <div
                  key={iIdx}
                  className="bg-white p-4 rounded-xl border-2 border-emerald-300 flex items-start gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="font-black text-slate-900 text-xs md:text-sm">{integ}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم موقع/متجر ووردبريس مهيأ لـ (${wpPaymentEcosystems[activeEcosystemTab].country})`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>اطلب تفعيل هذه المنظومة في موقعك</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. حاسبة ومخطط مشروع ووردبريس التفاعلي (WP PROJECT PLANNER)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أداة التخطيط الذكي لمشاريع ووردبريس
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              خطط مواصفات <span className="text-emerald-600">موقع ووردبريس الخاص بك</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              حدد نوع الموقع، السوق المستهدف، ومستوى الحماية والسرعة لتحصل على ملخص فني فوري:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border-4 border-emerald-500 rounded-3xl p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  1. اختر نوع موقع أو منصة ووردبريس المطلوبة:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcWpTypes.map((wt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcWpType(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        calcWpType === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {wt.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  2. اختر السوق وبوابات الدفع والشحن:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcMarketsList.map((mk, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcTargetMarket(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs transition-all ${
                        calcTargetMarket === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {mk.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  3. اختر مستوى تهيئة السرعة والأمان والـ SEO:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcSpeedOptions.map((so, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcSpeedSecurity(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcSpeedSecurity === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs mb-1">{so.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{so.score}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  4. نظام اللغات المطلوب في الموقع:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcLangSetupOptions.map((lo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcLanguageSetup(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        calcLanguageSetup === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {lo.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ملخص مواصفات مشروع ووردبريس */}
            <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-emerald-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                ملخص خطة موقع ووردبريس
              </div>
              <h3 className="text-xl md:text-2xl font-black text-emerald-400 mb-3">
                {calcWpTypes[calcWpType].title}
              </h3>
              <p className="text-slate-300 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {calcWpTypes[calcWpType].desc}
              </p>

              <div className="space-y-3 border-t border-b border-slate-700 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">الهيكل البرمجي:</span>
                  <span className="font-black text-white">{calcWpTypes[calcWpType].arch}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">المدة المتوقعة:</span>
                  <span className="font-black text-emerald-400">{calcWpTypes[calcWpType].duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">تجهيز السوق:</span>
                  <span className="font-black text-white">{calcMarketsList[calcTargetMarket].setup}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">السرعة والأمان:</span>
                  <span className="font-black text-emerald-300">{calcSpeedOptions[calcSpeedSecurity].score}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">نظام اللغات:</span>
                  <span className="font-black text-white">{calcLangSetupOptions[calcLanguageSetup].langInfo}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  `مرحباً م. عمرو، قمت بتخطيط موقع ووردبريس:\n- النوع: ${calcWpTypes[calcWpType].title}\n- السوق: ${calcMarketsList[calcTargetMarket].label}\n- التهيئة: ${calcSpeedOptions[calcSpeedSecurity].label}\n- اللغات: ${calcLangSetupOptions[calcLanguageSetup].label}\nأرغب في معرفة عرض السعر والبدء.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>احصل على تسعيرة هذه الخطة الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. مختبر أكواد PHP المخصصة لووردبريس (CUSTOM PHP CODE LAB)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              برمجة حقيقية وليست مجرد إضافات جاهزة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              مختبر أكواد <span className="text-emerald-400">WordPress PHP</span> لتسريع وتخصيص موقعك
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              شاهد أمثلة من الدوال البرمجية النظيفة التي نكتبها داخل ملف `functions.php` أو الإضافات الخاصة بنا لنمنح موقعك سرعة وأداءً لا يضاهى:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {wpCodeExamples.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCodeSnippetTab(idx)}
                  className={`w-full p-5 rounded-2xl border-2 text-right transition-all ${
                    activeCodeSnippetTab === idx
                      ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                      : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                  }`}
                >
                  <div className="font-black text-sm md:text-base mb-1.5 flex items-center justify-between gap-2">
                    <span>{ex.snippetTitle}</span>
                    <FaCode className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <p className={`text-xs font-bold leading-relaxed ${activeCodeSnippetTab === idx ? "text-slate-900" : "text-slate-400"}`}>
                    {ex.benefit}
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
                  wp-content/themes/amr-child/functions.php
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{wpCodeExamples[activeCodeSnippetTab].code}</pre>
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-300">
                  ✓ كود PHP آمن وخفيف يغنيك عن الإضافات الثقيلة
                </span>
                <a
                  href={getWhatsappLink("مرحباً م. عمرو، أريد تصميم وتطوير موقع ووردبريس بأكواد مخصصة وسريعة")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  اطلب تطوير موقعك الآن ←
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. تشخيص أعطال ومشاكل مواقع ووردبريس وكيف نعالجها هندسياً
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول جذرية لمشاكل ووردبريس
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              هل تعاني في موقع ووردبريس الحالي من <span className="text-emerald-600">البطء أو مشاكل الأمان</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اضغط على المشكلة لتعرف كيف نقوم بإصلاحها هندسياً لتحويل موقعك إلى منصة سريعة ومستقرة:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {wpDiagnostics.map((diag, idx) => (
              <button
                key={idx}
                onClick={() => setActiveDiagnosticTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeDiagnosticTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span>{diag.problem}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeDiagnosticTab === idx ? "text-emerald-400" : "text-slate-400"}`} />
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">العَرَض الذي تلاحظه في موقعك:</span>
                <p className="text-slate-800 font-black text-base md:text-lg mb-5 bg-white p-4 rounded-xl border border-emerald-200">
                  &ldquo;{wpDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-black text-emerald-700 uppercase block mb-1">الحل الهندسي الذي نطبقه:</span>
                <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                  {wpDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl border-2 border-emerald-400 text-center">
                <FaBolt className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <div className="text-xs text-emerald-200 font-bold mb-2">النتيجة المباشرة بعد التطوير:</div>
                <div className="text-lg font-black text-white mb-6">
                  {wpDiagnostics[activeDiagnosticTab].resultMetric}
                </div>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أعاني في موقع ووردبريس من (${wpDiagnostics[activeDiagnosticTab].problem}) وأريد إصلاحها`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-emerald-50 text-slate-900 font-black py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>اطلب إصلاح موقعك الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. حلول ووردبريس حسب القطاع التجاري (INDUSTRIES SECTION)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تخصيص كامل لكل مجال
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مواقع ومنصات ووردبريس مفصلة لكل <span className="text-emerald-600">قطاع تجاري</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر مجال عملك لتستعرض المميزات والخصائص البرمجية التي نوفرها لموقعك على ووردبريس:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {wpIndustries.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-right p-4 rounded-2xl font-black text-base transition-all border-2 flex items-center justify-between ${
                    activeIndustryTab === idx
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
                {wpIndustries[activeIndustryTab].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {wpIndustries[activeIndustryTab].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                أبرز الخصائص التي ننفذها لهذا القطاع:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {wpIndustries[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في مجال (${wpIndustries[activeIndustryTab].sector}) وأريد تصميم موقع ووردبريس احترافي`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب عرض سعر لمجالك الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. جدول المقارنة الشامل (COMPARISON TABLE)
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              الفرق بين <span className="text-emerald-600">تطوير ووردبريس معنا</span> والطرق التقليدية
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              معايير هندسية واضحة تضمن لك موقعاً سريعاً، آمناً، ومملوكاً لك بالكامل:
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-base">معيار المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-emerald-400 bg-slate-800">
                      تطوير ووردبريس معنا (Clean Code & SEO)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-300">
                      تركيب قوالب ووردبريس عشوائية
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-400">
                      المنصات المغلقة بالإيجار الشهري
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {wpComparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-black text-slate-900 text-xs md:text-sm bg-[#f5f7f5]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-black text-emerald-800 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.withUs}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-600 text-xs md:text-sm">
                        {row.cheapWp}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-sm">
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

      {/* =====================================================================
          12. الباقات والعروض (3 WORDPRESS PACKAGES SECTION)
      ===================================================================== */}
      <section id="packages" className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              باقات مرنة بملكية كاملة 100%
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم وبرمجة مواقع ووردبريس</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الباقة التي تناسب مشروعك، شاملة التصميم المخصص، تهيئة السرعة والأمان، وتأسيس الـ SEO:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {wpPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب (${pkg.name})`)}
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

      {/* =====================================================================
          13. نموذج طلب موقع ووردبريس المباشر للواتساب (WP ORDER FORM)
      ===================================================================== */}
      <section
        id="wp-order-form"
        className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white text-slate-900 rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 px-4 py-1 rounded-full text-xs font-black inline-block mb-3">
                ابدأ مشروعك اليوم مع استشارة مجانية
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-3">
                اطلب بناء أو تطوير <span className="text-emerald-600">موقع ووردبريس الخاص بك</span>
              </h2>
              <p className="text-slate-600 font-bold text-sm md:text-base">
                سجل بياناتك واختر نوع الموقع، وستنتقل تفاصيل طلبك تلقائياً إلى محادثة الواتساب للرد عليك فوراً بخطة العمل وعرض السعر:
              </p>
            </div>

            <form onSubmit={handleWpFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    الاسم الكامل / اسم الشركة <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="اسمك أو اسم نشاطك"
                      className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 pr-10 pl-4 text-sm font-black text-slate-900 outline-none"
                    />
                    <FaUser className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600 w-4 h-4" />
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
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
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
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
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
                    نوع الموقع أو النشاط
                  </label>
                  <select
                    value={projectTypeSelect}
                    onChange={(e) => setProjectTypeSelect(e.target.value)}
                    className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 px-4 text-sm font-black text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="موقع شركة تعريفي / خدمي (Corporate)">موقع شركة تعريفي / خدمي (Corporate)</option>
                    <option value="متجر إلكتروني متكامل (WooCommerce)">متجر إلكتروني متكامل (WooCommerce)</option>
                    <option value="منصة طبية / عيادة / موسوعة">منصة طبية / عيادة / موسوعة</option>
                    <option value="موقع عقارات / مقاولات / سياحة">موقع عقارات / مقاولات / سياحة</option>
                    <option value="منصة تعليمية وكورسات (LMS)">منصة تعليمية وكورسات (LMS)</option>
                    <option value="مدونة متخصصة أو صحيفة رقمية">مدونة متخصصة أو صحيفة رقمية</option>
                  </select>
                </div>

                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    ما هي الخدمة المطلوبة؟
                  </label>
                  <select
                    value={serviceGoalSelect}
                    onChange={(e) => setServiceGoalSelect(e.target.value)}
                    className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 px-4 text-sm font-black text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="تصميم وبناء موقع ووردبريس جديد من الصفر">تصميم وبناء موقع ووردبريس جديد من الصفر</option>
                    <option value="تطوير وتسريع وتأمين موقع ووردبريس حالي">تطوير وتسريع وتأمين موقع ووردبريس حالي</option>
                    <option value="برمجة شورت كود أو قوالب مخصصة (Custom PHP)">برمجة شورت كود أو قوالب مخصصة (Custom PHP)</option>
                    <option value="ربط بوابات الدفع والشحن في متجر ووكومرس">ربط بوابات الدفع والشحن في متجر ووكومرس</option>
                    <option value="تطوير Headless WordPress مع Next.js">تطوير Headless WordPress مع Next.js</option>
                  </select>
                </div>
              </div>

              {formError && (
                <div className="bg-amber-50 border-2 border-amber-500 text-amber-900 px-4 py-3 rounded-xl text-xs md:text-sm font-black">
                  ⚠️ {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg py-4 px-8 rounded-2xl shadow-lg border-2 border-emerald-800 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>إرسال الطلب عبر الواتساب والبدء الآن</span>
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          14. الدليل الشامل والـ SEO Content المعمق لتصميم مواقع ووردبريس
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            الدليل الشامل لتصميم وتطوير مواقع ووردبريس (WordPress) الاحترافية في 2026
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              يدير نظام <strong className="text-slate-900">ووردبريس (WordPress)</strong> اليوم أكثر من 43% من إجمالي المواقع الإلكترونية حول العالم، بما في ذلك مواقع كبرى الشركات العالمية، الجامعات، البوابات الطبية والإعلامية، والمتاجر الإلكترونية. ولكن السر الحقيقي وراء نجاح موقع ووردبريس وتفوقه في السرعة والأمان يكمن في اختيار <strong className="text-emerald-700">شركة تصميم مواقع ووردبريس</strong> تبني الموقع بهندسة برمجية نظيفة بعيداً عن عشوائية القوالب التجارية المكررة.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. كيف نحول ووردبريس إلى منصة صاروخية تجتاز Core Web Vitals؟
            </h3>
            <p>
              المشكلة الأبرز التي يشتكي منها أصحاب المواقع التقليدية هي البطء الناتج عن تضخم الكود (Code Bloat). نحن نتغلب على ذلك جذرياً عبر استخدام بنية قوالب خفيفة للغاية، كتابة دوال وشورت كود مخصصة بلغة <strong className="text-slate-900">PHP</strong> بدلاً من تحميل إضافات ثقيلة، وتفعيل تقنيات التخزين المؤقت على مستوى الخادم (Server-Level Caching) مع شبكة <strong className="text-emerald-700">Cloudflare CDN</strong>، ليفتح موقعك في أجزاء من الثانية.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. متاجر ووكومرس (WooCommerce): الحرية والملكية الكاملة بدون عمولات
            </h3>
            <p>
              يمنحك بناء متجرك الإلكتروني على <strong className="text-slate-900">WooCommerce</strong> ميزة استراتيجية لا توفرها المنصات المغلقة؛ وهي أنك تمتلك الكود وقاعدة البيانات بالكامل، ولا تدفع أي نسبة عمولة للمنصة على مبيعاتك، مع قدرة لا محدودة على تخصيص شكل المتجر وربطه ببوابات الدفع في مصر والخليج (<strong className="text-emerald-700">Paymob، فاليو، مدى، تابي، تمارا، وكي نت</strong>).
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. القوة الضاربة لووردبريس في تصدر محركات البحث (WordPress SEO)
            </h3>
            <p>
              عندما يتم دمج ووردبريس السريع مع هيكلة المحتوى الدلالي وأكواد <strong className="text-slate-900">JSON-LD Schema</strong>، يصبح موقعك الآلة الأقوى لتصدر الصفحة الأولى في جوجل، سواء في صفحات الخدمات والمنتجات أو عبر المدونة التسويقية التي تستقطب آلاف الزوار المجانيين شهرياً.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          15. الأسئلة الشائعة التفاعلية (12 FAQs ACCORDION)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-3">
              إجابات شاملة لكل استفساراتك حول ووردبريس
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم مواقع ووردبريس</span>
            </h2>
          </div>

          <div className="space-y-4">
            {wpFaqs.map((faq, idx) => (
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

      {/* =====================================================================
          16. بانر الختام والـ Call To Action النهائي
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 bg-gradient-to-br from-emerald-700 to-emerald-900 border-4 border-emerald-400 rounded-3xl p-8 md:p-14 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            هل أنت مستعد لبناء موقع ووردبريس سريع وآمن يتصدر جوجل؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على استشارة مجانية شاملة وعرض سعر مخصص لتصميم وبرمجة موقعك أو متجرك على ووردبريس بأعلى المعايير الهندسية.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم وتطوير موقع ووردبريس احترافي")}
              target="_blank"
              rel="noopener noreferrer"
              title="تواصل عبر واتساب الآن"
              className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-slate-900 font-black text-lg md:text-xl px-10 py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105"
            >
              <FaWhatsapp className="w-7 h-7 text-emerald-600" />
              <span>تواصل عبر واتساب: {displayPhone}</span>
            </a>

            <Link
              href="/contact"
              title="صفحة اتصل بنا"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-black text-lg px-8 py-5 rounded-2xl border-2 border-emerald-300 transition-colors"
            >
              أرسل تفاصيل مشروعك
            </Link>
          </div>
        </div>
      </section>

      {/* الفوتر */}
      <Footer />
    </div>
  );
}