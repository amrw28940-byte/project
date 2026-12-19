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
  FaStethoscope,
  FaUtensils,
  FaBriefcase
} from "react-icons/fa";

export default function KuwaitDesignClient() {
  const [activeGov, setActiveGov] = useState<number>(0);
  const [activeTech, setActiveTech] = useState<string>("nextjs");
  const [activeSector, setActiveSector] = useState<number>(0);
  const [activeGoal, setActiveGoal] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappNumber = "201020347946";
  const displayPhone = "01020347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const kuwaitStats = [
    {
      number: "+95",
      label: "مشروع ناجح في دولة الكويت",
      desc: "شركات، عيادات، مكاتب محاماة، ومتاجر إلكترونية في كافة المحافظات",
      icon: <FaAward className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "99.9%",
      label: "سرعة وأداء قياسي (Core Web Vitals)",
      desc: "فتح فوري للموقع على الجوال وشبكات الـ 5G فائقة السرعة بالكويت",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "100%",
      label: "ربط متكامل مع كي نت KNET",
      desc: "تكامل رسمي مع MyFatoorah, Tap, Upayments وشركات التوصيل بالكويت",
      icon: <FaCreditCard className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "4X",
      label: "مضاعفة معدل التحويل والمبيعات",
      desc: "تصميم تجربة مستخدم راقية تناسب ذوق وسلوك المشتري الكويتي",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    }
  ];

  const kuwaitGovernorates = [
    {
      govName: "محافظة العاصمة (شرق، المرقاب، القبلة، الشويخ)",
      badge: "مركز المال والأعمال والشركات الكبرى",
      title: "تصميم مواقع الشركات والمؤسسات في مدينة الكويت (شرق، المرقاب، الصالحية، الشويخ)",
      description:
        "تُعد محافظة العاصمة القلب المالي والإداري لدولة الكويت، حيث تتمركز الأبراج التجارية في منطقة شرق والمرقاب والقبلة والصالحية، بالإضافة إلى المنطقة الصناعية والتجارية الأهم في الشويخ والري. نصمم للشركات القابضة، مكاتب المحاماة، شركات الاستثمار، ومعارض الشويخ مواقع إلكترونية مؤسسية فخمة ثنائية اللغة (عربي/إنجليزي) تعكس الهيبة والموثوقية.",
      areas: [
        "منطقة شرق",
        "المرقاب",
        "القبلة والصالحية",
        "الشويخ الصناعية والتجارية",
        "منطقة الري",
        "الدسمة وبنيد القار",
        "كيفان والشامية",
        "قرطبة واليرموك"
      ],
      focusSectors: "الشركات القابضة والاستثمارية، مكاتب المحاماة، وكالات السيارات والمعارض في الشويخ، والعيادات التخصصية في بنيد القار."
    },
    {
      govName: "محافظة حولي (السالمية، الجابرية، حولي، الشعب)",
      badge: "عصب العيادات الطبية، التجارة، والبراندات",
      title: "تطوير مواقع العيادات والمتاجر والشركات في حولي، السالمية، والجابرية",
      description:
        "تتميز محافظة حولي ومناطقها الحيوية مثل السالمية، الجابرية، الشعب، وسلوى بكونها المركز الأول للعيادات الطبية ومراكز التجميل والأسنان، والمجمعات التجارية، والمطاعم والكافيهات، وشركات التقنية في شارع تونس وشارع بيروت. نبتكر للمنشآت في حولي والسالمية مواقع تفاعلية سريعة ومتاجر إلكترونية تضاعف الحجوزات والمبيعات اليومية.",
      areas: [
        "السالمية",
        "منطقة حولي",
        "الجابرية",
        "الشعب البحري والسكني",
        "سلوى والرميثية",
        "بيان ومشرف",
        "حطين والسلام",
        "الزهراء والصديق"
      ],
      focusSectors: "العيادات والمراكز الطبية في الجابرية والسالمية، متاجر الأزياء والعطور، المطاعم والكافيهات، والمعاهد التعليمية."
    },
    {
      govName: "محافظة الفروانية (الفروانية، الضجيج، العارضية، خيطان)",
      badge: "المركز التجاري واللوجستي والمفروشات",
      title: "تصميم مواقع ومتاجر إلكترونية في الفروانية، الضجيج، والعارضية الصناعية",
      description:
        "تُعد الفروانية ومنطقة الضجيج والعارضية الحرفية والصناعية وخيطان من أكثر مناطق الكويت حيوية في قطاع المفروشات والأثاث، الإلكترونيات، شركات الشحن والخدمات اللوجستية القريبة من المطار، وشركات المقاولات والخدمات. نطور للشركات والمعارض في الفروانية والضجيج منصات بيع أونلاين وكتالوجات رقمية تجذب العملاء من كل الكويت.",
      areas: [
        "منطقة الفروانية",
        "الضجيج التجاري",
        "العارضية الصناعية",
        "خيطان",
        "الرقعي والأندلس",
        "جليب الشيوخ",
        "إشبيلية والرابية",
        "العمرية والرحاب"
      ],
      focusSectors: "معارض الأثاث والمفروشات والديكور بالضجيج، شركات الشحن والتخليص، المخازن والمطابخ المركزية بالعارضية، وشركات المقاولات."
    },
    {
      govName: "محافظة الأحمدي ومبارك الكبير (الفحيحيل، العقيلة، القرين)",
      badge: "الصناعة، النفط، والأسواق التجارية الكبرى",
      title: "تصميم مواقع الشركات والمتاجر في الفحيحيل، العقيلة، المهبولة، وأسواق القرين",
      description:
        "من المركز التجاري النشط في الفحيحيل والعقيلة والمنقف والفنطاس والمهبولة، إلى الشركات النفطية والصناعية في الأحمدي وميناء عبدالله، وصولاً إلى التجمع التجاري الضخم في أسواق القرين بمحافظة مبارك الكبير؛ نقدم حلول ويب متكاملة تواكب النمو الكبير في المنطقة الجنوبية وتضمن تصدر نشاطك في محرك بحث جوجل.",
      areas: [
        "الفحيحيل",
        "العقيلة والمنقف",
        "الأحمدي والفنطاس",
        "المهبولة وأبو حليفة",
        "أسواق القرين",
        "صباح السالم",
        "العدان والقصور",
        "مبارك الكبير"
      ],
      focusSectors: "شركات المقاولات والخدمات النفطية، المتاجر والشركات في أسواق القرين والفحيحيل، العقارات، والمطاعم والعيادات."
    },
    {
      govName: "محافظة الجهراء (الجهراء التجارية، الصناعية، المطلاع)",
      badge: "توسع عمراني وسوق استهلاكي ضخم",
      title: "تصميم مواقع الكترونية ومتاجر في محافظة الجهراء والمناطق الحديثة",
      description:
        "تشهد محافظة الجهراء ومدنها الحديثة (مثل مدينة المطلاع السكنية وسعد العبدالله) توسعاً عمرانياً وتجارياً هائلاً. نساعد الشركات، العيادات، شركات المقاولات والبناء، والمتاجر في الجهراء على بناء حضور رقمي قوي ومواقع إلكترونية حديثة تستقطب سكان المحافظة وتسهل عليهم طلب الخدمات والمنتجات أونلاين عبر كي نت والواتساب.",
      areas: [
        "الجهراء التجارية",
        "الجهراء الصناعية",
        "مدينة المطلاع",
        "سعد العبدالله",
        "القصر والنعيم",
        "العيون والواحة",
        "تيماء والنسيم",
        "كبد والصليبية"
      ],
      focusSectors: "شركات البناء والمقاولات والتشطيبات (لمشاريع المطلاع)، المجمعات الطبية بالجهراء، المتاجر الإلكترونية، والخدمات المنزلية."
    }
  ];

  const kuwaitServices = [
    {
      icon: <FaCode className="w-9 h-9" />,
      title: "برمجة مواقع خاصة بتقنية Next.js في الكويت",
      badge: "الأقوى للسرعة والـ SEO",
      description:
        "نبتكر مواقع إلكترونية خارقة السرعة للشركات والمبادرين في الكويت باستخدام إطار العمل العالمي Next.js و React. مواقع تفتح في أجزاء من الثانية على شبكات الجيل الخامس 5G الكويتية، وتتصدر نتائج جوجل بكفاءة مطلقة.",
      features: [
        "سرعة أداء قياسية (99%) على مؤشرات Google PageSpeed",
        "أرشفة فورية في جوجل بفضل تقنية Server-Side Rendering",
        "حماية سيبرانية مطلقة ضد الاختراقات والثغرات البرمجية",
        "واجهة مستخدم عصرية قابلة للربط مع تطبيقات iOS و Android"
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "تصميم المتاجر الإلكترونية في الكويت مع ربط KNET",
      badge: "بيع أونلاين بالدينار الكويتي",
      description:
        "نبني متاجر إلكترونية احترافية (Shopify, WooCommerce, أو برمجة خاصة) مصممة خصيصاً لذوق وسلوك المتسوق في الكويت. تجربة شراء فاخرة وسريعة تزيد من معدل التحويل وترفع مبيعات براندك.",
      features: [
        "ربط مباشر ورسمي مع كي نت (KNET) و Apple Pay والفيزا",
        "تكامل مع بوابات MyFatoorah و Tap Payments و Upayments",
        "ربط شركات التوصيل في الكويت (مشكور، أرمادا، بوستا بلس، أرامكس)",
        "دعم البيع بالدينار الكويتي (KWD) وعملات دول مجلس التعاون الخليجي"
      ]
    },
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: "تصميم مواقع الشركات والمؤسسات في الكويت",
      badge: "هوية مؤسسية مرموقة",
      description:
        "نصمم واجهات رقمية رسمية فخمة للشركات القابضة، شركات المقاولات، المكاتب الهندسية، ومكاتب المحاماة في الكويت. نبرز سابقة أعمالك وخدماتك بأسلوب راقٍ يعزز ثقة العملاء والجهات الحكومية والخاصة.",
      features: [
        "تصميم UI/UX مخصص يعكس قوة علامتك التجارية في السوق الكويتي",
        "دعم ثنائي اللغة (عربي / إنجليزي) بدقة احترافية عالية",
        "قسم متكامل لعرض المشاريع، المناقصات، والبروفايل التعريفي PDF",
        "لوحة تحكم مرنة وسهلة لإدارة المحتوى والأخبار والخدمات"
      ]
    },
    {
      icon: <FaStethoscope className="w-9 h-9" />,
      title: "تصميم مواقع العيادات والمراكز الطبية بالكويت",
      badge: "مخصص لعيادات السالمية والجابرية وحولي",
      description:
        "القطاع الطبي والتجميلي في الكويت من أرقى القطاعات وأكثرها تنافسية. نصمم للعيادات ومراكز الأسنان والجلدية والتجميل مواقع أنيقة تستعرض الأطباء والتقنيات وتسهل حجز المواعيد أونلاين.",
      features: [
        "نظام حجز مواعيد إلكتروني سريع مرتبط بالواتساب والاستقبال",
        "صفحات مخصصة لكل طبيب وتخصص مع عرض حالات (قبل وبعد)",
        "استعراض العروض الترويجية والباقات العلاجية بشكل جذاب",
        "تهيئة سيو طبي لتصدر أسئلة وبحث المراجعين في جوجل الكويت"
      ]
    },
    {
      icon: <FaUtensils className="w-9 h-9" />,
      title: "مواقع ومنيو الطلب المباشر للمطاعم والكافيهات",
      badge: "بدون عمولات منصات التوصيل",
      description:
        "تشتهر الكويت بقطاع المطاعم والكافيهات والـ Cloud Kitchens المبتكرة. نبرمج لمطعمك موقع طلب أونلاين خاص بك (Direct Ordering System) مع دفع KNET وربط مع شركات التوصيل لتحتفظ بكامل أرباحك.",
      features: [
        "منيو رقمي تفاعلي سريع جداً بالصور والإضافات (QR & Web Ordering)",
        "دفع مباشر عبر كي نت KNET و Apple Pay في خطوة واحدة",
        "تحديد مناطق التوصيل في محافظات الكويت وحساب رسوم التوصيل تلقائياً",
        "لوحة استقبال طلبات فورية مع تنبيهات صوتية وربط بالواتساب"
      ]
    },
    {
      icon: <FaLaptopCode className="w-9 h-9" />,
      title: "تصميم مواقع ووردبريس الاحترافية والمعدلة بالكويت",
      badge: "مرونة وسهولة إدارة",
      description:
        "نقدم خدمة تطوير مواقع ووردبريس في الكويت بهندسة برمجية نظيفة ومسرعة عبر شبكات CDN، بعيداً عن القوالب الجاهزة البطيئة، لتحصل على موقع سريع، آمن، وسهل الإدارة لفريق عملك.",
      features: [
        "تحسين شامل للسرعة والأداء وضغط الصور بصيغة WebP",
        "تصميم متجاوب 100% مع كافة الهواتف الذكية والآيباد",
        "تأمين متقدم للموقع وحماية ضد الهجمات والرسائل المزعجة",
        "تهيئة داخلية كاملة لمحركات البحث (On-Page SEO)"
      ]
    },
    {
      icon: <FaRocket className="w-9 h-9" />,
      title: "تصميم صفحات الهبوط الإعلانية (Landing Pages)",
      badge: "مضاعفة عائد إعلانات انستجرام وسناب",
      description:
        "إذا كنت تطلق حملات إعلانية ممولة على إنستجرام، سناب شات، تيك توك، أو جوجل لاستهداف الجمهور الكويتي، نصمم لك صفحات هبوط بيعية فائقة الإقناع تحول النقرات إلى مبيعات واتصالات فورية.",
      features: [
        "كتابة محتوى بيعي تسويقي يخاطب المستهلك الكويتي بذكاء",
        "ربط دقيق للبيكسلات (Meta, Snap, TikTok, Google Tag Manager)",
        "سرعة فتح لحظية تمنع ارتداد الزوار القادمين من الإعلانات",
        "أزرار تواصل واتساب مباشرة ونماذج طلب سريعة ومختصرة"
      ]
    },
    {
      icon: <FaSearchDollar className="w-9 h-9" />,
      title: "تحسين محركات البحث والسيو في الكويت (Kuwait SEO)",
      badge: "تصدر نتائج جوجل الكويت",
      description:
        "نبني موقعك وفق أحدث خوارزميات جوجل ليتصدر النتائج الأولى في دولة الكويت. نساعدك في السيطرة على الكلمات المفتاحية الشرائية في مجالك لجلب عملاء مستهدفين يومياً دون تكاليف إعلانية مستمرة.",
      features: [
        "تحليل شامل للمنافسين والكلمات الأكثر بحثاً في السوق الكويتي",
        "زراعة أكواد الـ Schema Markup الجغرافية والتجارية للكويت",
        "بناء هيكل محتوى وروابط داخلية ترفع ثقة موقعك لدى جوجل",
        "ربط وتجهيز Google Search Console و Google Analytics 4"
      ]
    }
  ];

  const kuwaitGoals = [
    {
      goalTitle: "أريد إطلاق مشروع تجاري أو براند أونلاين في الكويت مع الدفع عبر KNET",
      recommendedSolution: "متجر إلكتروني متكامل الأركان مربوط مع كي نت وشركات التوصيل بالكويت",
      whyThisWorks:
        "المستهلك في الكويت يعتمد بنسبة تفوق 90% على الدفع عبر رابط كي نت (KNET) أو Apple Pay. نبني لك متجراً فاخراً يسهل عملية الشراء في ثوانٍ، ويحسب تكلفة التوصيل لكل منطقة في الكويت تلقائياً.",
      keyDeliverables: [
        "تصميم واجهة متجر فاخرة تناسب البراندات الكويتية والخليجية",
        "ربط رسمي مع MyFatoorah أو Tap أو Upayments لتفعيل KNET و Apple Pay",
        "تقسيم آلي لمحافظات ومناطق الكويت في صفحة إتمام الطلب (Checkout)",
        "تهيئة المتجر لحملات إنستجرام وسناب شات وتصدر بحث جوجل"
      ]
    },
    {
      goalTitle: "لدي شركة / مكتب محاماة / مقاولات في الكويت وأريد موقعاً رسمياً يجلب عقود عمل",
      recommendedSolution: "موقع مؤسسي احترافي (Next.js أو WordPress مطور) مع تأسيس SEO",
      whyThisWorks:
        "الشركات والعملاء في الكويت يقيمون مدى احترافية شركتك من خلال جودة وسرعة موقعك الإلكتروني. هذا الحل يمنحك واجهة مرموقة ثنائية اللغة تستعرض مشاريعك وتجعل شركتك تتصدر نتائج البحث في جوجل الكويت.",
      keyDeliverables: [
        "تصميم UI/UX رسمي يعكس الهوية البصرية للشركة",
        "دعم كامل للغتين العربية والإنجليزية (RTL & LTR)",
        "عرض احترافي لسابقة الأعمال، التراخيص، والملف التعريفي PDF",
        "تأسيس سيو محلي لكلمات مجالك في الكويت + ربط مباشر بالواتساب"
      ]
    },
    {
      goalTitle: "أدير عيادة طبية / مركز تجميل / مطعم في الكويت وأريد زيادة الحجوزات والطلبات",
      recommendedSolution: "منصة تفاعلية سريعة مع نظام حجز مواعيد أو طلب مباشر (Direct Ordering)",
      whyThisWorks:
        "توفير إمكانية حجز الموعد أو طلب الوجبة مباشرة عبر موقعك مع الدفع المسبق عبر KNET يرفع من التزام العملاء ويخلصك من العمولات المرتفعة للمنصات الوسيطة في الكويت.",
      keyDeliverables: [
        "واجهة تفاعلية جذابة لعرض الخدمات الطبية أو المنيو والباقات",
        "نظام حجز أو طلب مباشر سهل الاستخدام عبر الجوال في خطوة واحدة",
        "ربط مع بوابات الدفع الكويتية والواتساب لتأكيد الطلبات فوراً",
        "صفحات هبوط مخصصة للعروض الموسمية والحملات الإعلانية بالكويت"
      ]
    },
    {
      goalTitle: "أبحث عن برمجة خاصة خارقة السرعة والأمان لمنصة رقمية رائدة في الكويت",
      recommendedSolution: "تطوير برمجي متكامل باستخدام تقنية Next.js 15 & React الحديثة",
      whyThisWorks:
        "إذا كان لديك مشروع تقني طموح أو شركة كبرى في الكويت وتريد أداءً يفوق كافة المنافسين بسرعة تصفح لحظية وأمان سيبراني كامل، فإن تقنية Next.js هي الاختيار الهندسي الأول عالمياً.",
      keyDeliverables: [
        "كود برمجي مخصص 100% نظيف وقابل للتوسع المستقبلي",
        "أداء قياسي 99.9% في اختبارات سرعة جوجل على الجوال",
        "بنية سيو تقنية متقدمة (SSR & Dynamic Schema Markup)",
        "جاهزية كاملة للربط مع أي أنظمة خارجية (ERP, CRM, APIs)"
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
      subtitle: "التقنية الأحدث عالمياً للشركات والمنصات الطموحة في الكويت الباحثة عن السرعة والـ SEO",
      description:
        "تعتمد كبرى المنصات الرقمية على Next.js لأنها تقدم سرعة استثنائية وأماناً لا يمكن اختراقه. بفضل تقنية Server-Side Rendering (SSR)، يتم فتح صفحات موقعك فوراً أمام الزائر في الكويت، وتتم أرشفتها في محرك بحث جوجل بأعلى كفاءة ممكنة.",
      advantages: [
        "سرعة تحميل 99/100 على اختبارات Google PageSpeed Insights",
        "أمان برمجي كامل ضد الثغرات الشائعة في القوالب التقليدية",
        "أفضلية كاسحة في تصدر نتائج بحث جوجل في دولة الكويت",
        "تصميم واجهات مخصصة وتفاعلية تعمل بسلاسة تطبيقات الجوال"
      ],
      idealFor: "الشركات الكبرى في الكويت، المنصات الخدمية، والمواقع التي تستهدف صدارة جوجل المطلقة.",
      performanceScore: "99.9%"
    },
    wordpress: {
      title: "نظام WordPress المطور هندسياً",
      subtitle: "المرونة العالية وسهولة إدارة المحتوى والصفحات لفريق عملك بالكويت",
      description:
        "نقدم تجربة ووردبريس احترافية مختلفة تماماً عن القوالب الجاهزة البطيئة؛ حيث نبني واجهات نظيفة الكود ومسرعة عبر شبكات Cloudflare CDN، مع لوحة تحكم عربية سهلة تمكن فريقك من إضافة الخدمات والأخبار والمقالات في دقائق.",
      advantages: [
        "لوحة تحكم عربية سهلة ومرنة لا تتطلب أي خبرة برمجية",
        "بيئة مثالية لإدارة المحتوى التسويقي والمدونات وتقوية الـ SEO",
        "تكلفة تطوير مناسبة ووقت تنفيذ سريع بجودة مؤسسية عالية",
        "ضبط شامل لإعدادات الحماية والكاش والربط مع كي نت والواتساب"
      ],
      idealFor: "مواقع الشركات التعريفية، العيادات، مكاتب المحاماة، والاستشارات في الكويت.",
      performanceScore: "95%"
    },
    ecommerce: {
      title: "منصات التجارة الإلكترونية (Shopify / WooCommerce)",
      subtitle: "بيئة بيع أونلاين متكاملة للبراندات والمبادرين والتجار في الكويت",
      description:
        "سواء كنت تفضل شوبيفاي أو ووكومرس، نقوم بتصميم وتخصيص متجرك بالكامل ليعكس فخامة علامتك التجارية في الكويت، مع إنجاز كافة عمليات الربط التقني مع كي نت (KNET) عبر ماي فاتورة أو تاب، وربط شركات التوصيل المحلية والخليجية.",
      advantages: [
        "إدارة شاملة للمنتجات، المخزون، الطلبات، وتقارير المبيعات بالدينار الكويتي",
        "ربط جاهز ومباشر مع KNET، Apple Pay، Visa/MasterCard",
        "تقسيم دقيق لمناطق ومحافظات الكويت لحساب التوصيل تلقائياً",
        "تهيئة سيو متقدمة لصفحات المنتجات والأقسام لزيادة المبيعات"
      ],
      idealFor: "متاجر العطور والبخور، الأزياء والعباءات، المطاعم والكافيهات، ومتاجر التجزئة في الكويت.",
      performanceScore: "97%"
    }
  };

  const kuwaitSectors = [
    {
      name: "العيادات والمراكز الطبية",
      title: "تصميم مواقع العيادات الطبية، مراكز الأسنان، والتجميل في الكويت",
      desc: "تنتشر في السالمية، الجابرية، حولي، وبنيد القار نخبة من أرقى المراكز الطبية وعيادات التجميل في الخليج. نصمم لهذه العيادات مواقع فاخرة تبرز كفاءة الأطباء، أحدث الأجهزة، والعروض الترويجية مع نظام حجز مواعيد فوري.",
      deliverables: [
        "صفحات مستقلة لكل طبيب وقسم طبي مع جدول المواعيد المتاحة",
        "معرض منظم لحالات (قبل وبعد) وفيديوهات توعوية للمراجعين",
        "حجز مواعيد أونلاين أو دفع رسوم الاستشارة مباشرة عبر KNET",
        "تأسيس سيو طبي لتصدر نتائج بحث المراجعين في جوجل الكويت"
      ]
    },
    {
      name: "المتاجر والبراندات الكويتية",
      title: "تصميم متاجر العطور، الأزياء، العباءات، والمنتجات الفاخرة بالكويت",
      desc: "يتميز المبادرون وأصحاب البراندات في الكويت بذوق رفيع وابتكار مستمر. نحول علامتك التجارية من البيع عبر الرسائل إلى متجر إلكتروني أوتوماتيكي متكامل يعمل 24/7 ويستقبل المدفوعات عبر كي نت ومن كل دول الخليج.",
      deliverables: [
        "واجهة متجر فاخرة تبرز جمال المنتجات وتزيد من قيمة سلة الشراء",
        "ربط فوري مع بوابات الدفع الكويتية (KNET, Apple Pay, MyFatoorah, Tap)",
        "دعم البيع المحلي في الكويت والشحن الدولي لدول مجلس التعاون الخليجي",
        "ربط البيكسلات الإعلانية لتحقيق أعلى عائد من حملات إنستجرام وسناب"
      ]
    },
    {
      name: "المطاعم والكافيهات والـ Cloud Kitchens",
      title: "تصميم مواقع ومنيو الطلب المباشر للمطاعم والكافيهات في الكويت",
      desc: "قطاع الأغذية والمطاعم في الكويت من الأكثر تطوراً في المنطقة. نصمم لمطعمك أو كافيهك منصة طلب أونلاين خاصة بك تتيح لعملائك تصفح المنيو، تخصيص الطلب، والدفع عبر KNET مباشرة دون عمولات التطبيقات الوسيطة.",
      deliverables: [
        "منيو إلكتروني تفاعلي سريع جداً يدعم الخيارات والإضافات لكل صنف",
        "ربط مباشر مع كي نت و Apple Pay وشركات التوصيل (مشكور، أرمادا)",
        "تحديد رسوم التوصيل والحد الأدنى للطلب حسب كل منطقة في الكويت",
        "نظام كوبونات خصم وعروض خاصة لزيادة ولاء عملاء مطعمك"
      ]
    },
    {
      name: "المقاولات، العقارات، والديكور",
      title: "تصميم مواقع شركات المقاولات، العقارات، والتصميم الداخلي في الكويت",
      desc: "مع التوسع العمراني في مدن الكويت الجديدة مثل المطلاع وغيرها، نقدم لشركات المقاولات، المكاتب الهندسية، شركات التكييف والمصاعد، ومكاتب الديكور مواقع إلكترونية قوية تستعرض مشاريعهم وتجلب لهم عقود تنفيذ.",
      deliverables: [
        "معرض أعمال تفاعلي للقسائم السكنية، الأبراج، والتشطيبات بالصور والفيديو",
        "نماذج ذكية لطلب تسعير بناء أو تشطيب أو حجز استشارة هندسية",
        "عرض التراخيص، الاعتمادات، وملف سابقة الأعمال (Company Profile PDF)",
        "استهداف الكلمات المفتاحية الخاصة بالبناء والمقاولات في جوجل الكويت"
      ]
    },
    {
      name: "مكاتب المحاماة والاستشارات",
      title: "تصميم مواقع مكاتب المحاماة، الاستشارات المالية، ودراسات الجدوى بالكويت",
      desc: "نصمم للمحامين والمستشارين القانونيين والماليين في العاصمة وشرق والكويت واجهات رقمية رسمية رصينة تعكس الهيبة القانونية والخبرة المهنية، وتسهل على الشركات والأفراد حجز الاستشارات.",
      deliverables: [
        "تصميم رسمي فخم ثنائي اللغة (عربي / إنجليزي) يبرز خبرات المكتب",
        "نظام حجز مواعيد استشارات قانونية أو طلب دراسة جدوى أونلاين",
        "مدونة قانونية واقتصادية متخصصة لتصدر البحث في القوانين الكويتية",
        "أمان عالي وخصوصية تامة لكافة بيانات ومراسلات الموكلين"
      ]
    },
    {
      name: "المعارض، الأثاث، والخدمات",
      title: "تصميم مواقع معارض السيارات، الأثاث بالضجيج، وشركات الخدمات بالكويت",
      desc: "نطور منصات عرض وبيع متطورة لمعارض الأثاث والمفروشات في الضجيج، معارض السيارات في الشويخ والري، وشركات الخدمات المنزلية والتنظيف والصيانة في كافة محافظات الكويت.",
      deliverables: [
        "كتالوج منتجات وخدمات منظم مع فلاتر بحث متقدمة حسب السعر والنوع",
        "أزرار تواصل واتساب واتصال مباشر لطلب الخدمة أو حجز المعاينة فوراً",
        "إمكانية الشراء المباشر أو دفع عربون حجز عبر رابط كي نت (KNET)",
        "سرعة تصفح فائقة على الجوال وتصدر للبحث المحلي في الكويت"
      ]
    }
  ];

  const comparisonData = [
    {
      feature: "تقنية البناء وجودة الكود",
      us: "برمجة حديثة (Next.js / React) أو ووردبريس مخصص الكود فائق السرعة",
      others: "قوالب جاهزة قديمة ومكررة تبطئ الموقع وتعرضه للتوقف"
    },
    {
      feature: "السرعة على شبكات الجوال بالكويت",
      us: "سرعة قياسية (95% - 100%) يفتح الموقع في أقل من ثانية واحدة",
      others: "بطء في التحميل يؤدي لخسارة الزوار القادمين من إعلانات انستجرام وسناب"
    },
    {
      feature: "ربط كي نت (KNET) وبوابات الدفع",
      us: "ربط احترافي متكامل مع KNET و Apple Pay عبر ماي فاتورة وتاب و Upayments",
      others: "ربط غير مستقر أو معقد يسبب فشل عمليات الدفع وخسارة المبيعات"
    },
    {
      feature: "تأسيس السيو وتصدر جوجل الكويت",
      us: "تأسيس سيو تقني ومحلي شامل لدولة الكويت مع Schema Markup",
      others: "تسليم الموقع بدون أي تهيئة سيو مما يجعله مختفياً في نتائج البحث"
    },
    {
      feature: "التركيز على المبيعات والتحويل (CRO)",
      us: "تصميم مبني على دراسة سلوك المشتري الكويتي لمضاعفة الطلبات",
      others: "تصميم شكلي جامد لا يوجه الزائر لاتخاذ قرار الشراء أو التواصل"
    },
    {
      feature: "الملكية الكاملة والدعم الفني",
      us: "ملكية 100% للعميل مع تدريب شامل ودعم فني مباشر عبر واتساب",
      others: "احتكار بيانات الدومين والاستضافة وبطء في الاستجابة للدعم الفني"
    }
  ];

  const processSteps = [
    {
      num: "01",
      title: "دراسة المشروع وتحليل السوق الكويتي",
      desc: "نبدأ بجلسة استشارية لفهم نشاطك التجاري، الفئة المستهدفة في الكويت، وتحليل أبرز المنافسين لوضع خطة تتفوق عليهم بصرياً وتقنياً."
    },
    {
      num: "02",
      title: "هيكلة الموقع وتصميم تجربة المستخدم UI/UX",
      desc: "نصمم واجهات عصرية فخمة تعكس هوية علامتك التجارية وتضمن وصول العميل في الكويت لطلب الخدمة أو إتمام الدفع عبر KNET في أقل خطوات ممكنة."
    },
    {
      num: "03",
      title: "البرمجة والتكويد بأحدث التقنيات العالمية",
      desc: "نحول التصميم إلى موقع تفاعلي سريع جداً ومتجاوب 100% مع جميع الهواتف الذكية والأجهزة اللوحية، مع تطبيق أعلى معايير الأمان."
    },
    {
      num: "04",
      title: "ضبط المحتوى وتأسيس الـ SEO لدولة الكويت",
      desc: "نهيئ العناوين، الميتا تاج، الكلمات المفتاحية الكويتية، الصور المضغوطة WebP، وأكواد الـ Schema ليتصدر موقعك نتائج بحث جوجل الكويت."
    },
    {
      num: "05",
      title: "ربط كي نت KNET والشحن وأدوات التتبع",
      desc: "نفعل بوابات الدفع (MyFatoorah, Tap, Upayments)، مناطق التوصيل في الكويت، أزرار الواتساب، وبيكسلات الإعلانات (Meta, Snap, TikTok, GA4)."
    },
    {
      num: "06",
      title: "الفحص الشامل، الإطلاق الرسمي، والتدريب",
      desc: "نختبر سرعة وأمان الموقع وكفاءة عملية الدفع، ثم نطلقه على الدومين الخاص بك مع تسليمك كافة الصلاحيات وتدريبك الكامل وتقديم دعم فني مستمر."
    }
  ];

  const kuwaitPackages = [
    {
      name: "باقة الشركات والعيادات بالكويت (Corporate)",
      badge: "مثالية للشركات، المكاتب، والعيادات",
      featured: false,
      desc: "موقع تعريفي مؤسسي متكامل يبرز قوة شركتك أو عيادتك في السوق الكويتي ويحول الزوار إلى اتصالات وحجوزات يومية.",
      features: [
        "تصميم UI/UX مخصص وعصري متجاوب 100% مع الجوال",
        "حتى 8 صفحات احترافية (الرئيسية، من نحن، خدماتنا، أعمالنا، المدونة، اتصل بنا)",
        "تأسيس سيو محلي (Local SEO) لاستهداف الباحثين في دولة الكويت",
        "ربط مباشر بالواتساب ونماذج طلب عروض أسعار أو حجز مواعيد",
        "إدراج خريطة الموقع في الكويت وربط كافة حسابات التواصل الاجتماعي",
        "شهادة أمان SSL مجانية وحماية عالية ضد الاختراقات",
        "سرعة تحميل فائقة وتجربة مستخدم سلسة ومريحة",
        "تدريب كامل على لوحة التحكم + دعم فني مجاني"
      ],
      cta: "اطلب باقة الشركات في الكويت"
    },
    {
      name: "باقة المتاجر والمطاعم بالكويت (KNET E-Commerce Pro)",
      badge: "الأكثر طلباً للمبادرين والبراندات بالكويت",
      featured: true,
      desc: "متجر إلكتروني أو موقع طلبات متكامل الأركان مهيأ للبيع الفوري في الكويت والخليج مع ربط كي نت KNET والتوصيل.",
      features: [
        "تصميم واجهة متجر فاخرة ترفع معدل التحويل والمبيعات (CRO)",
        "إضافة الأقسام والمنتجات مع خيارات الفلترة والبحث الذكي السريع",
        "ربط رسمي مع كي نت (KNET) و Apple Pay والفيزا (عبر ماي فاتورة أو تاب)",
        "تقسيم آلي لمحافظات ومناطق الكويت الستة لحساب رسوم التوصيل",
        "دعم البيع بالدينار الكويتي (KWD) وتعدد العملات لدول الخليج",
        "تهيئة سيو شاملة لصفحات المنتجات والأقسام لتصدر جوجل الكويت",
        "ربط بيكسل إنستجرام، سناب شات، تيك توك، و Google Analytics 4",
        "إصدار فواتير تلقائية + دعم فني واستشارات تقنية متواصلة"
      ],
      cta: "ابدأ متجرك في الكويت الآن"
    },
    {
      name: "باقة البرمجة الخاصة والـ SEO (Next.js Kuwait Elite)",
      badge: "للصدارة المطلقة والأداء الخارق",
      featured: false,
      desc: "الحل الهندسي الأقوى للشركات الكبرى والمنصات الطموحة في الكويت التي تريد موقعاً خارق السرعة بـ Next.js مع خطة تصدر جوجل.",
      features: [
        "برمجة خاصة بالكامل باستخدام Next.js 15 & Tailwind CSS",
        "أداء قياسي (99/100) على مؤشرات Google Core Web Vitals",
        "بنية سيو تقنية متقدمة جداً (SSR, Dynamic Schema, XML Sitemaps)",
        "حماية سيبرانية قصوى واستقرار تام تحت ضغط الحملات الإعلانية الكبرى",
        "تصميم واجهات حصرية تفاعلية تتفوق على كافة المنافسين في الكويت",
        "دعم ثنائي اللغة (عربي / إنجليزي) ببنية برمجية عالمية",
        "كتابة محتوى تسويقي متوافق مع السيو للصفحات الأساسية",
        "أولوية قصوى في الدعم الفني والتطوير المستقبلي للمنصة"
      ],
      cta: "احجز استشارة البرمجة الخاصة"
    }
  ];

  const kuwaitFaqs = FAQS;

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
                <span>حلول رقمية متكاملة للشركات والمبادرين في دولة الكويت</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.25] mb-6">
                أفضل <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">شركة تصميم مواقع الكترونية في الكويت</span> تصنع نجاحك
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                نبتكر للشركات، العيادات، البراندات، والمطاعم في <strong className="text-slate-900">الكويت (العاصمة، شرق، حولي، السالمية، الفروانية، الجهراء، والأحمدي)</strong> مواقع إلكترونية ومتاجر رقمية فائقة السرعة والأمان بأحدث تقنيات <strong className="text-emerald-700">Next.js و WordPress</strong>. متكاملة بالكامل مع بوابات الدفع الكويتية (<strong className="text-slate-900">كي نت KNET، ماي فاتورة، تاب، و Apple Pay</strong>) ومؤسسة هندسياً لتصدر نتائج جوجل <strong className="text-emerald-700">SEO</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "سرعة تحميل 99% على الجوال وشبكات الـ 5G بالكويت",
                  "ربط رسمي ومباشر مع كي نت KNET، ماي فاتورة، وتاب",
                  "تأسيس سيو محلي (Kuwait SEO) لتصدر بحث جوجل الكويت",
                  "تصميم UI/UX فاخر يناسب ذوق وتطلعات السوق الكويتي"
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
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن تصميم موقع إلكتروني في الكويت")}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title="تواصل عبر واتساب لتصميم موقعك في الكويت"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>تحدث معنا الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم المواقع في الكويت"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف باقات الكويت</span>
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
                    kuwait-web-design.mp4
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
                    title="شركة تصميم مواقع الكترونية في الكويت"
                  />
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      متوافق 100% مع كي نت KNET والسوق الكويتي
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً، أرغب في عرض سعر لتصميم موقع إلكتروني في الكويت")}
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
            {kuwaitStats.map((stat, idx) => (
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
              فهم عميق لطبيعة السوق الكويتي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا نحن الخيار الأول كأفضل <span className="text-emerald-600">شركة تصميم مواقع بالكويت</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              السوق الكويتي من أكثر الأسواق الخليجية قوة شرائية واعتماداً على التكنولوجيا والتسوق عبر الجوال. لكي تنجح شركتك أو مشروعك في الكويت، تحتاج إلى موقع إلكتروني يجمع بين الفخامة البصرية، السرعة الفائقة، وسهولة الدفع عبر KNET:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="bg-[#f5f7f5] p-5 md:p-8 rounded-3xl border-4 border-emerald-500 shadow-xl">
                <div className="bg-slate-900 text-white p-6 rounded-2xl border-2 border-emerald-400 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaCreditCard className="w-8 h-8 text-emerald-400" />
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      جاهزية كاملة لمنظومة الدفع والتوصيل بالكويت
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    نسلمك موقعك أو متجرك مربوطاً وجاهزاً لاستقبال المدفوعات بالدينار الكويتي (KWD) وعملات الخليج مع كافة المزودين المعتمدين في الكويت:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "كي نت KNET",
                      "MyFatoorah ماي فاتورة",
                      "Tap Payments تاب",
                      "Upayments يو بيمنتس",
                      "Apple Pay",
                      "خدمة ومض Wamd",
                      "مشكور Mashkor",
                      "أرمادا Armada",
                      "بوستا بلس Posta Plus"
                    ].map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3 py-1.5 rounded-xl text-xs font-black"
                      >
                        ✓ {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-5 rounded-2xl border-2 border-emerald-200">
                  <div>
                    <h4 className="font-black text-slate-900 text-base md:text-lg">
                      استشارة تقنية وتسويقية مجانية لمشروعك
                    </h4>
                    <p className="text-xs md:text-sm text-slate-600 font-bold">
                      تحدث معنا مباشرة لنرسم خطة إطلاق موقعك في الكويت.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أرغب في استشارة مجانية لتصميم موقع في الكويت مع ربط كي نت")}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title="استشارة مجانية عبر واتساب"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs md:text-sm px-6 py-3.5 rounded-xl whitespace-nowrap transition-colors flex items-center gap-2 shadow-md"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>تواصل عبر واتساب</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  icon: <FaBolt className="w-6 h-6 text-emerald-600" />,
                  title: "سرعة خارقة تضاعف نتائج حملاتك على إنستجرام وسناب",
                  desc: "الجمهور في الكويت يتفاعل بكثافة مع إعلانات السوشيال ميديا؛ لذا نبني موقعك بتقنية Next.js ليفتح في أقل من ثانية فور نقر العميل على الإعلان، مما يمنع تسرب الزوار."
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-emerald-600" />,
                  title: "تأسيس سيو محلي (Kuwait SEO) لتصدر بحث جوجل الكويت",
                  desc: "نهيئ الموقع بالكلمات المفتاحية والأكواد الجغرافية لدولة الكويت ومحافظاتها، ليتصدر موقعك النتائج الأولى عندما يبحث العملاء في جوجل عن خدماتك أو منتجاتك."
                },
                {
                  icon: <FaMobileAlt className="w-6 h-6 text-emerald-600" />,
                  title: "تصميم Mobile-First يناسب مستخدمي الآيفون والأندرويد بالكويت",
                  desc: "نصمم واجهات تفاعلية أنيقة وسهلة الاستخدام بيد واحدة على الجوال، مع أزرار واضحة للشراء السريع أو التواصل المباشر عبر الواتساب."
                },
                {
                  icon: <FaLock className="w-6 h-6 text-emerald-600" />,
                  title: "حماية سيبرانية مشددة وملكية كاملة 100% للموقع",
                  desc: "نؤمن موقعك بشهادات SSL وجدران حماية متقدمة مع نسخ احتياطي دوري، ونسلمك ملكية كاملة للدومين والاستضافة ولوحة التحكم دون أي قيود."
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
              حلول برمجية وتصميمية متكاملة في الكويت
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا في <span className="text-emerald-600">تصميم وبرمجة المواقع بالكويت</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نلبي كافة الاحتياجات الرقمية للشركات، المبادرين، العيادات، والمطاعم في دولة الكويت بأعلى معايير الجودة العالمية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kuwaitServices.map((srv, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب خدمة (${srv.title}) في الكويت`)}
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
              تغطية شاملة لكافة محافظات ومناطق دولة الكويت
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              نخدم عملاءنا في <span className="text-emerald-400">العاصمة، حولي، الفروانية، الجهراء، والأحمدي</span>
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              نمتلك خبرة دقيقة في الأنشطة التجارية بكل محافظة ومنطقة في الكويت، ونهيئ موقعك ليتصدر البحث المحلي في مناطق عملك:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
            {kuwaitGovernorates.map((gov, idx) => (
              <button
                key={idx}
                onClick={() => setActiveGov(idx)}
                className={`p-4 rounded-2xl font-black text-xs md:text-sm transition-all border-2 text-right flex flex-col justify-between ${
                  activeGov === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">🇰🇼 دولة الكويت</span>
                <span>{gov.govName}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGov}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                    {kuwaitGovernorates[activeGov].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {kuwaitGovernorates[activeGov].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {kuwaitGovernorates[activeGov].description}
                  </p>

                  <div className="bg-slate-900/90 border border-emerald-500/40 p-4 rounded-2xl mb-6">
                    <span className="text-emerald-400 font-black text-sm block mb-1">
                      أبرز القطاعات التي نطورها في هذه المحافظة:
                    </span>
                    <p className="text-slate-300 font-bold text-sm md:text-base">
                      {kuwaitGovernorates[activeGov].focusSectors}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-black text-slate-400 block mb-2">
                      أبرز المناطق المستهدفة في السيو المحلي (Local SEO):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {kuwaitGovernorates[activeGov].areas.map((area, aIdx) => (
                        <span
                          key={aIdx}
                          className="bg-slate-900 text-emerald-300 border border-emerald-500/50 px-3 py-1.5 rounded-xl text-xs font-black"
                        >
                          📍 {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaMapMarkerAlt className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    هل نشاطك في هذه المحافظة بالكويت؟
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    احصل على خطة عمل مجانية وعرض سعر مخصص لتصميم موقعك وتصدر نتائج البحث في مناطق الكويت المستهدفة.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، نشاطي في (${kuwaitGovernorates[activeGov].govName}) بالكويت وأريد تصميم موقع إلكتروني`)}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    title="اطلب استشارة لمحافظتك في الكويت"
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
              أداة التوصية الذكية للمشاريع الكويتية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              ما هو هدفك الرئيسي من <span className="text-emerald-600">تصميم الموقع في الكويت</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الهدف الأقرب لمشروعك في الكويت لنعرض لك التوصية البرمجية والتسويقية المثالية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {kuwaitGoals.map((item, idx) => (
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
              التوصية الهندسية المقترحة لمشروعك في الكويت:
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {kuwaitGoals[activeGoal].recommendedSolution}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-6">
              {kuwaitGoals[activeGoal].whyThisWorks}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {kuwaitGoals[activeGoal].keyDeliverables.map((del, dIdx) => (
                <div key={dIdx} className="bg-white p-4 rounded-xl border border-emerald-300 flex items-center gap-3">
                  <FaCheckDouble className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-xs md:text-sm">{del}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، هدفي هو: (${kuwaitGoals[activeGoal].goalTitle}) وأرغب في البدء بتصميم الموقع في الكويت`)}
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
              التقنيات التي نعتمدها لبناء موقعك في <span className="text-emerald-600">الكويت</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نختار لك التقنية البرمجية التي تضمن أعلى سرعة، أمان، وتوافق مع كي نت ومحركات البحث في السوق الكويتي:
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
                  المشاريع الأنسب لهذه التقنية في الكويت:
                </span>
                <p className="font-bold text-sm md:text-base">
                  {techStackDetails[activeTech].idealFor}
                </p>
              </div>
              <a
                href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم موقع في الكويت باستخدام (${techStackDetails[activeTech].title})`)}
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
              تخصيص كامل يناسب طبيعة عملك بالكويت
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              حلول مصممة لأهم <span className="text-emerald-600">القطاعات التجارية في الكويت</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر قطاعك التجاري في الكويت لتستعرض الخصائص والمميزات التي سنبرمجها خصيصاً لموقعك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {kuwaitSectors.map((sec, idx) => (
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
                {kuwaitSectors[activeSector].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {kuwaitSectors[activeSector].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                أبرز الخصائص التي نوفرها لهذا القطاع في الكويت:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {kuwaitSectors[activeSector].deliverables.map((del, i) => (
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
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في قطاع (${kuwaitSectors[activeSector].name}) بالكويت وأريد تصميم موقع احترافي`)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title="اطلب عرض سعر لقطاعك في الكويت"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب نموذجاً وعرض سعر لقطاعك بالكويت</span>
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
              معايير هندسية وتسويقية واضحة تجعل موقعك أداة مبيعات قوية في السوق الكويتي:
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
              مراحل بناء موقعك في <span className="text-emerald-600">الكويت</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نحول فكرتك إلى منصة رقمية متصدرة في الكويت عبر 6 خطوات هندسية مدروسة:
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
              استثمار ذكي لنمو أعمالك في الكويت
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم المواقع الإلكترونية في الكويت</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              باقات شاملة ومرنة تناسب المبادرين، الشركات، العيادات، والمتاجر في دولة الكويت:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {kuwaitPackages.map((pkg, idx) => (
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
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في طلب (${pkg.name}) في الكويت`)}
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
            دليلك الشامل لاختيار أفضل شركة تصميم مواقع الكترونية في الكويت (2026)
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              تُعد <strong className="text-slate-900">دولة الكويت</strong> من أكثر الأسواق العربية والخليجية نضجاً في التجارة الإلكترونية والخدمات الرقمية. سواء كنت تمتلك شركة مقاولات في العاصمة، أو عيادة طبية في السالمية والجابرية، أو مطعماً وبراند عطور وأزياء يستهدف كافة محافظات الكويت، فإن امتلاك موقع إلكتروني احترافي لم يعد مجرد واجهة تكميلية، بل هو المركز الرئيسي للمبيعات وبناء الثقة. لذلك فإن اختيار <strong className="text-emerald-700">شركة تصميم مواقع الكترونية في الكويت</strong> تجمع بين قوة الكود البرمجي والخبرة التسويقية هو مفتاح تفوقك.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. أهمية الدفع عبر كي نت (KNET) وسرعة الموقع للمستهلك الكويتي
            </h3>
            <p>
              يتميز المتسوق الكويتي بوعيه العالي وتفضيله الواضح لإتمام المدفوعات عبر بوابة <strong className="text-slate-900">كي نت (KNET)</strong> و Apple Pay. عندما يضغط العميل في الكويت على إعلانك في إنستجرام أو سناب شات، فإنه يتوقع موقعاً يفتح في أقل من ثانية واحدة، وخطوة دفع سلسة تقوده مباشرة إلى صفحة KNET. المواقع التي نبرمجها بتقنية <strong className="text-emerald-700">Next.js</strong> أو ووردبريس المطور توفر هذه التجربة الفورية مما يضاعف مبيعاتك ويمنع ترك سلة الشراء.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. كيف يمنحك السيو المحلي (Kuwait SEO) صدارة مجانية في جوجل؟
            </h3>
            <p>
              يبحث الآلاف يومياً في محرك بحث جوجل الكويت عن خدمات ومنتجات محلية مثل (أفضل عيادة أسنان في حولي، شركة مقاولات في الكويت، مكتب محاماة في شرق، تصميم داخلي الكويت). من خلال تأسيس موقعك ببنية سيو تقنية سليمة، وضبط وسوم الميتا، والعناوين، وأكواد الـ Schema الجغرافية لدولة الكويت، يتصدر موقعك هذه الكلمات الشرائية ويجلب لك عملاء مستمرين دون تكاليف إعلانية.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. التحول من البيع التقليدي عبر الواتساب وإنستجرام إلى الأتمتة الكاملة
            </h3>
            <p>
              يعاني الكثير من المبادرين وأصحاب المتاجر في الكويت من ضياع الوقت والطلبات بسبب الاعتماد اليدوي على رسائل الدايركت والواتساب. عبر بناء موقع أو متجر إلكتروني متكامل مرتبط بالمخزون، وبوابات الدفع (<strong className="text-slate-900">MyFatoorah / Tap / Upayments</strong>)، وشركات التوصيل المحلية، يتحول مشروعك إلى منظومة بيع آلية تعمل على مدار 24 ساعة وتصدر الفواتير وتستقبل الطلبات حتى أثناء نومك.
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
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم المواقع في الكويت</span>
            </h2>
          </div>

          <div className="space-y-4">
            {kuwaitFaqs.map((faq, idx) => (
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
            هل أنت مستعد لإطلاق موقعك الإلكتروني وتصدر السوق الكويتي؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على استشارة مجانية شاملة وعرض سعر مخصص لتصميم وبرمجة موقعك أو متجرك الإلكتروني في الكويت مع ربط KNET وتأسيس الـ SEO.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم موقعي الإلكتروني في الكويت")}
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