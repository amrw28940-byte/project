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
  FaAnchor,
  FaPlaneDeparture,
  FaShip
} from "react-icons/fa";

export default function JeddahDesignClient() {
  const [activeZone, setActiveZone] = useState<number>(0);
  const [activeTech, setActiveTech] = useState<string>("nextjs");
  const [activeSector, setActiveSector] = useState<number>(0);
  const [activeGoal, setActiveGoal] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappNumber = "201020347946";
  const displayPhone = "01020347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const jeddahStats = [
    {
      number: "+115",
      label: "مشروع ناجح في عروس البحر الأحمر",
      desc: "شركات تجارية، منصات سياحية، عيادات، ومتاجر إلكترونية في جدة",
      icon: <FaAward className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "99.9%",
      label: "سرعة وأداء قياسي (Core Web Vitals)",
      desc: "فتح لحظي للموقع على الجوال وشبكات الـ 5G في كافة أحياء جدة",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "100%",
      label: "تكامل مالي ولوجستي سعودي",
      desc: "ربط رسمي مع مدى، تابي، تمارا، Apple Pay، وسمسا وأرامكس",
      icon: <FaShieldAlt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "3.8X",
      label: "مضاعفة المبيعات والحجوزات (CRO)",
      desc: "تصميم تجربة مستخدم تفاعلية تحول زوار جدة إلى عملاء دائمين",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    }
  ];

  const jeddahZones = [
    {
      zoneName: "محور طريق الملك والشاطئ وأبحر (الواجهة البحرية)",
      badge: "الفخامة، السياحة، والمقرات الحديثة",
      title: "تصميم مواقع للشركات والمنتجعات والعيادات في الشاطئ، أبحر، وطريق الملك عبدالعزيز",
      description:
        "يمثل طريق الملك عبدالعزيز، حي الشاطئ، الكورنيش، وأبحر الشمالية والجنوبية القلب العصري الفاخر لمدينة جدة. تتمركز هنا أرقى الأبراج الإدارية، الفنادق والمنتجعات الساحلية، مراكز التجميل والأسنان النخبوية، والمطاعم العالمية. نبتكر للشركات في هذا المحور مواقع إلكترونية ذات طابع بصري مبهر يعكس الرقي والفخامة ويخاطب الشريحة ذات القوة الشرائية المرتفعة.",
      districts: [
        "طريق الملك عبدالعزيز",
        "حي الشاطئ",
        "أبحر الشمالية",
        "أبحر الجنوبية",
        "حي المرجان",
        "حي البساتين",
        "حي المحمدية",
        "حي النعيم"
      ],
      focusSectors: "المنتجعات والسياحة البحرية، الأبراج والشركات العقارية، عيادات التجميل والجلدية، والكافيهات والمطاعم الفاخرة."
    },
    {
      zoneName: "وسط جدة التجاري (التحلية، الروضة، الخالدية، الزهراء)",
      badge: "عصب التجارة والبراندات والعيادات",
      title: "تطوير مواقع ومتاجر إلكترونية في التحلية، الروضة، الخالدية، والسلامة والزهراء",
      description:
        "تعد أحياء الروضة، الخالدية، الزهراء، السلامة، وشارع التحلية (الأمير محمد بن عبدالعزيز) المركز الأكثر حيوية للتسوق، الأزياء، العطور، المجمعات الطبية، ومكاتب الاستشارات في جدة. نصمم للبراندات والشركات في هذه الأحياء متاجر إلكترونية ومواقع خدمية عالية التحويل مربوطة بأحدث أنظمة الدفع والتقسيط والتوصيل الفوري.",
      districts: [
        "شارع التحلية",
        "حي الروضة",
        "حي الخالدية",
        "حي الزهراء",
        "حي السلامة",
        "حي الحمراء",
        "حي الأندلس",
        "حي الفيصلية"
      ],
      focusSectors: "متاجر الأزياء والعطور والمجوهرات، المراكز الطبية التخصصية، شركات التصميم الداخلي، والمكاتب الاستشارية."
    },
    {
      zoneName: "محور الميناء، البلد، والمنطقة اللوجستية والتجارية",
      badge: "بوابة الاستيراد والتصدير وتجارة الجملة",
      title: "تصميم مواقع شركات الشحن، الاستيراد، والتجارة في البلد، الميناء، والبغدادية",
      description:
        "بفضل ميناء جدة الإسلامي وتاريخ جدة العريق كعاصمة للتجارة في البحر الأحمر، تضم منطقة البلد، طريق المدينة، البغدادية، والهنداوية أكبر شركات الاستيراد والتصدير، التخليص الجمركي، وتجارة الجملة (B2B). نطور لهذه الشركات منصات رقمية احترافية متعددة اللغات لاستعراض الكتالوجات التجارية، تتبع الشحنات، واستقبال طلبات التوريد من كافة أنحاء المملكة والعالم.",
      districts: [
        "ميناء جدة الإسلامي",
        "جدة التاريخية (البلد)",
        "طريق المدينة المنورة",
        "حي البغدادية",
        "حي الشرفية",
        "حي بني مالك",
        "حي الفيحاء",
        "حي النسيم"
      ],
      focusSectors: "شركات الشحن والتخليص الجمركي، المستوردون وتجار الجملة، شركات الحج والعمرة، والوكالات التجارية."
    },
    {
      zoneName: "جنوب وشرق جدة والمدن الصناعية (الخمرة وعسفان)",
      badge: "القلاع الصناعية والمستودعات والإمداد",
      title: "تصميم مواقع المصانع وشركات المقاولات والإمداد في المدينة الصناعية والخمرة",
      description:
        "تحتضن المدينة الصناعية بجدة، منطقة الخمرة، طريق الحرمين، وعسفان مئات المصانع الكبرى، المستودعات اللوجستية، وشركات المقاولات والتوريدات الهندسية. نقدم للقطاع الصناعي في جدة مواقع إلكترونية قوية البنية تستعرض خطوط الإنتاج، شهادات الجودة (ISO)، المواصفات الفنية للمنتجات، ونماذج طلب عروض الأسعار للمشاريع الكبرى.",
      districts: [
        "المدينة الصناعية بجدة",
        "منطقة الخمرة اللوجستية",
        "طريق الحرمين",
        "حي السليمانية",
        "حي السامر",
        "حي المنار",
        "منطقة عسفان",
        "حي السنابل"
      ],
      focusSectors: "المصانع الوطنية، شركات المقاولات والإنشاءات، المستودعات وسلاسل الإمداد، وموردي مواد البناء."
    }
  ];

  const jeddahServices = [
    {
      icon: <FaCode className="w-9 h-9" />,
      title: "برمجة مواقع خاصة بتقنية Next.js في جدة",
      badge: "الأقوى للسرعة والـ SEO",
      description:
        "نستخدم أحدث تقنيات البرمجة العالمية (Next.js & React) لبناء مواقع إلكترونية خارقة السرعة للشركات والمنصات الطموحة في جدة. مواقع تفتح في أقل من ثانية وتمنحك تفوقاً كاسحاً في أرشفة محركات البحث وحماية مطلقة ضد الاختراق.",
      features: [
        "سرعة أداء 99% على اختبارات Google PageSpeed Insights",
        "بنية Server-Side Rendering (SSR) لتصدر نتائج بحث جوجل جدة",
        "حماية سيبرانية مشددة واستقرار تام تحت ضغط الزيارات العالي",
        "تصميم واجهات مخصصة 100% قابلة للتوسع والربط مع التطبيقات"
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "تصميم المتاجر الإلكترونية في جدة (E-Commerce)",
      badge: "مبيعات أونلاين متضاعفة",
      description:
        "جدة هي عاصمة الموضة والتجارة والتسوق؛ لذا نبني للبراندات والتجار في جدة متاجر إلكترونية فاخرة (Shopify, WooCommerce, Headless) مصممة بعناية لتسهيل رحلة الشراء ومضاعفة قيمة سلة المشتريات.",
      features: [
        "ربط مباشر مع مدى، Apple Pay، STC Pay، والبطاقات الائتمانية",
        "تفعيل فوري لخدمات التقسيط (تابي Tabby وتمارا Tamara)",
        "ربط شركات الشحن والتوصيل في جدة (سمسا، أرامكس، سبل، برق)",
        "توافق تام مع نظام الفوترة الإلكترونية وضريبة القيمة المضافة"
      ]
    },
    {
      icon: <FaAnchor className="w-9 h-9" />,
      title: "تصميم مواقع السياحة، الفنادق، والأنشطة البحرية بجدة",
      badge: "مخصص لقطاع الضيافة والسياحة",
      description:
        "بصفتها الوجهة السياحيّة والساحلية الأولى على البحر الأحمر، نصمم للفنادق، الشاليهات، شركات تأجير اليخوت، ومنظمي الرحلات البحرية والفعاليات في جدة منصات حجز تفاعلية تدعم الدفع الفوري.",
      features: [
        "نظام حجز إلكتروني مباشر للغرف، الشاليهات، أو الرحلات البحرية",
        "معارض صور وفيديوهات بانورامية عالية الدقة تبرز جمال الوجهة",
        "دعم تعدد اللغات والعملات لاستقطاب السياح من داخل وخارج المملكة",
        "إرسال تأكيدات الحجز والفواتير تلقائياً عبر الواتساب والبريد"
      ]
    },
    {
      icon: <FaShip className="w-9 h-9" />,
      title: "تصميم مواقع شركات الاستيراد والشحن واللوجستيات",
      badge: "حلول B2B لميناء جدة",
      description:
        "نصمم واجهات رقمية احترافية لشركات الشحن الدولي، التخليص الجمركي، الاستيراد والتصدير، وتجار الجملة في جدة. مواقع تعكس القوة المؤسسية وتسهل التواصل مع المصانع والموردين العالميين.",
      features: [
        "واجهات احترافية باللغتين العربية والإنجليزية (ومزيد من اللغات)",
        "نماذج ذكية لطلب عروض أسعار الشحن والتخليص الجمركي",
        "كتالوجات رقمية منظمة لعرض منتجات الجملة والتوريدات",
        "إمكانية ربط أنظمة تتبع الشحنات والطلبات للعملاء"
      ]
    },
    {
      icon: <FaPlaneDeparture className="w-9 h-9" />,
      title: "تصميم مواقع شركات الحج والعمرة والنقل السياحي",
      badge: "بوابة الحرمين الشريفين",
      description:
        "كون جدة البوابة الرئيسية لضيوف الرحمن، نبرمج مواقع ومنصات متطورة لشركات خدمات المعتمرين، النقل السياحي، وحجوزات الفنادق في جدة ومكة والمدينة بأعلى درجات الموثوقية والسرعة.",
      features: [
        "استعراض باقات وبرامج العمرة والزيارة بتفاصيل واضحة",
        "نماذج حجز سريعة للأفراد والمجموعات والوكالات الخارجية",
        "ربط مباشر ببوابات الدفع العالمية والمحلية المعتمدة",
        "تصميم متجاوب وسهل الاستخدام بلغات متعددة (عربي، إنجليزي، أردو، فرنسي)"
      ]
    },
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: "تصميم مواقع الشركات والمقاولات والتطوير العقاري",
      badge: "هوية مؤسسية راقية",
      description:
        "نبتكر مواقع إلكترونية رسمية فخمة لشركات التطوير العقاري، المكاتب الهندسية، شركات المقاولات، ومكاتب المحاماة في جدة، تبرز سابقة الأعمال والمشاريع الساحلية والسكنية بأسلوب مقنع.",
      features: [
        "تصميم UI/UX مخصص يعكس قوة ومكانة الشركة في سوق جدة",
        "عرض تفاعلي للمشاريع العقارية والمخططات ونسب الإنجاز",
        "إمكانية تحميل البروفايل التعريفي للشركة (Company Profile PDF)",
        "لوحة تحكم مرنة لإضافة المشاريع والأخبار والفرص الاستثمارية"
      ]
    },
    {
      icon: <FaRocket className="w-9 h-9" />,
      title: "تصميم صفحات الهبوط الإعلانية (Landing Pages)",
      badge: "تحويل فوري للحملات الممولة",
      description:
        "نضاعف عائد حملاتك الإعلانية على سناب شات، إنستجرام، تيك توك، وجوجل في جدة عبر صفحات هبوط بيعية فائقة السرعة والإقناع، مصممة خصيصاً لتحويل الزوار إلى عملاء ومشترين فوراً.",
      features: [
        "كتابة محتوى تسويقي بيعي (Copywriting) يناسب جمهور جدة",
        "ربط احترافي لـ Snap Pixel و TikTok Pixel و Meta Conversion API",
        "سرعة فتح فورية على الجوال لمنع ارتداد الزوار من الإعلان",
        "أزرار تواصل واتساب ونماذج طلب خدمة مختصرة في خطوة واحدة"
      ]
    },
    {
      icon: <FaSearchDollar className="w-9 h-9" />,
      title: "تحسين محركات البحث والسيو المحلي في جدة (Local SEO)",
      badge: "زيارات مجانية مستدامة",
      description:
        "نؤسس موقعك برمجياً وتسويقياً ليتصدر النتائج الأولى في جوجل وخرائط جوجل (Google Maps) عندما يبحث العملاء في جدة عن خدماتك أو منتجاتك، مما يضمن لك تدفقاً مستمراً للعملاء.",
      features: [
        "دراسة شاملة للكلمات المفتاحية الشرائية والمنافسين في جدة",
        "بناء أكواد JSON-LD Schema للأنشطة التجارية المحلية بجدة",
        "تحسين العناوين، الميتا ديسكربشن، وسرعة أرشفة الصفحات",
        "ربط وتهيئة Google Search Console و Google Analytics 4"
      ]
    }
  ];

  const projectGoals = [
    {
      goalTitle: "أريد بناء موقع شركة فخم يعكس هويتنا ويجلب عقود عمل في جدة",
      recommendedSolution: "موقع مؤسسي مخصص (Next.js أو WordPress مطور) مع تأسيس Local SEO",
      whyThisWorks:
        "الشركات في جدة تتعامل مع عملاء يبحثون عن الموثوقية والسرعة. هذا الحل يمنحك واجهة فخمة تبرز سابقة أعمالك، مع تهيئة كاملة لتصدر بحث جوجل في جدة وتحويل الزوار إلى طلبات عروض أسعار عبر الواتساب.",
      keyDeliverables: [
        "تصميم UI/UX احترافي يعكس الهوية البصرية للشركة",
        "صفحات مخصصة للخدمات، المشاريع، الشهادات، والبروفايل",
        "سرعة تحميل 99% وتوافق تام مع جميع شاشات الجوال",
        "تهيئة الكلمات المفتاحية المستهدفة لنشاطك في مدينة جدة"
      ]
    },
    {
      goalTitle: "أريد إطلاق متجر إلكتروني لبيع المنتجات في جدة وكافة أنحاء المملكة",
      recommendedSolution: "متجر إلكتروني متكامل الأركان مربوط ببوابات الدفع والتقسيط والشحن",
      whyThisWorks:
        "المتسوق في جدة يفضل الدفع السريع عبر Apple Pay ومدى أو التقسيط عبر تابي وتمارا مع توصيل سريع. نبني لك متجراً يختصر خطوات الشراء ويرتبط آلياً بشركات الشحن لإصدار البوالص.",
      keyDeliverables: [
        "واجهة متجر عصرية سريعة التصفح ترفع معدل التحويل (CRO)",
        "ربط مدى، Apple Pay، فيزا، وتفعيل تابي وتمارا للتقسيط",
        "ربط سمسا، أرامكس، سبل، وشركات التوصيل السريع داخل جدة",
        "ربط البيكسلات الإعلانية (سناب، تيك توك، جوجل) لتتبع المبيعات"
      ]
    },
    {
      goalTitle: "لدي عيادة طبية / مركز تجميل / مطعم / نشاط سياحي في جدة وأريد حجوزات يومية",
      recommendedSolution: "منصة تفاعلية سريعة مع نظام حجز مواعيد وعروض ترويجية وصفحات هبوط",
      whyThisWorks:
        "القطاع الخدمي والطبي والسياحي في جدة يعتمد على القرار السريع. نوفر لك موقعاً يستعرض خدماتك وعروضك بشكل مغرٍ مع إمكانية الحجز المباشر في ثوانٍ والتأكيد الفوري عبر الواتساب.",
      keyDeliverables: [
        "استعراض العروض والباقات والأطباء أو المنيو بطريقة تفاعلية",
        "نموذج حجز مواعيد ذكي وسريع مرتبط بالواتساب مباشرة",
        "صفحات هبوط مخصصة للحملات الإعلانية الموسمية في جدة",
        "تحسين الظهور المحلي لاسم منشأتك في محرك بحث جوجل"
      ]
    },
    {
      goalTitle: "أريد منصة برمجية خاصة خارقة السرعة تتفوق على كافة المنافسين في جدة",
      recommendedSolution: "هندسة برمجية كاملة باستخدام Next.js 15 & React & Tailwind CSS",
      whyThisWorks:
        "إذا كنت تستهدف الصدارة المطلقة في جوجل وتريد موقعاً يعمل كأنه تطبيق جوال فوري الاستجابة ولا يمكن اختراقه أبداً، فإن البرمجة الخاصة بـ Next.js هي المعيار الذهبي الأحدث عالمياً.",
      keyDeliverables: [
        "كود برمجي نقي ومخصص 100% بدون أي قوالب أو إضافات ثقيلة",
        "أداء قياسي 99.9% في اختبارات Google Core Web Vitals",
        "بنية سيو تقنية متقدمة جداً (SSR & Dynamic Metadata)",
        "قابلية توسع غير محدودة لإضافة أي خصائص ذكية مستقبلاً"
      ]
    }
  ];

  const techStackDetails: Record<
    string,
    {
      title: string;
      subtitle: string;
      description: string;
      advantages: string[];
      idealFor: string;
      performanceScore: string;
    }
  > = {
    nextjs: {
      title: "برمجة خاصة بتقنية Next.js & React",
      subtitle: "التقنية الأقوى عالمياً للشركات والمنصات الطموحة في جدة الباحثة عن السرعة والـ SEO",
      description:
        "تعتمد كبرى المنصات الرقمية الحديثة على Next.js لأنها تقدم سرعة استثنائية وأماناً مطلقاً. بفضل تقنية Server-Side Rendering (SSR)، يتم تحميل صفحات موقعك فوراً أمام الزائر في جدة، وتقرأها عناكب جوجل بكفاءة كاملة مما يمنحك صدارة مستحقة في نتائج البحث.",
      advantages: [
        "سرعة تحميل 99/100 على اختبارات Google PageSpeed",
        "حماية برمجية قصوى ضد أي ثغرات أو هجمات إلكترونية",
        "أفضلية كاسحة في أرشفة وتصدر نتائج بحث جوجل في جدة",
        "تصميم واجهات حصرية وتفاعلية بدون أي قيود"
      ],
      idealFor: "الشركات الكبرى في جدة، المنصات السياحية والعقارية، والمواقع التي تستهدف صدارة جوجل.",
      performanceScore: "99.9%"
    },
    wordpress: {
      title: "نظام WordPress المطور هندسياً",
      subtitle: "مرونة فائقة ولوحة تحكم عربية سهلة لإدارة المحتوى والخدمات",
      description:
        "لا نستخدم في ووردبريس القوالب الجاهزة المثقلة بالأكواد؛ بل نبرمج ونخصص واجهات نظيفة وسريعة جداً مدعومة بشبكات الكاش والـ CDN. تحصل على موقع أنيق وسريع مع لوحة تحكم عربية تمكن فريقك في جدة من تعديل وإضافة الصفحات والمقالات بسهولة.",
      advantages: [
        "لوحة تحكم عربية سهلة وبديهية لإدارة الموقع بالكامل",
        "مثالي للمواقع التعريفية والمدونات الغنية بالمحتوى التسويقي",
        "تكلفة تطوير مدروسة ووقت إنجاز سريع بجودة عالية",
        "ضبط كامل لإعدادات الحماية والسرعة والسيو الداخلي"
      ],
      idealFor: "مواقع الشركات التعريفية، العيادات، مكاتب المحاماة، وشركات الاستيراد في جدة.",
      performanceScore: "95%"
    },
    ecommerce: {
      title: "منصات التجارة الإلكترونية (Shopify / WooCommerce)",
      subtitle: "حلول بيع أونلاين متكاملة للبراندات والمتاجر في جدة والمملكة",
      description:
        "نبني متجرك الإلكتروني على المنصة الأنسب لنموذج عملك، مع تخصيص كامل لتصميم الواجهة (UI/UX) ليعكس فخامة علامتك التجارية في جدة، وإتمام كافة عمليات الربط التقني مع بوابات الدفع السعودية وشركات الشحن والتوصيل.",
      advantages: [
        "إدارة شاملة وسهلة للمنتجات، المخزون، الطلبات، والعملاء",
        "ربط جاهز مع مدى، Apple Pay، STC Pay، وتابي وتمارا",
        "ربط أوتوماتيكي مع شركات الشحن (سمسا، أرامكس، سبل، برق)",
        "تهيئة سيو متقدمة للمنتجات والأقسام لزيادة المبيعات المجانية"
      ],
      idealFor: "متاجر الأزياء والعبايات والعطور، القهوة المختصة، ومتاجر التجزئة والجملة في جدة.",
      performanceScore: "97%"
    }
  };

  const jeddahSectors = [
    {
      name: "السياحة، الفنادق، واليخوت",
      title: "تصميم مواقع الفنادق، المنتجعات الساحلية، والأنشطة البحرية في جدة",
      desc: "تتميز جدة بكورنيشها الساحر وشواطئ أبحر ومواسمها السياحية على مدار العام. نصمم للمنشآت السياحية والترفيهية وشركات تأجير اليخوت والقوارب في جدة مواقع بصرية ساحرة مزودة بأنظمة حجز ودفع إلكتروني مباشر.",
      deliverables: [
        "نظام حجز فوري بالتاريخ والوقت مع الدفع عبر مدى و Apple Pay",
        "استعراض بانورامي للغرف، الشاليهات، أو اليخوت بالصور والفيديو",
        "دعم تعدد اللغات لاستقطاب السياح والزوار من كافة أنحاء العالم",
        "ربط مباشر بالواتساب لخدمة العملاء والرد السريع على الاستفسارات"
      ]
    },
    {
      name: "الاستيراد والشحن واللوجستيات",
      title: "تصميم مواقع شركات الاستيراد والتصدير والتخليص الجمركي بميناء جدة",
      desc: "بصفتها البوابة البحرية الأولى للمملكة عبر ميناء جدة الإسلامي، نقدم لشركات الشحن، التخليص الجمركي، والمستوردين في جدة مواقع مؤسسية قوية تعزز ثقة الشركاء المحليين والدوليين وتستقبل طلبات التوريد.",
      deliverables: [
        "تصميم رسمي ثنائي اللغة (عربي / إنجليزي) بمعايير الشركات العالمية",
        "نماذج مفصلة لطلب تسعير الشحن البحري والجوي والتخليص الجمركي",
        "كتالوجات رقمية منظمة لعرض البضائع والمنتجات المستوردة للتجار",
        "تأمين عالي للموقع وسرعة تصفح ممتازة من داخل وخارج المملكة"
      ]
    },
    {
      name: "العيادات ومراكز التجميل",
      title: "تصميم مواقع العيادات الطبية، مراكز التجميل، والأسنان في جدة",
      desc: "تضم أحياء الروضة، التحلية، الشاطئ، والزهراء في جدة نخبة من أرقى عيادات التجميل والجلدية والأسنان. نصمم لهذه المراكز مواقع أنيقة تبرز مهارة الأطباء، تقنيات العلاج، والعروض الترويجية مع حجز فوري للمواعيد.",
      deliverables: [
        "صفحات تعريفية مستقلة لكل طبيب وعيادة مع جدول المواعيد",
        "معرض احترافي لحالات (قبل وبعد) وآراء وتجارب المراجعين",
        "نظام حجز مواعيد واستغلال العروض الترويجية مرتبط بالواتساب",
        "مدونة طبية وتجميلية مهيأة لتصدر بحث جوجل في مدينة جدة"
      ]
    },
    {
      name: "المتاجر والبراندات السعودية",
      title: "تصميم متاجر العطور، الأزياء، العبايات، والمنتجات الفاخرة بجدة",
      desc: "نحول شغف رواد الأعمال وأصحاب البراندات في جدة إلى متاجر إلكترونية تنافس أكبر المنصات في الخليج؛ بتصميم يبرز جمال المنتج، وسلة شراء سريعة تدعم التقسيط والتوصيل لكل مدن المملكة.",
      deliverables: [
        "واجهة متجر مخصصة تعكس فخامة البراند وتزيد من معدل الشراء",
        "تفعيل الدفع عبر مدى، Apple Pay، وتقسيط المشتريات عبر تابي وتمارا",
        "إدارة سهلة للمخزون، المقاسات، الخيارات، وكوبونات الخصم",
        "ربط شركات التوصيل السريع داخل جدة والشحن لكافة مناطق السعودية"
      ]
    },
    {
      name: "العقارات والمقاولات والديكور",
      title: "تصميم مواقع التطوير العقاري، المقاولات، والتصميم الداخلي في جدة",
      desc: "واكب النهضة العمرانية الكبرى والمشاريع الساحلية والسكنية في جدة بموقع إلكتروني يستعرض مشاريعك العقارية، التمليك، وأعمال التشطيب والديكور الداخلي بأسلوب هندسي راقٍ.",
      deliverables: [
        "معرض مشاريع تفاعلي يصنف المشاريع (الكتالوج السكني، التجاري، الساحلي)",
        "عرض المخططات الهندسية، المساحات، الضمانات، ومراحل التنفيذ",
        "نماذج تسجيل اهتمام وحجز معاينة عقارية أو طلب تسعير ديكور",
        "خرائط تفاعلية لمواقع المشاريع في أحياء جدة المختلفة"
      ]
    },
    {
      name: "شركات الحج والعمرة",
      title: "تصميم مواقع ومنصات شركات الحج والعمرة وخدمات المعتمرين بجدة",
      desc: "نطور منصات رقمية موثوقة لشركات العمرة والسياحة الدينية في جدة ومكة، تتيح استعراض الباقات، الفنادق القريبة من الحرم، خدمات النقل، وإتمام الحجوزات بمرونة عالية.",
      deliverables: [
        "عرض منظم لبرامج وباقات العمرة الاقتصادية والفاخرة (VIP)",
        "نظام طلب حجز فردي أو جماعي مع دعم الدفع الإلكتروني المتعدد",
        "دعم لغات متعددة لمخاطبة المعتمرين والوكلاء من مختلف الدول",
        "بنية سحابية قوية تتحمل ضغط الزيارات العالي في المواسم"
      ]
    }
  ];

  const comparisonData = [
    {
      feature: "تقنية البرمجة وجودة الكود",
      us: "برمجة حديثة (Next.js / React) أو ووردبريس مخصص الكود فائق النظافة",
      others: "قوالب جاهزة قديمة ومثقلة بالإضافات التي تبطئ الموقع"
    },
    {
      feature: "سرعة التحميل على الجوال في جدة",
      us: "سرعة استثنائية (95% - 100%) يفتح الموقع في أقل من ثانية واحدة",
      others: "بطء شديد في التحميل يؤدي لخروج 70% من الزوار قبل فتح الصفحة"
    },
    {
      feature: "السيو المحلي وتصدر جوجل جدة",
      us: "تأسيس كامل للـ SEO التقني والمحلي مع Schema خاصة بمدينة جدة",
      others: "غياب تام لأساسيات السيو مما يجعل الموقع غير مرئي في جوجل"
    },
    {
      feature: "التركيز على المبيعات والحجوزات (CRO)",
      us: "تصميم يدرس سلوك العميل في جدة ويوجهه للشراء أو التواصل عبر واتساب",
      others: "تصميم تقليدي يركز على الشكل فقط دون أي استراتيجية بيعية"
    },
    {
      feature: "ربط الدفع والشحن في السعودية",
      us: "ربط متكامل ومختبر مع مدى، تابي، تمارا، أبل باي، وسمسا وأرامكس",
      others: "مشاكل تقنية متكررة في صفحة الدفع تضيع عليك عمليات بيع مؤكدة"
    },
    {
      feature: "الملكية الكاملة والدعم الفني",
      us: "ملكية 100% للعميل مع تدريب شامل ودعم فني مباشر وسريع عبر واتساب",
      others: "احتكار بيانات الاستضافة والدومين وبطء شديد في الاستجابة للدعم"
    }
  ];

  const processSteps = [
    {
      num: "01",
      title: "دراسة نشاطك وتحليل المنافسين في جدة",
      desc: "نعقد جلسة استشارية لفهم طبيعة عملك في جدة، جمهورك المستهدف، وتحليل نقاط القوة والضعف لدى منافسيك المباشرين في السوق المحلي."
    },
    {
      num: "02",
      title: "هيكلة الموقع وتصميم تجربة المستخدم UI/UX",
      desc: "نرسم خريطة الصفحات ونصمم واجهة بصرية عصرية تعكس هوية علامتك التجارية في جدة، مع ضمان سهولة وصول الزائر لطلب الخدمة أو المنتج."
    },
    {
      num: "03",
      title: "التطوير البرمجي المتقدم والتوافق مع الجوال",
      desc: "نحول التصميم إلى كود برمجي فائق السرعة والأمان (Next.js أو WordPress مطور) متجاوب بنسبة 100% مع كافة شاشات الهواتف الذكية والتابلت."
    },
    {
      num: "04",
      title: "صياغة المحتوى وتأسيس الـ SEO المحلي لجدة",
      desc: "نضبط المحتوى التسويقي، ترويسات العناوين، الميتا ديسكربشن، الصور المضغوطة WebP، وأكواد الـ Schema لضمان تصدر موقعك في بحث جوجل جدة."
    },
    {
      num: "05",
      title: "ربط بوابات الدفع، الشحن، وأدوات التحليل",
      desc: "نفعل مدى، تابي، تمارا، Apple Pay، وشركات الشحن، ونربط الموقع بالواتساب وأدوات التتبع الإعلاني (GA4, Snap/TikTok Pixels)."
    },
    {
      num: "06",
      title: "الفحص الشامل، الإطلاق الرسمي، والتدريب",
      desc: "نختبر سرعة وأمان الموقع بدقة، ثم نطلقه على الدومين الخاص بك مع تسليمك كافة الصلاحيات وتدريبك الكامل وتوفير دعم فني مستمر."
    }
  ];

  const jeddahPackages = [
    {
      name: "باقة شركات وأعمال جدة (Corporate)",
      badge: "مثالية للشركات، المكاتب، والعيادات",
      featured: false,
      desc: "موقع تعريفي مؤسسي متكامل يبرز قوة شركتك وخدماتك في جدة ويحول الزوار إلى عملاء وعقود عمل مستمرة.",
      features: [
        "تصميم UI/UX مخصص وعصري متجاوب 100% مع الجوال",
        "حتى 8 صفحات احترافية (الرئيسية، من نحن، خدماتنا، مشاريعنا، المدونة، اتصل بنا)",
        "تأسيس سيو محلي (Local SEO) لاستهداف الباحثين في مدينة جدة",
        "ربط مباشر بالواتساب ونماذج طلب عروض أسعار وحجز مواعيد",
        "إدراج خريطة الموقع الجغرافي في جدة وربط حسابات التواصل",
        "شهادة أمان SSL مجانية وحماية قوية ضد الاختراقات",
        "سرعة تحميل عالية جداً وتجربة تصفح مريحة للعميل",
        "تدريب كامل على لوحة التحكم + دعم فني مجاني"
      ],
      cta: "اطلب باقة الشركات في جدة"
    },
    {
      name: "باقة المتاجر والمنصات الحجزية بجدة (E-Commerce Pro)",
      badge: "الأكثر طلباً في عروس البحر الأحمر",
      featured: true,
      desc: "متجر إلكتروني أو منصة حجز متكاملة الأركان مهيأة للبيع الفوري في جدة وكافة مناطق المملكة بأعلى معدل تحويل.",
      features: [
        "تصميم واجهة متجر فاخرة تضاعف المبيعات وتقلل السلات المتروكة",
        "إضافة الأقسام والمنتجات أو الباقات مع فلترة وبحث ذكي",
        "ربط بوابات الدفع السعودية (مدى، Apple Pay، STC Pay، فيزا، ماستركارد)",
        "تفعيل خدمات التقسيط الذكية (تابي Tabby وتمارا Tamara)",
        "ربط شركات الشحن والتوصيل في جدة (سمسا، أرامكس، سبل، برق)",
        "تهيئة سيو متقدمة لصفحات المنتجات والأقسام لتصدر جوجل",
        "ربط بيكسل سناب شات، تيك توك، ميتا، و Google Analytics 4",
        "فواتير إلكترونية ضريبية + دعم فني واستشارات تقنية متواصلة"
      ],
      cta: "ابدأ متجرك في جدة الآن"
    },
    {
      name: "باقة البرمجة الخاصة والـ SEO (Next.js Jeddah Elite)",
      badge: "للصدارة المطلقة والأداء الخارق",
      featured: false,
      desc: "الحل الهندسي الأقوى للشركات والمنصات الكبرى في جدة التي تريد موقعاً خارق السرعة بـ Next.js مع خطة تصدر جوجل.",
      features: [
        "برمجة خاصة بالكامل باستخدام Next.js 15 & Tailwind CSS",
        "أداء قياسي (99/100) على مؤشرات Google Core Web Vitals",
        "بنية سيو تقنية متقدمة جداً (SSR, Dynamic Schema, XML Sitemaps)",
        "حماية سيبرانية قصوى واستقرار تام تحت ضغط الحملات الإعلانية",
        "تصميم واجهات حصرية تفاعلية تتفوق على كافة المنافسين في جدة",
        "دعم ثنائي اللغة (عربي / إنجليزي) ببنية برمجية عالمية",
        "كتابة محتوى تسويقي متوافق مع السيو للصفحات الأساسية",
        "أولوية قصوى في الدعم الفني والتطوير المستقبلي للمنصة"
      ],
      cta: "احجز استشارة البرمجة الخاصة"
    }
  ];

  const jeddahFaqs = FAQS;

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
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[480px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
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
                <FaMapMarkerAlt className="text-emerald-600 w-4 h-4" />
                <span>عروس البحر الأحمر وبوابة التجارة والسياحة - جدة</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.25] mb-6">
                أفضل <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">شركة تصميم مواقع الكترونية في جدة</span> تضاعف مبيعاتك
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                نحول نشاطك التجاري والسياحي في <strong className="text-slate-900">جدة (طريق الملك، التحلية، الروضة، الشاطئ، أبحر، السلامة، والميناء)</strong> إلى منصة رقمية فائقة السرعة والأمان. نصمم ونبرمج مواقع شركات، منصات سياحية وفندقية، ومتاجر إلكترونية بأحدث تقنيات <strong className="text-emerald-700">Next.js و WordPress</strong>، مربوطة مع <strong className="text-slate-900">مدى، تابي، تمارا</strong> ومهيأة بالكامل لتصدر نتائج بحث جوجل <strong className="text-emerald-700">SEO</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "سرعة تحميل 99% على الجوال وشبكات الـ 5G في جدة",
                  "ربط متكامل مع مدى، Apple Pay، تابي، تمارا، وسمسا",
                  "تأسيس سيو محلي (Local SEO) لتصدر بحث جوجل جدة",
                  "تصميم UI/UX فاخر يناسب شركات، متاجر، وسياحة جدة"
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
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن تصميم موقع إلكتروني في جدة")}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title="تواصل عبر واتساب لتصميم موقعك في جدة"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>تحدث معنا الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم المواقع في جدة"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف باقات جدة</span>
                  <FaArrowLeft className="w-4 h-4 text-emerald-400" />
                </a>
              </div>
            </motion.div>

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
                    websitedesigncompanyjeddah.mp4
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-slate-950">
                  <video
                    src="/websitedesigncompanyjeddah.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    title="شركة تصميم مواقع الكترونية في جدة"
                  />
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      حلول رقمية متكاملة لشركات ومتاجر جدة
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً، شاهدت فيديو تصميم المواقع في جدة وأرغب في عرض سعر")}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title="اطلب عرض سعر فوري"
                    className="text-xs md:text-sm font-black text-emerald-700 hover:text-emerald-900 underline"
                  >
                    اطلب عرض سعر فوري ←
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
            {jeddahStats.map((stat, idx) => (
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
              خبرة عميقة في سوق جدة والمنطقة الغربية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا نحن الخيار الأول كأفضل <span className="text-emerald-600">شركة تصميم مواقع في جدة</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              تجمع جدة بين حيوية التجارة الدولية في الميناء، زخم السياحة البحرية والترفيهية على الكورنيش وأبحر، وحركة المتاجر والبراندات والعيادات في التحلية والروضة. موقعك الإلكتروني في جدة يجب أن يُبنى بهندسة ذكية تخطف انتباه العميل وتحوله لمشتري حقيقي:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="bg-[#f5f7f5] p-3 md:p-5 rounded-3xl border-4 border-emerald-500 shadow-xl">
                <div className="bg-slate-900 px-4 py-2.5 rounded-t-2xl border-b-2 border-emerald-500 flex items-center justify-between mb-2" dir="ltr">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-emerald-300 font-bold">websitedesign.mp4</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border-2 border-slate-900 aspect-video bg-slate-950">
                  <video
                    src="/websitedesign.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    title="تصميم وتطوير مواقع إلكترونية احترافية في جدة"
                  />
                </div>
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-emerald-200">
                  <div>
                    <h3 className="font-black text-slate-900 text-base md:text-lg">
                      تصميم يجمع بين الإبداع البصري وقوة المبيعات
                    </h3>
                    <p className="text-xs md:text-sm text-slate-600 font-bold">
                      بنية برمجية حديثة تضمن تصدرك على كافة المنافسين في جدة.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أرغب في استشارة مجانية لتصميم موقع شركتي في جدة")}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title="استشارة مجانية عبر واتساب"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs md:text-sm px-5 py-3 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>استشارة مجانية</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaBolt className="w-6 h-6 text-emerald-600" />,
                  title: "سرعة فائقة تمنع خسارة عملاء الحملات الإعلانية",
                  desc: "في سوق حيوي مثل جدة، تأخر فتح الموقع لثوانٍ معدودة يعني ضياع العميل. نبرمج مواقعنا بـ Next.js وشبكات Cloudflare CDN لتفتح فوراً في أجزاء من الثانية."
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-emerald-600" />,
                  title: "سيو محلي (Local SEO) يضعك في قمة بحث جوجل جدة",
                  desc: "نؤسس الموقع بالكلمات المفتاحية والأكواد الجغرافية لمدينة جدة وأحيائها، لكي يجدك العملاء الباحثون عن خدماتك في جوجل وخرائط جوجل مجاناً وعلى مدار الساعة."
                },
                {
                  icon: <FaCreditCard className="w-6 h-6 text-emerald-600" />,
                  title: "تكامل كامل مع أنظمة الدفع، التقسيط، والحجوزات",
                  desc: "سواء كنت تبيع منتجات أو تقدم حجوزات سياحية أو طبية في جدة، نوفر لك ربطاً مباشراً مع مدى، Apple Pay، تابي، تمارا، وشركات الشحن مثل سمسا وأرامكس."
                },
                {
                  icon: <FaGlobe className="w-6 h-6 text-emerald-600" />,
                  title: "دعم تعدد اللغات للشركات التجارية والسياحية",
                  desc: "لأن جدة مدينة عالمية وبوابة للحرمين والتجارة البحرية، نصمم مواقع تدعم العربية والإنجليزية ولغات أخرى بدقة عالية لمخاطبة كافة شرائح عملائك."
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
              حلول برمجية وتصميمية متكاملة في جدة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا في <span className="text-emerald-600">تصميم وبرمجة المواقع بجدة</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نغطي كافة القطاعات التجارية، السياحية، الصناعية، والخدمية في مدينة جدة بحلول ويب مفصلة خصيصاً لتحقيق أهدافك:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jeddahServices.map((srv, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب خدمة (${srv.title}) في جدة`)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={`اطلب خدمة ${srv.title}`}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs md:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>اطلب الخدمة الآن</span>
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
              استهداف جغرافي دقيق في عروس البحر الأحمر
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              نخدم كافة <span className="text-emerald-400">أحياء ومحاور الأعمال في جدة</span>
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              من أبحر والشاطئ وطريق الملك، مروراً بالتحلية والروضة والسلامة، وصولاً إلى البلد والميناء والمدينة الصناعية؛ نصمم موقعك ليتصدر منطقتك:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {jeddahZones.map((zone, idx) => (
              <button
                key={idx}
                onClick={() => setActiveZone(idx)}
                className={`p-4 rounded-2xl font-black text-sm transition-all border-2 text-right flex flex-col justify-between ${
                  activeZone === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-xs opacity-80 mb-1 block">📍 محور جدة التجاري</span>
                <span>{zone.zoneName}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                    {jeddahZones[activeZone].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {jeddahZones[activeZone].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {jeddahZones[activeZone].description}
                  </p>

                  <div className="bg-slate-900/90 border border-emerald-500/40 p-4 rounded-2xl mb-6">
                    <span className="text-emerald-400 font-black text-sm block mb-1">
                      أبرز الأنشطة التي نخدمها في هذا المحور بجدة:
                    </span>
                    <p className="text-slate-300 font-bold text-sm md:text-base">
                      {jeddahZones[activeZone].focusSectors}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-black text-slate-400 block mb-2">
                      أبرز الأحياء المستهدفة في السيو المحلي (Local SEO):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {jeddahZones[activeZone].districts.map((dist, dIdx) => (
                        <span
                          key={dIdx}
                          className="bg-slate-900 text-emerald-300 border border-emerald-500/50 px-3 py-1.5 rounded-xl text-xs font-black"
                        >
                          📍 {dist}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaMapMarkerAlt className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    هل نشاطك في هذه المنطقة بجدة؟
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    احصل على خطة عمل مجانية وعرض سعر مخصص لتصميم موقعك وتصدر نتائج البحث في أحياء جدة المستهدفة.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، نشاطي في (${jeddahZones[activeZone].zoneName}) بجدة وأريد تصميم موقع إلكتروني`)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title="اطلب استشارة لمنطقتك في جدة"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>تواصل معنا الآن</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أداة التوصية الذكية لمشاريع جدة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              ما هو هدفك الرئيسي من <span className="text-emerald-600">تصميم الموقع في جدة</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الهدف الأقرب لنشاطك التجاري لنعرض لك التوصية الهندسية والتسويقية المثالية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {projectGoals.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGoal(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeGoal === idx
                    ? "bg-emerald-600 text-white border-emerald-800 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-300 hover:border-emerald-500"
                }`}
              >
                <span>{item.goalTitle}</span>
                <FaBullseye className={`w-5 h-5 flex-shrink-0 ${activeGoal === idx ? "text-white" : "text-emerald-600"}`} />
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-slate-900 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black mb-4">
              التوصية الهندسية المقترحة لمشروعك في جدة:
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {projectGoals[activeGoal].recommendedSolution}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-6">
              {projectGoals[activeGoal].whyThisWorks}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {projectGoals[activeGoal].keyDeliverables.map((del, dIdx) => (
                <div key={dIdx} className="bg-white p-4 rounded-xl border border-emerald-300 flex items-center gap-3">
                  <FaCheckDouble className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-xs md:text-sm">{del}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، هدفي هو: (${projectGoals[activeGoal].goalTitle}) وأرغب في البدء بتصميم الموقع في جدة`)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              title="اعتمد هذه الخطة لمشروعك"
              className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-8 py-4 rounded-2xl shadow-md transition-all"
            >
              <FaWhatsapp className="w-6 h-6" />
              <span>ابدأ تنفيذ هذا الحل الآن عبر واتساب</span>
            </a>
          </div>
        </div>
      </section>
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أحدث تقنيات الويب العالمية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              التقنيات التي نعتمدها لبناء موقعك في <span className="text-emerald-600">جدة</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نختار لك التقنية البرمجية التي تضمن أعلى سرعة، أمان، وسهولة إدارة لمشروعك في السوق السعودي:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { id: "nextjs", label: "برمجة خاصة Next.js", sub: "سرعة خارقة وصدارة SEO" },
              { id: "wordpress", label: "ووردبريس مطور WordPress", sub: "مرونة وسهولة إدارة" },
              { id: "ecommerce", label: "شوبيفاي / ووكومرس", sub: "متاجر إلكترونية متكاملة" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTech(tab.id)}
                className={`p-5 rounded-2xl border-4 text-right transition-all ${
                  activeTech === tab.id
                    ? "bg-slate-900 text-white border-emerald-500 shadow-xl"
                    : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <div className="font-black text-lg md:text-xl mb-1 flex items-center justify-between">
                  <span>{tab.label}</span>
                  <span
                    className={`w-3 h-3 rounded-full ${
                      activeTech === tab.id ? "bg-emerald-400" : "bg-slate-400"
                    }`}
                  />
                </div>
                <div
                  className={`text-xs md:text-sm font-bold ${
                    activeTech === tab.id ? "text-emerald-300" : "text-slate-500"
                  }`}
                >
                  {tab.sub}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-emerald-200 pb-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">
                  {techStackDetails[activeTech].title}
                </h3>
                <p className="text-emerald-700 font-black text-base md:text-lg">
                  {techStackDetails[activeTech].subtitle}
                </p>
              </div>
              <div className="bg-slate-900 text-white px-5 py-3 rounded-2xl border-2 border-emerald-500 text-center flex-shrink-0">
                <span className="text-xs text-slate-300 font-bold block">مؤشر الأداء والسرعة</span>
                <span className="text-2xl font-black text-emerald-400">
                  {techStackDetails[activeTech].performanceScore}
                </span>
              </div>
            </div>

            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {techStackDetails[activeTech].description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {techStackDetails[activeTech].advantages.map((adv, idx) => (
                <div
                  key={idx}
                  className="bg-[#f5f7f5] p-4 rounded-2xl border-2 border-emerald-400 flex items-center gap-3 shadow-sm"
                >
                  <FaCheckCircle className="text-emerald-600 w-5 h-5 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-sm md:text-base">{adv}</span>
                </div>
              ))}
            </div>

            <div className="bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-emerald-300 font-black text-xs uppercase block mb-1">
                  المشاريع الأنسب لهذه التقنية في جدة:
                </span>
                <p className="font-bold text-sm md:text-base">
                  {techStackDetails[activeTech].idealFor}
                </p>
              </div>
              <a
                href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم موقع في جدة باستخدام (${techStackDetails[activeTech].title})`)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title="اطلب هذه التقنية لموقعك"
                className="bg-white text-slate-900 hover:bg-emerald-100 font-black px-6 py-3 rounded-xl text-sm whitespace-nowrap transition-colors"
              >
                اطلب هذه التقنية الآن ←
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تخصيص كامل يناسب طبيعة عملك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              حلول مصممة لأهم <span className="text-emerald-600">القطاعات التجارية في جدة</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر قطاعك التجاري في جدة لتستعرض الخصائص والمميزات التي سنبرمجها خصيصاً لموقعك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {jeddahSectors.map((sec, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSector(idx)}
                  className={`w-full text-right p-4 rounded-2xl font-black text-base transition-all border-2 flex items-center justify-between ${
                    activeSector === idx
                      ? "bg-emerald-600 text-white border-emerald-700 shadow-md"
                      : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                  }`}
                >
                  <span>{sec.name}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                {jeddahSectors[activeSector].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {jeddahSectors[activeSector].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                أبرز الخصائص التي نوفرها لهذا القطاع في جدة:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {jeddahSectors[activeSector].deliverables.map((del, i) => (
                  <div
                    key={i}
                    className="bg-white p-3.5 rounded-xl border border-emerald-300 flex items-start gap-2.5 shadow-sm"
                  >
                    <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="font-black text-slate-800 text-xs md:text-sm">{del}</span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في قطاع (${jeddahSectors[activeSector].name}) بجدة وأريد تصميم موقع احترافي`)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title="اطلب عرض سعر لقطاعك في جدة"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب نموذجاً وعرض سعر لقطاعك بجدة</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              الفرق بيننا وبين <span className="text-emerald-600">الشركات التقليدية</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              معايير هندسية وتسويقية واضحة تجعل موقعك استثماراً يدر عليك الأرباح في جدة:
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-lg">معيار المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-lg text-emerald-400 bg-slate-800">
                      مع م. عمرو سالم (برمجة حديثة وسيو)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-lg text-slate-300">
                      الشركات والقوالب التقليدية
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-black text-slate-900 text-xs md:text-base bg-[#f5f7f5]">
                        {row.feature}
                      </td>
                      <td className="p-4 md:p-5 font-black text-emerald-800 text-xs md:text-base bg-emerald-50/30">
                        <div className="flex items-center gap-2">
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-4 h-4" />
                          <span>{row.us}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-base">
                        {row.others}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              منهجية واضحة والتزام تام بالمواعيد
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مراحل بناء موقعك في <span className="text-emerald-600">جدة</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نحول فكرتك إلى منصة رقمية متصدرة عبر 6 خطوات هندسية مدروسة:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 font-black text-xl flex items-center justify-center border-2 border-emerald-500">
                      {step.num}
                    </span>
                    <span className="text-xs font-black text-emerald-700 bg-white px-3 py-1 rounded-full border border-emerald-300">
                      خطوة أساسية
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 font-bold text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              استثمار ذكي لنمو أعمالك في جدة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم المواقع الإلكترونية في جدة</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              باقات شاملة ومرنة تناسب الشركات الناشئة، المؤسسات، المتاجر، والقطاع السياحي في جدة:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {jeddahPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب (${pkg.name}) في جدة`)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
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

      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            دليلك الشامل لاختيار أفضل شركة تصميم مواقع الكترونية في جدة (2026)
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              تحتل مدينة <strong className="text-slate-900">جدة</strong> مكانة اقتصادية وتجارية وسياحية فريدة في المملكة العربية السعودية؛ فهي البوابة البحرية الأولى عبر ميناء جدة الإسلامي، والوجهة الساحلية الأبرز على البحر الأحمر، والمركز النابض للمتاجر، العيادات، شركات الحج والعمرة، والمشاريع العقارية الكبرى. في هذا السوق التنافسي الضخم، فإن استعانتك بـ <strong className="text-emerald-700">شركة تصميم مواقع الكترونية في جدة</strong> تمتلك خبرة هندسية وتسويقية هو الخطوة الأهم لمضاعفة حصتك السوقية.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. كيف يؤثر الأداء التقني وسرعة الموقع على مبيعاتك في جدة؟
            </h3>
            <p>
              سواء كنت تستهدف عملاءك في جدة عبر إعلانات سناب شات وتيك توك وإنستجرام، أو عبر بحث جوجل، فإن الزائر يتخذ قراره بالبقاء في موقعك أو مغادرته خلال أول ثانيتين. الاعتماد على تقنيات البرمجة الحديثة مثل <strong className="text-slate-900">Next.js</strong> أو ووردبريس المطور هندسياً يضمن فتح صفحات الموقع فوراً على الجوال، مما يرفع من معدل التحويل (Conversion Rate) ويقلل من تكلفة الإعلانات الممولة بشكل مباشر.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. أهمية السيو المحلي (Local SEO) للسيطرة على البحث في أحياء جدة
            </h3>
            <p>
              تتزايد يومياً عمليات البحث المحلية في جوجل مثل (أفضل عيادة تجميل في التحلية جدة، شركة شحن وتخليص جمركي في جدة، حجز شاليهات أو يخوت في أبحر، شركة مقاولات في جدة). نحن نبني موقعك بهيكلة سيو تقنية ومحلية متكاملة تشمل ضبط وسوم الميتا، العناوين الفرعية، الروابط الداخلية، وأكواد الـ Schema الجغرافية، ليتصدر موقعك هذه النتائج ويجلب لك عملاء مجانيين باستمرار.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. جاهزية الدفع الإلكتروني والشحن لمتاجر ومنصات جدة
            </h3>
            <p>
              نجاح أي متجر إلكتروني أو منصة حجز في جدة يعتمد على سلاسة خطوة الدفع والتوصيل. لذلك نوفر ربطاً برمجياً مباشراً ومؤمناً مع بطاقات <strong className="text-slate-900">مدى، Apple Pay، STC Pay</strong>، وأنظمة التقسيط المرنة مثل <strong className="text-emerald-700">تابي (Tabby) وتمارا (Tamara)</strong>، إلى جانب التكامل مع شركات الشحن والتوصيل السريع في جدة وكافة مدن المملكة.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-3">
              إجابات شاملة وواضحة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم المواقع في جدة</span>
            </h2>
          </div>

          <div className="space-y-4">
            {jeddahFaqs.map((faq, idx) => (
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
            هل أنت مستعد لإطلاق موقعك الإلكتروني وتصدر سوق جدة؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على استشارة مجانية شاملة وعرض سعر مخصص لتصميم وبرمجة موقعك أو متجرك الإلكتروني في جدة بأعلى معايير الجودة والـ SEO.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم موقعي الإلكتروني في جدة")}
              target="_blank"
              rel="noopener noreferrer nofollow"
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