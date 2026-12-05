"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import FloatingSocials from "../../../components/FloatingSocials";
import LazyVideo from "../../../components/LazyVideo";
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
  FaTools,
  FaStethoscope,
  FaGraduationCap,
  FaBriefcase,
  FaFilter,
  FaMagnet,
  FaPercentage,
  FaChartPie
} from "react-icons/fa";

export default function LandingPagesServiceClient() {
  // =====================================================================
  // حالات التفاعل (States) داخل صفحة خدمة تصميم صفحات الهبوط
  // =====================================================================
  const [activePlatformTab, setActivePlatformTab] = useState<number>(0);
  const [activeAnatomyTab, setActiveAnatomyTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeTrackingTab, setActiveTrackingTab] = useState<number>(0);
  const [activeLeakTab, setActiveLeakTab] = useState<number>(0);
  const [activeGoal, setActiveGoal] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // حالات حاسبة العائد على الإعلانات (ROAS & Conversion Simulator)
  const [calcVisitors, setCalcVisitors] = useState<number>(1);
  const [calcOrderValue, setCalcOrderValue] = useState<number>(1);
  const [calcPageType, setCalcPageType] = useState<number>(0);
  const [calcTechChoice, setCalcTechChoice] = useState<number>(0);

  // إعدادات رقم الواتساب للـ Call To Action
  const whatsappNumber = "2010120347946";
  const displayPhone = "010120347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  // =====================================================================
  // 1. الإحصائيات والأرقام القياسية لصفحات الهبوط لدينا
  // =====================================================================
  const landingStats = [
    {
      number: "+380%",
      label: "زيادة في معدل التحويل (CRO)",
      desc: "تحويل النقرات الإعلانية إلى مبيعات وعملاء محتملين فعليين",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "< 0.8s",
      label: "سرعة فتح الصفحة على الجوال",
      desc: "منع ارتداد الزوار القادمين من إعلانات سناب وتيك توك وجوجل",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "100%",
      label: "دقة تتبع البيكسلات (CAPI & GTM)",
      desc: "ربط متكامل لتدريب خوارزميات المنصات الإعلانية وخفض التكلفة",
      icon: <FaBullseye className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "-45%",
      label: "انخفاض في تكلفة العميل (CPA)",
      desc: "رفع نقاط الجودة (Quality Score) في الإعلانات ومضاعفة الأرباح",
      icon: <FaPercentage className="w-8 h-8 text-emerald-400" />
    }
  ];

  // =====================================================================
  // 2. أنواع صفحات الهبوط التي نصممها ونبرمجها (6 أنواع متخصصة)
  // =====================================================================
  const landingPageTypes = [
    {
      icon: <FaMagnet className="w-9 h-9" />,
      title: "صفحات توليد العملاء المحتملين (Lead Generation Pages)",
      badge: "للعقارات، العيادات، والشركات",
      description:
        "مصممة خصيصاً لالتقاط بيانات العملاء المهتمين (الاسم، رقم الجوال، الخدمة المطلوبة) بأقل مقاومة ممكنة، وإرسالها فوراً إلى الواتساب أو نظام الـ CRM الخاص بفريق المبيعات.",
      features: [
        "نماذج تسجيل ذكية ومختصرة ترفع نسبة التسجيل إلى أقصى حد",
        "ربط فوري مع WhatsApp API و Bitrix24 و HubSpot و Google Sheets",
        "عناصر ثقة وشهادات عملاء تحفز الزائر على ترك رقم هاتفه بثقة",
        "تحقق ذكي من صحة أرقام الجوال لمنع الطلبات الوهمية"
      ]
    },
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "صفحات البيع المباشر للمنتجات (Direct Sales & COD Pages)",
      badge: "للتجارة الإلكترونية والبراندات",
      description:
        "صفحة هبوط مخصصة لبيع منتج واحد أو عرض ترويجي (Bundle Offer) في خطوة واحدة فقط دون تعقيدات سلة الشراء التقليدية، مما يضاعف المبيعات الفورية.",
      features: [
        "نموذج طلب سريع داخل نفس الصفحة (One-Step Checkout)",
        "عروض الكميات الذكية (اشترِ 2 واحصل على خصم) لرفع قيمة الطلب",
        "دعم الدفع عند الاستلام (COD) أو الدفع الإلكتروني والتقسيط",
        "ربط أوتوماتيكي مع شركات الشحن لإصدار البوالص فوراً"
      ]
    },
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: "صفحات إطلاق المشاريع العقارية (Real Estate Launch Pages)",
      badge: "لسوق عقارات الخليج ومصر",
      description:
        "صفحات فاخرة مخصصة للمطورين والوسطاء العقاريين لتسويق مشاريع البيع على الخارطة (Off-Plan) والكمبوندات، مصممة لاقتناص المستثمرين ذوي الملاءة المالية العالية.",
      features: [
        "استعراض تفاعلي للمخططات، المساحات، وخطط السداد والأسعار",
        "نموذج تحميل البروشور (Brochure PDF) مقابل تسجيل رقم المستثمر",
        "حاسبة أقساط وعائد استثماري (ROI) مدمجة داخل الصفحة",
        "دعم تعدد اللغات (عربي / إنجليزي) لاستهداف المستثمرين الدوليين"
      ]
    },
    {
      icon: <FaStethoscope className="w-9 h-9" />,
      title: "صفحات حجز مواعيد وعروض العيادات (Medical Offer Pages)",
      badge: "لعيادات الأسنان، التجميل، والطب",
      description:
        "نحول عروض عيادتك الموسمية إلى حجوزات مؤكدة عبر صفحات هبوط طبية تبرز كفاءة الأطباء، نتائج الحالات، وتتيح للمريض حجز العرض في ثوانٍ.",
      features: [
        "معرض نتائج (قبل وبعد) تفاعلي وفيديوهات تجارب المراجعين",
        "عداد تنازلي للعروض الحصرية لتحفيز قرار الحجز السريع",
        "حجز موعد مرتبط مباشرة بالواتساب واستقبال العيادة",
        "توافق تام مع سياسات إعلانات جوجل وميتا وسناب شات الطبية"
      ]
    },
    {
      icon: <FaGraduationCap className="w-9 h-9" />,
      title: "صفحات بيع الكورسات والندوات والفعاليات (Webinar & Course Pages)",
      badge: "للمدربين، الأكاديميات، والمؤتمرات",
      description:
        "صفحات إقناعية طويلة (Long-Form Sales Pages) مبنية بمنهجية القصص التسويقية لبيع الدورات التدريبية، الاستشارات، أو التسجيل في الندوات والمؤتمرات.",
      features: [
        "عرض تفصيلي لمحاور الدورة، المدرب، والمهارات المكتسبة",
        "فيديو تعريفي (VSL - Video Sales Letter) مدمج بأعلى سرعة",
        "بوابة دفع فورية للاشتراك وتفعيل الحساب تلقائياً",
        "قسم أسئلة شائعة وضمان استرداد يعالج كافة اعتراضات المشترك"
      ]
    },
    {
      icon: <FaMobileAlt className="w-9 h-9" />,
      title: "صفحات تحميل التطبيقات والبرمجيات (App & SaaS Landing Pages)",
      badge: "لشركات التقنية وتطبيقات الجوال",
      description:
        "واجهات عصرية تفاعلية لاستعراض مميزات تطبيق الجوال (iOS & Android) أو منصة الـ SaaS، مصممة لزيادة عدد التحميلات والاشتراكات المجانية والمدفوعة.",
      features: [
        "عرض حي لشاشات التطبيق ومميزاته بحركات انسيابية (Framer Motion)",
        "أزرار تحميل ذكية تتعرف على نوع جهاز الزائر (App Store / Google Play)",
        "جداول مقارنة باقات الاشتراك الشهرية والسنوية بوضوح",
        "سرعة أداء 99% تعكس القوة التكنولوجية لشركتك"
      ]
    }
  ];

  // =====================================================================
  // 3. تخصيص صفحات الهبوط حسب المنصة الإعلانية (Ad Platform Optimization)
  // =====================================================================
  const adPlatforms = [
    {
      platformName: "حملات جوجل الإعلانية (Google Search & YouTube Ads)",
      badge: "رفع Quality Score وخفض تكلفة النقرة CPC",
      title: "صفحات هبوط متوافقة 100% مع خوارزميات Google Ads",
      description:
        "العميل القادم من بحث جوجل لديه نية شراء فورية ويبحث عن إجابة مباشرة. نصمم صفحات هبوط تحقق تطابقاً تاماً مع الكلمات المفتاحية الإعلانية (Message Match) وتفتح في أقل من ثانية، مما يرفع تقييم الجودة (Quality Score) إلى 10/10 ويخفض تكلفة النقرة الإعلانية عليك بشكل كبير.",
      optimizations: [
        "سرعة تحميل 99% على مؤشرات Google Core Web Vitals",
        "تطابق العناوين الرئيسية H1 مع نصوص إعلانات البحث لزيادة التحويل",
        "أزرار اتصال هاتفي مباشر وواتساب واضحة في أعلى الصفحة (Above the Fold)",
        "إعداد تتبع التحويلات المحسن (Google Ads Enhanced Conversions)"
      ],
      targetMarkets: "مثالي للشركات الخدمية، العقارات، العيادات، الصيانة، والمقاولات في مصر والخليج."
    },
    {
      platformName: "حملات سناب شات وتيك توك (Snapchat & TikTok Ads)",
      badge: "مصممة للتصفح العمودي السريع عبر الجوال",
      title: "صفحات هبوط خاطفة تناسب جمهور سناب شات وتيك توك في الخليج ومصر",
      description:
        "مستخدم سناب شات وتيك توك يتصفح بسرعة فائقة عبر شاشة الجوال الكاملة (In-App Browser). إذا لم تفتح الصفحة في جزء من الثانية وتجذبه بصرياً في أول 3 ثوانٍ سيغادر فوراً. نبني صفحات Mobile-First خفيفة جداً بتصميم بصري خاطف ونموذج طلب لا يستغرق سوى 5 ثوانٍ.",
      optimizations: [
        "تهيئة خاصة للعمل بسلاسة داخل متصفح التطبيق (Snap & TikTok WebView)",
        "استخدام فيديوهات قصيرة وصور تفاعلية عالية الإقناع بدون إبطاء الصفحة",
        "نموذج طلب مدمج (One-Click Order) يدعم Apple Pay، مدى، والدفع عند الاستلام",
        "ربط متقدم لـ Snap Pixel & TikTok Events API لتتبع المبيعات بدقة"
      ],
      targetMarkets: "مثالي للمتاجر الإلكترونية، العطور، الأزياء، عروض العيادات، والمطاعم في السعودية والكويت والإمارات."
    },
    {
      platformName: "حملات ميتا (Facebook & Instagram Ads)",
      badge: "بناء الإقناع المتدرج ورفع الـ ROAS",
      title: "صفحات هبوط بيعية تضاعف أرباح حملات فيسبوك وإنستجرام",
      description:
        "الزائر القادم من فيسبوك وإنستجرام يحتاج إلى بناء ثقة وإقناع متدرج بالمنتج أو الخدمة. نصمم صفحات هبوط تروي قصة العرض، تعرض المشكلة والحل، تبرز آراء العملاء السابقين، وتقود الزائر خطوة بخطوة نحو الشراء مع ربط برمجي كامل لـ Meta Conversion API.",
      optimizations: [
        "هيكلة بيعية متكاملة (العرض المغري، المميزات، الضمان، وآراء العملاء)",
        "ربط Server-Side عبر Meta Conversion API لتخطي حظر التتبع في الآيفون (iOS 14+)",
        "عروض التوفير والكميات لرفع متوسط قيمة الطلب (Average Order Value)",
        "إعادة استهداف ذكية (Retargeting Ready) لمن لم يكملوا الطلب"
      ],
      targetMarkets: "مثالي للبراندات، الكورسات، العقارات، والخدمات الطبية والتجارية في مصر والوطن العربي."
    },
    {
      platformName: "حملات لينكد إن والشركات (LinkedIn & B2B Campaigns)",
      badge: "مخاطبة صناع القرار والمديرين التنفيذيين",
      title: "صفحات هبوط مؤسسية رصينة لاستقطاب عقود الشركات (B2B Leads)",
      description:
        "عندما تستهدف مديري الشركات والمستثمرين عبر LinkedIn أو حملات الـ B2B، فإنهم يبحثون عن الاحترافية، الأرقام الدقيقة، ودراسات الحالة. نصمم صفحات هبوط رسمية ثنائية اللغة تقدم قيمة حقيقية (مثل تحميل دراسة، طلب عرض فني، أو حجز اجتماع استشاري).",
      optimizations: [
        "تصميم مؤسسي فاخر يعكس الموثوقية والخبرة التقنية أو الاستشارية",
        "نماذج طلب تسعير (RFQ) وحجز اجتماعات مرتبطة بـ Calendly والـ CRM",
        "عرض أبرز عملاء الشركة، الشهادات الدولية، وأرقام النجاح المحققة",
        "ربط LinkedIn Insight Tag وتتبع التحويلات المؤسسية بدقة"
      ],
      targetMarkets: "مثالي لشركات البرمجيات، المصانع، تأسيس الأعمال، المكاتب الهندسية، والاستشارات في دبي والرياض والقاهرة."
    }
  ];

  // =====================================================================
  // 4. التشريح الهندسي والنفسي لصفحة الهبوط عالية التحويل (Anatomy of LP)
  // =====================================================================
  const anatomyLayers = [
    {
      layerNum: "الطبقة 01",
      layerName: "منطقة الخطف البصري والوعد البيعي (The Hero & Value Proposition)",
      desc: "أول ما يراه الزائر خلال 3 ثوانٍ دون تحريك الشاشة (Above the Fold). نصيغ عنواناً رئيسياً يخاطب رغبة العميل مباشرة، مع فيديو أو صورة احترافية للعرض، وزر إجراء واضح (CTA) يظهر القيمة الفورية.",
      keyElements: [
        "عنوان بيعي قوي يركز على النتيجة والمنفعة التي سيحصل عليها العميل",
        "عرض مرئي واضح للمنتج أو الخدمة (فيديو سريع أو تصميم ثلاثي الأبعاد)",
        "شارات ثقة سريعة (عدد العملاء، التقييم، ضمان الجودة)",
        "زر Call To Action بارز بلون متباين يجذب العين فوراً"
      ]
    },
    {
      layerNum: "الطبقة 02",
      layerName: "تأطير المشكلة وتقديم الحل الفريد (Problem Agitation & Solution)",
      desc: "نخاطب نقاط الألم التي يعاني منها العميل بطريقة نفسية ذكية تجعله يشعر أن هذه الصفحة كُتبت خصيصاً له، ثم نقدم منتجك أو خدمتك كحل وحيد ومثالي ينهي هذه المعاناة.",
      keyElements: [
        "تحديد دقيق للمشاكل التي يواجهها العميل مع الحلول التقليدية",
        "تحويل المميزات التقنية إلى فوائد حياتية ومالية ملموسة للعميل",
        "مقارنة بصرية توضح الفرق قبل وبعد استخدام منتجك أو خدمتك",
        "أسلوب كتابة إقناعي (Copywriting) يحافظ على تشويق القارئ"
      ]
    },
    {
      layerNum: "الطبقة 03",
      layerName: "الإثبات الاجتماعي وبناء الثقة المطلقة (Social Proof & Authority)",
      desc: "العميل لا يشتري إلا عندما يرى تجارب ناجحة لغيره. نصمم قسماً قوياً يعرض تقييمات العملاء، فيديوهات الآراء، أرقام الإنجازات، والتراخيص الرسمية التي تزيل أي شك أو تردد.",
      keyElements: [
        "تقييمات حقيقية موثقة بالصور أو الفيديو أو لقطات محادثات الواتساب",
        "شعارات الشركات والجهات التي تعاملت معك أو شهادات الاعتماد",
        "عرض نتائج حقيقية بالأرقام (قبل وبعد، أو نسب نمو محققة)",
        "إبراز الضمان الذهبي (ضمان استرجاع أو ضمان جودة) لقتل الخوف من الشراء"
      ]
    },
    {
      layerNum: "الطبقة 04",
      layerName: "العرض الذي لا يقاوم ومنطقة الحسم (Irresistible Offer & Frictionless Form)",
      desc: "نقدم العرض السعري أو الباقة بطريقة تجعل قيمتها تفوق سعرها بكثير، مع إضافة عنصر الندرة والاستعجال، وتصميم نموذج طلب أو حجز فائق السهولة والسرعة.",
      keyElements: [
        "توضيح القيمة الكاملة للعرض والهدايا الإضافية (Bonuses) المجانية",
        "نموذج تسجيل أو شراء مختصر جداً (3 حقول فقط) لتقليل الجهد",
        "شريط سفلي عائم (Sticky Mobile CTA) يرافق الزائر أثناء التصفح على الجوال",
        "قسم أسئلة شائعة ذكي يجيب على آخر الاعتراضات قبل الضغط على زر الطلب"
      ]
    }
  ];

  // =====================================================================
  // 5. بيانات محاكي العائد والمبيعات التفاعلي (ROAS Simulator)
  // =====================================================================
  const visitorOptions = [
    { label: "5,000 زائر شهرياً من الإعلانات", count: 5000 },
    { label: "15,000 زائر شهرياً من الإعلانات", count: 15000 },
    { label: "30,000 زائر شهرياً من الإعلانات", count: 30000 },
    { label: "50,000+ زائر شهرياً من الإعلانات", count: 50000 }
  ];

  const orderValueOptions = [
    { label: "منتج / خدمة اقتصادية", avgDesc: "مبيعات سريعة بحجم طلبات يومي كبير" },
    { label: "خدمة متوسطة / عيادة / كورس", avgDesc: "توازن ممتاز بين عدد العملاء وقيمة العائد" },
    { label: "عقارات / مقاولات / عقود شركات B2B", avgDesc: "صفقات كبرى عالية الربحية من كل عميل مسجل" }
  ];

  const pageTypeOptions = [
    { label: "صفحة توليد عملاء واتصالات (Lead Gen)", oldConv: "1.2%", newConv: "4.8%" },
    { label: "صفحة بيع مباشر للمنتجات (Direct E-Commerce)", oldConv: "0.9%", newConv: "3.6%" },
    { label: "صفحة حجز مواعيد واستشارات (Booking LP)", oldConv: "1.5%", newConv: "5.5%" }
  ];

  const techChoiceOptions = [
    { label: "برمجة خاصة خارقة السرعة Next.js 15", speed: "0.6 ثانية (أداء 99%)" },
    { label: "ووردبريس / شوبيفاي مخصص ومسرع هندسياً", speed: "1.2 ثانية (أداء 95%)" }
  ];

  // حساب الأرقام التقديرية في المحاكي
  const currentVisitors = visitorOptions[calcVisitors].count;
  const oldLeadsCount = Math.round(currentVisitors * 0.012);
  const newLeadsCount = Math.round(currentVisitors * 0.045);

  // =====================================================================
  // 6. منظومة التتبع الإعلاني والربط التقني (Tracking & CRM Matrix)
  // =====================================================================
  const trackingEcosystem = [
    {
      tabName: "التتبع من السيرفر (Server-Side Tracking & CAPI)",
      title: "تخطَّ قيود الخصوصية وحظر الإعلانات مع التتبع الدقيق 100%",
      desc: "بسبب تحديثات iOS 14+ ومتصفحات الهواتف، يفقد البكسل العادي (Browser Pixel) أكثر من 35% من بيانات المشترين. نحن نقوم بإعداد التتبع عبر السيرفر (Conversion API) لترسل صفحة الهبوط بيانات كل عميل بدقة متناهية إلى ميتا، تيك توك، سناب شات، وجوجل.",
      systems: [
        "Meta Conversion API (CAPI) لفيسبوك وإنستجرام",
        "TikTok Events API لتتبع مبيعات تيك توك بدقة",
        "Snapchat Conversions API لحملات الخليج",
        "Google Tag Manager (Server & Web Containers)",
        "Google Ads Enhanced Conversions (تتبع القيمة والهاتف)",
        "Google Analytics 4 (GA4 Custom Funnel Events)"
      ]
    },
    {
      tabName: "الأتمتة والربط مع الـ CRM والواتساب",
      title: "استلم بيانات العميل في ثانية واحدة على جوالك ونظام مبيعاتك",
      desc: "بمجرد أن يضغط الزائر على زر التسجيل في صفحة الهبوط، يتم إرسال بياناته تلقائياً في نفس اللحظة إلى فريق المبيعات عبر الواتساب، البريد الإلكتروني، ونظام الـ CRM أو شيت جوجل، مع إمكانية إرسال رسالة ترحيب آلية للعميل.",
      systems: [
        "ربط فوري مع WhatsApp Business API",
        "مزامنة لحظية مع Google Sheets لفريق التلي سيلز",
        "ربط مباشر مع Bitrix24 & HubSpot & Zoho CRM",
        "إشعارات فورية عبر Telegram أو البريد الإلكتروني للمبيعات",
        "توزيع آلي للعملاء (Lead Routing) على مندوبي المبيعات",
        "ربط عبر Zapier & Make.com مع أكثر من 5000 تطبيق"
      ]
    },
    {
      tabName: "بوابات الدفع السريع وشركات الشحن",
      title: "حول صفحة الهبوط إلى ماكينة كاش فورية في مصر والخليج",
      desc: "إذا كانت صفحة الهبوط مخصصة للبيع المباشر أو حجز الاستشارات المدفوعة، نقوم بدمج بوابات الدفع المحلية والعالمية داخل نفس الصفحة ليتمكن العميل من الدفع في ثوانٍ دون مغادرة الصفحة.",
      systems: [
        "Apple Pay & Google Pay (الدفع بضغطة زر واحدة)",
        "مدى، تابي (Tabby)، وتمارا (Tamara) للسوق السعودي والإماراتي",
        "كي نت (KNET) عبر ماي فاتورة وتاب للسوق الكويتي",
        "Paymob، فودافون كاش، فوري، و ValU للسوق المصري",
        "Stripe & PayPal لتحصيل المدفوعات الدولية بالدولار",
        "ربط بوسطة، أرامكس، وسمسا لإصدار بوالص الشحن تلقائياً"
      ]
    }
  ];

  // =====================================================================
  // 7. تشخيص تسرب الميزانية الإعلانية وكيف نوقفه هندسياً
  // =====================================================================
  const adLeaks = [
    {
      leakTitle: "التسرب الأول: بطء فتح الصفحة داخل متصفح الإعلان (In-App Browser)",
      symptom: "تلاحظ في مدير الإعلانات وجود 1,000 نقرة على الرابط (Link Clicks)، ولكن عدد الذين شاهدوا الصفحة فعلياً (Landing Page Views) هو 400 فقط!",
      ourFix:
        "هذا يعني أن 60% من ميزانيتك الإعلانية تحترق لأن الصفحة ثقيلة وتستغرق أكثر من 4 ثوانٍ للفتح فيخرج الزائر. نحن نبرمج صفحة الهبوط بكود نقي وصور WebP وشبكة CDN لتفتح في 0.6 ثانية، مما يرفع وصول الزوار للصفحة إلى أكثر من 95%.",
      savedMetric: "استعادة أكثر من 50% من الزوار الضائعين بنفس ميزانيتك الحالية"
    },
    {
      leakTitle: "التسرب الثاني: تشتت الزائر وضعف الرسالة البيعية (Weak Copywriting)",
      symptom: "يدخل الزوار إلى الصفحة ويتصفحونها، لكنهم يخرجون دون الشراء أو ملء النموذج لأن العرض غير مقنع أو الصفحة مليئة بالمشتتات.",
      ourFix:
        "نلغي كافة القوائم والروابط الخارجية المشتتة، ونعيد كتابة المحتوى البيعي (Sales Copy) بأسلوب نفسي يركز على حل مشكلة العميل، إبراز القيمة، تقديم ضمان قوي، ووضع أزرار طلب واضحة ترافق الزائر أينما تحرك في الصفحة.",
      savedMetric: "مضاعفة معدل التحويل (Conversion Rate) من 1% إلى 4.5%+"
    },
    {
      leakTitle: "التسرب الثالث: تعقيد نموذج الطلب أو صعوبة خطوة الدفع",
      symptom: "يبدأ العميل في ملء النموذج أو يضيف المنتج للسلة، لكنه يتوقف ويغادر الصفحة قبل الضغط على زر الإرسال النهائي.",
      ourFix:
        "نصمم نماذج ذكية لا تطلب سوى البيانات الضرورية فقط (الاسم ورقم الجوال والمنطقة) مع تعبئة تلقائية وسلاسة تامة على كيبورد الجوال، أو نوفر زر طلب فوري عبر الواتساب لمن لا يحبون ملء النماذج.",
      savedMetric: "تقليل ترك النماذج والسلات المتروكة بنسبة تصل إلى 65%"
    },
    {
      leakTitle: "التسرب الرابع: غياب التتبع الدقيق للتحويلات (Broken Pixel Tracking)",
      symptom: "تحقق مبيعات أو رسائل، لكن الحملة الإعلانية لا تتعلم ولا تتحسن وتظل تكلفة العميل مرتفعة ومتذبذبة يومياً.",
      ourFix:
        "نضبط أحداث التتبع (Events: ViewContent, InitiateCheckout, Lead, Purchase) برمجياً عبر السيرفر (CAPI) و Google Tag Manager، لتغذية خوارزمية المنصة الإعلانية ببيانات المشترين الحقيقيين فتجلب لك آلاف العملاء المشابهين لهم.",
      savedMetric: "خفض تكلفة الاستحواذ على العميل (CPA) بنسبة 40%"
    }
  ];

  // =====================================================================
  // 8. حلول صفحات الهبوط حسب القطاع التجاري (Industries Tabs)
  // =====================================================================
  const industrySolutions = [
    {
      sectorName: "التطوير والوساطة العقارية",
      title: "صفحات هبوط عقارية تقتنص المستثمرين والمشترين الجادين",
      desc: "في أسواق العقارات التنافسية (دبي، الرياض، القاهرة الجديدة، الساحل الشمالي)، نصمم صفحات هبوط مخصصة لكل مشروع عقاري تستعرض الموقع، الماستر بلان، خطط الدفع، وتلتقط أرقام المستثمرين مباشرة إلى نظام الـ CRM.",
      deliverables: [
        "تصميم فاخر يعكس رقي المشروع العقاري مع معرض صور وفيديو",
        "نموذج ذكي لتحميل البروشور أو طلب استشارة عقارية مجانية",
        "فلتر سريع لاختيار نوع الوحدة (شقة، فيلا، مكتب) والميزانية",
        "ربط مباشر مع Bitrix24 / HubSpot والواتساب لفريق المبيعات"
      ]
    },
    {
      sectorName: "العيادات والمراكز الطبية والتجميل",
      title: "صفحات هبوط لعروض الأسنان، الجلدية، الليزر، والعمليات التجميلية",
      desc: "نحول العروض الطبية والتجميلية إلى مواعيد محجوزة بالكامل؛ عبر صفحات تبرز خبرة الأطباء، تعرض نتائج حقيقية، وتسهل حجز العرض أو الاستشارة بضغطة زر.",
      deliverables: [
        "استعراض جذاب لباقات وعروض العيادة مع عداد تنازلي للعرض",
        "قسم مخصص للتعريف بالكادر الطبي والأجهزة المعتمدة",
        "معرض حالات (قبل وبعد) وآراء المرضى لتعزيز الثقة الفورية",
        "نظام حجز موعد سريع مرتبط بالواتساب ومكتب استقبال العيادة"
      ]
    },
    {
      sectorName: "التجارة الإلكترونية والبراندات (E-Commerce)",
      title: "صفحات بيع المنتج الواحد وعروض الباقات (Product Sales Funnels)",
      desc: "بدلاً من إرسال الزائر لمتجر مليء بمئات المنتجات فيتشتت، نصمم صفحة هبوط بيعية مخصصة لمنتجك الرابح (Winning Product) تضاعف معدل الشراء وترفع قيمة السلة.",
      deliverables: [
        "شرح مصور ومقنع لفوائد المنتج وكيفية استخدامه ومميزاته",
        "عروض التوفير الذكية (اشترِ قطعتين بخصم 20% + شحن مجاني)",
        "نموذج طلب مباشر داخل نفس الصفحة دون الانتقال لصفحات متعددة",
        "ربط بوابات الدفع (مدى، تابي، تمارا، Paymob، KNET) وشركات الشحن"
      ]
    },
    {
      sectorName: "الشركات الخدمية والمقاولات والديكور",
      title: "صفحات هبوط لطلب المعاينات وعروض الأسعار (Service Lead-Gen)",
      desc: "سواء كنت شركة تشطيبات وديكور، شركة مقاولات، شركة تنظيف وصيانة، أو مكتب استشارات قانونية ومالية؛ نصمم لك صفحة هبوط تحول الباحثين عن خدمتك إلى اتصالات يومية.",
      deliverables: [
        "عرض سابقة الأعمال والمشاريع المنفذة بالصور والفيديو",
        "حاسبة تكلفة تقديرية أو نموذج طلب معاينة وعرض سعر مجاني",
        "أزرار اتصال هاتفي مباشر وواتساب عائمة لمستخدمي الجوال",
        "تهيئة كاملة لحملات بحث جوجل (Google Search Ads) بأعلى جودة"
      ]
    },
    {
      sectorName: "المدربون، الكورسات، والأكاديميات",
      title: "صفحات بيع الدورات التدريبية والتسجيل في الويبينار (EdTech Funnels)",
      desc: "نصمم صفحات هبوط إقناعية للمدربين والمحاضرين والأكاديميات لبيع الكورسات المسجلة أو الحضورية، أو جمع المسجلين في الندوات المجانية والمدفوعة.",
      deliverables: [
        "تصميم قسم الفيديو البيعي (VSL) مع عناوين تشويقية قوية",
        "عرض تفصيلي لمحتوى الكورس والنتائج التي سيحققها المتدرب",
        "دمج بوابات الدفع الإلكتروني لتفعيل اشتراك الطالب تلقائياً",
        "إرسال رسائل تأكيد وتذكير آلية للمشتركين عبر البريد والواتساب"
      ]
    }
  ];

  // =====================================================================
  // 9. جدول المقارنة: صفحة الهبوط الاحترافية vs الموقع العادي vs القوالب الجاهزة
  // =====================================================================
  const comparisonTable = [
    {
      criteria: "الهدف والتركيز النفسي",
      ourLandingPage: "تركيز 100% على هدف بيعي واحد بدون أي مشتتات، مما يضاعف القرار الشرائي",
      normalWebsite: "عشرات الروابط والصفحات الفرعية التي تشتت الزائر وتنسيه سبب دخوله",
      cheapTemplates: "تصميم عشوائي يفتقر لتسلسل الإقناع البيعي (Copywriting Flow)"
    },
    {
      criteria: "سرعة التحميل على الجوال",
      ourLandingPage: "تفتح في أقل من 0.8 ثانية (أداء 99%) ومصممة لمتصفحات التطبيقات",
      normalWebsite: "أبطأ بسبب كبر حجم الموقع وكثرة الملفات المحملة في الخلفية",
      cheapTemplates: "بطيئة جداً (4-7 ثوانٍ) وتسبب خسارة أكثر من نصف نقرات الإعلان"
    },
    {
      criteria: "معدل التحويل المتوقع (Conversion Rate)",
      ourLandingPage: "مرتفع جداً (يتراوح عادة بين 3.5% إلى 8%+ حسب القطاع والعرض)",
      normalWebsite: "ضعيف للحملات الإعلانية (غالباً أقل من 1% إلى 1.5%)",
      cheapTemplates: "ضعيف جداً بسبب غياب عناصر الثقة وسوء تجربة المستخدم على الموبايل"
    },
    {
      criteria: "التتبع الإعلاني (Pixels & CAPI)",
      ourLandingPage: "ربط هندسي كامل لـ GTM و Conversion API لتتبع كل حدث بدقة 100%",
      normalWebsite: "تتبع عام غير مخصص لقياس خطوات القمع البيعي (Funnel) بدقة",
      cheapTemplates: "ربط بدائي يفقد الكثير من بيانات المبيعات خاصة على أجهزة الآيفون"
    },
    {
      criteria: "تكلفة الحصول على العميل (CPA)",
      ourLandingPage: "منخفضة لأن الصفحة ترفع Quality Score وتقنع نسبة أكبر من الزوار",
      normalWebsite: "مرتفعة بسبب تسرب الزوار بين الصفحات المختلفة",
      cheapTemplates: "مرتفعة جداً وتؤدي لاستنزاف ميزانية الإعلانات بدون عائد مجزٍ"
    }
  ];

  // =====================================================================
  // 10. مراحل العمل الهندسية والتسويقية (6 خطوات)
  // =====================================================================
  const workflowSteps = [
    {
      num: "01",
      title: "دراسة العرض، الجمهور، والمنافسين",
      desc: "نحلل منتجك أو خدمتك، طبيعة العميل المستهدف، المنصة الإعلانية التي ستستخدمها، ونصيغ العرض البيعي الأقوى (The Hook & Offer)."
    },
    {
      num: "02",
      title: "كتابة المحتوى البيعي (Sales Copywriting)",
      desc: "نكتب نصوص وعناوين صفحة الهبوط بمنهجية إقناعية تلامس احتياج العميل، تبرز المزايا، وتعالج كافة المخاوف والاعتراضات الشرائية."
    },
    {
      num: "03",
      title: "تصميم واجهة المستخدم وتجربة التحويل (UI/UX & CRO)",
      desc: "نصمم واجهة بصرية عصرية مخصصة 100% لعلامتك التجارية، مع توزيع مدروس لأزرار الـ CTA وعناصر الثقة لضمان أعلى تفاعل على الجوال."
    },
    {
      num: "04",
      title: "التطوير البرمجي فائق السرعة (Next.js / WP)",
      desc: "نبرمج الصفحة بكود نقي للغاية، نضغط الصور والفيديوهات، ونضبط الاستضافة السحابية لتفتح الصفحة في أجزاء من الثانية تحت أي ضغط زيارات."
    },
    {
      num: "05",
      title: "ربط البيكسلات، بوابات الدفع، والـ CRM",
      desc: "نربط نماذج الطلب مع الواتساب والـ CRM وبوابات الدفع، ونضبط Meta/TikTok/Snap Pixels و Google Tag Manager لاختبار دقة التتبع."
    },
    {
      num: "06",
      title: "الفحص الشامل والإطلاق وتقديم الدعم",
      desc: "نختبر الصفحة على كافة أجهزة الآيفون والأندرويد ومتصفحات التطبيقات، ونسلمها لك جاهزة للربط الفوري بحملاتك الإعلانية مع دعم فني مستمر."
    }
  ];

  // =====================================================================
  // 11. باقات تصميم وبرمجة صفحات الهبوط (3 باقات احترافية)
  // =====================================================================
  const landingPackages = [
    {
      name: "باقة صفحة الهبوط السريعة (Lead-Gen & Offer LP)",
      badge: "مثالية لحملات الخدمات والعيادات والعروض",
      featured: false,
      desc: "صفحة هبوط إقناعية فائقة السرعة مصممة لتحويل زوار إعلاناتك إلى اتصالات ورسائل واتساب وطلبات مسجلة يومياً.",
      features: [
        "تصميم UI/UX مخصص بالكامل متوافق 100% مع الجوال",
        "كتابة وتنسيق المحتوى التسويقي والبيعي للصفحة (Copywriting)",
        "سرعة تحميل فائقة (95% - 99%) تمنع ارتداد زوار الإعلانات",
        "نموذج تسجيل بيانات ذكي مرتبط بالواتساب والبريد و Google Sheets",
        "شريط أزرار تواصل عائم (Sticky CTA) للاتصال والواتساب المباشر",
        "ربط البيكسلات الإعلانية (Meta, TikTok, Snap, Google Analytics 4)",
        "معرض صور/أعمال + قسم تقييمات العملاء + الأسئلة الشائعة",
        "التسليم خلال 3 إلى 5 أيام عمل + دعم فني مجاني"
      ],
      cta: "اطلب باقة Lead-Gen الآن"
    },
    {
      name: "باقة صفحة البيع المتكاملة (Direct Sales & E-Commerce LP)",
      badge: "الأكثر طلباً للمتاجر، العقارات، والكورسات",
      featured: true,
      desc: "صفحة هبوط بيعية متكاملة مع نظام طلب مباشر أو دفع إلكتروني وتقسيط، مصممة لمضاعفة مبيعاتك وعائد إعلاناتك (ROAS).",
      features: [
        "تصميم بيعي متقدم طويل أو متوسط (High-Converting Sales Funnel)",
        "صياغة محتوى إقناعي كامل يعالج اعتراضات الشراء ويبرز العرض",
        "نموذج شراء مباشر داخل الصفحة (One-Page Checkout) أو حجز متقدم",
        "نظام عروض الكميات والباقات (Bundles) لرفع متوسط قيمة الطلب",
        "ربط بوابات الدفع (مدى، تابي، تمارا، Paymob، KNET، Stripe) أو COD",
        "ربط أوتوماتيكي مع شركات الشحن أو أنظمة الـ CRM (Bitrix24 / HubSpot)",
        "إعداد متقدم للتتبع (Google Tag Manager & Server-Side CAPI)",
        "صفحة شكر مخصصة (Thank You Page) لقياس التحويلات بدقة 100%"
      ],
      cta: "ابدأ صفحة البيع المتكاملة الآن"
    },
    {
      name: "باقة البرمجة الخاصة وحملات الشركات (Next.js Funnel Elite)",
      badge: "للأداء الخارق والحملات الكبرى و A/B Testing",
      featured: false,
      desc: "الحل الهندسي الأقوى للشركات والبراندات الكبرى التي تنفق ميزانيات إعلانية ضخمة وتريد سرعة 99.9% بـ Next.js مع نسختين للاختبار.",
      features: [
        "برمجة خاصة بالكامل باستخدام Next.js 15 & Tailwind CSS & Framer Motion",
        "أداء قياسي (99.9%) يفتح في أقل من 0.6 ثانية على جميع الشبكات",
        "تصميم نسختين من العرض أو الهيرو لاختبار الأداء (A/B Testing Ready)",
        "دعم ثنائي اللغة (عربي / إنجليزي) لاستهداف كافة شرائح العملاء",
        "أدوات تفاعلية مدمجة (مثل حاسبة تكلفة، حاسبة أقساط، أو كويز تفاعلي)",
        "لوحة تحكم سهلة لتعديل العروض والأسعار والنصوص في أي وقت",
        "ربط برمجي مخصص (Custom API & Webhooks) مع أي نظام داخلي",
        "أولوية قصوى في التنفيذ والدعم الفني وتطوير الصفحة"
      ],
      cta: "احجز باقة Next.js Elite"
    }
  ];

  // =====================================================================
  // 12. الأسئلة الشائعة الموسعة (12 سؤالاً شائعاً حول تصميم صفحات الهبوط)
  // =====================================================================
  const landingFaqs = FAQS;

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-900 overflow-x-hidden" dir="rtl">
      {/* الأيقونات العائمة والهيدر */}
      <FloatingSocials />
      {/* =====================================================================
          1. قسم الهيرو الرئيسي (HERO SECTION)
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
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[480px] pointer-events-none z-0"
          style={{
            background: "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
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
                <FaBullseye className="text-emerald-600 w-4 h-4" />
                <span>هندسة رفع معدل التحويل ومضاعفة عائد الإعلانات (CRO & ROAS)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.25] mb-6">
                خدمة <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">تصميم صفحات الهبوط التسويقية</span> التي تحول النقرات إلى مبيعات
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                توقف عن حرق ميزانيتك الإعلانية على صفحات بطيئة أو مشتتة! نحن نصمم ونبرمج <strong className="text-slate-900">صفحات هبوط بيعية (High-Converting Landing Pages)</strong> تفتح في أقل من ثانية، مدعومة بكتابة محتوى إقناعي <strong className="text-emerald-700">Copywriting</strong>، وربط احترافي للبيكسلات <strong className="text-slate-900">(Meta, TikTok, Snap, Google Ads)</strong> وبوابات الدفع والـ CRM لمضاعفة أرباحك.
              </p>

              {/* نقاط القوة السريعة في الهيرو */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "سرعة فتح لحظية (< 0.8s) تمنع ارتداد زوار الإعلانات",
                  "صياغة محتوى بيعي مقنع يضاعف معدل التحويل (CRO)",
                  "ربط Server-Side Tracking & Pixels لتتبع دقيق 100%",
                  "ربط مباشر مع الواتساب، بوابات الدفع، وأنظمة الـ CRM"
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
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن تصميم صفحة هبوط إعلانية عالية التحويل")}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تواصل عبر واتساب لتصميم صفحة هبوط"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>اطلب صفحتك الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم صفحات الهبوط"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف الباقات والأسعار</span>
                  <FaArrowLeft className="w-4 h-4 text-emerald-400" />
                </a>
              </div>
            </motion.div>

            {/* العمود الأيسر: عرض فيديو الهيرو + لوحة مؤشرات التحويل */}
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
                    conversion-funnel-engine.mp4
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-slate-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title="تصميم وتطوير صفحات الهبوط التسويقية"
                  />
                </div>

                {/* شريط مؤشرات التحويل الحي */}
                <div className="p-4 bg-slate-900 text-white grid grid-cols-3 gap-2 text-center border-t-2 border-emerald-500">
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">سرعة التحميل</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">99.9%</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">معدل التحويل</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">4.8%+ CRO</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">تتبع البيكسل</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">CAPI Ready</span>
                  </div>
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      مخصصة لحملات Google, Meta, Snap & TikTok
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً، أرغب في عرض سعر لتصميم صفحة هبوط لحملتي الإعلانية")}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="اطلب عرض سعر فوري"
                    className="text-xs md:text-sm font-black text-emerald-700 hover:text-emerald-900 underline"
                  >
                    اطلب عرض سعر ←
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          2. شريط الإحصائيات والأرقام (LANDING PAGE STATS)
      ===================================================================== */}
      <section className="py-14 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {landingStats.map((stat, idx) => (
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
          3. لماذا تفشل المواقع العادية في الإعلانات ولماذا تحتاج صفحة هبوط مخصصة؟
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-sm font-black inline-block mb-4">
              السر وراء نجاح الحملات الممولة الكبرى
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا تضاعف <span className="text-emerald-600">صفحة الهبوط المخصصة</span> مبيعات إعلاناتك؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              عندما تدفع مقابل كل نقرة على إعلانك، فإن توجيه الزائر إلى صفحة رئيسية عادية مليئة بالقوائم والروابط الفرعية يشتت انتباهه. صفحة الهبوط الاحترافية التي نبنيها لك تعمل كـ <strong className="text-slate-900">قمع بيعي مركز (Focused Sales Funnel)</strong> يقود الزائر نحو قرار واحد فقط:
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
                    <FaFilter className="w-7 h-7 text-emerald-400" />
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      معادلة التحويل الرباعية في صفحات الهبوط لدينا
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    لا نصمم مجرد صفحة جميلة، بل ندمج 4 علوم أساسية في كل صفحة هبوط نطلقها لعملائنا:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "1. علم النفس البيعي (Copywriting)",
                      "2. تصميم تجربة التحويل (CRO UI/UX)",
                      "3. الهندسة فائقة السرعة (Next.js)",
                      "4. التتبع والأتمتة (Pixels & CRM)"
                    ].map((pillar, pIdx) => (
                      <div
                        key={pIdx}
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3.5 py-2.5 rounded-xl text-xs font-black"
                      >
                        ✓ {pillar}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-300 mb-6">
                  <h4 className="font-black text-slate-900 text-base md:text-lg mb-2">
                    مقارنة سريعة لنفس الميزانية الإعلانية (1,000 دولار مثلاً):
                  </h4>
                  <div className="space-y-2.5 text-xs md:text-sm font-bold">
                    <div className="p-3 rounded-xl bg-slate-100 text-slate-700 border border-slate-300 flex items-center justify-between">
                      <span>مع صفحة تقليدية بطيئة (تحويل 1%):</span>
                      <span className="font-black text-slate-900">تحصل على 20 عميلاً فقط</span>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-950 border-2 border-emerald-500 flex items-center justify-between">
                      <span>مع صفحة هبوط احترافية لدينا (تحويل 4.5%):</span>
                      <span className="font-black text-emerald-700 text-base">تحصل على 90 عميلاً!</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400">
                  <div>
                    <h4 className="font-black text-white text-base md:text-lg">
                      هل لديك حملة إعلانية قريباً؟
                    </h4>
                    <p className="text-xs md:text-sm text-emerald-200 font-bold">
                      دعنا نبني لك صفحة الهبوط التي تضاعف نتائج حملتك.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، أجهز لحملة إعلانية وأريد تصميم صفحة هبوط احترافية")}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="تواصل عبر واتساب"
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
                  title: "صفر ارتداد بفضل السرعة الخارقة على الجوال",
                  desc: "أكثر من 90% من زوار الإعلانات يتصفحون عبر الجوال. نبرمج صفحات الهبوط لتفتح في أقل من 0.8 ثانية حتى لا تفقد أي نقرة دفعت ثمنها."
                },
                {
                  icon: <FaBullseye className="w-6 h-6 text-emerald-600" />,
                  title: "إلغاء كامل للتشتت وتركيز 100% على هدف الحملة",
                  desc: "نزيل القوائم العلوية والروابط الجانبية غير الضرورية، ونوجه عين الزائر وعقله في مسار بصري واحد ينتهي بملء النموذج أو إتمام الشراء."
                },
                {
                  icon: <FaFileInvoiceDollar className="w-6 h-6 text-emerald-600" />,
                  title: "كتابة إعلانية وبيعية (Copywriting) تعالج الاعتراضات",
                  desc: "نكتب نصوص الصفحة بلغة تخاطب عاطفة ومنطق المشتري، تبرز الفوائد التنافسية، وتقدم الضمانات والإثبات الاجتماعي الذي يحسم قرار الشراء."
                },
                {
                  icon: <FaChartPie className="w-6 h-6 text-emerald-600" />,
                  title: "تغذية خوارزميات الإعلانات ببيانات تحويل دقيقة (CAPI)",
                  desc: "ربط متكامل للبيكسلات وتتبع السيرفر يضمن إبلاغ منصة الإعلانات بكل عميل يسجل أو يشتري، مما يدرب الخوارزمية على جلب عملاء أكثر بتكلفة أقل."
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
          4. أنواع صفحات الهبوط التي نصممها ونبرمجها (6 كروت تفصيلية)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول مفصلة لكل هدف تسويقي وبيعي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              أنواع <span className="text-emerald-600">صفحات الهبوط</span> التي نطورها لمشروعك
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              سواء كنت تبيع منتجاً ملموساً، تسوق عقاراً، تقدم خدمة طبية أو استشارية، أو تطلق تطبيقاً؛ نصمم لك الصفحة المثالية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {landingPageTypes.map((lp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border-4 border-emerald-500 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.1)] p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="bg-emerald-50 border-2 border-emerald-500 text-emerald-700 p-4 rounded-2xl">
                      {lp.icon}
                    </div>
                    <span className="bg-slate-900 text-emerald-400 border border-emerald-500 text-xs font-black px-3 py-1.5 rounded-full">
                      {lp.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-3 leading-snug">
                    {lp.title}
                  </h3>

                  <p className="text-slate-600 font-bold text-sm md:text-base leading-relaxed mb-6">
                    {lp.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 border-t border-emerald-100 pt-5">
                    {lp.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs md:text-sm font-black text-slate-800"
                      >
                        <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في تصميم (${lp.title})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`اطلب ${lp.title}`}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm md:text-base py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>اطلب هذا النوع الآن</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. تخصيص صفحات الهبوط حسب المنصة الإعلانية (AD PLATFORMS TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              توافق تام مع سلوك الزائر في كل منصة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              صفحات هبوط مهيأة لخوارزميات <span className="text-emerald-400">Google, Snap, TikTok & Meta</span>
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              سلوك الزائر القادم من بحث جوجل يختلف تماماً عن الزائر القادم من فيديو تيك توك أو سناب شات. اختر منصتك الإعلانية لترى كيف نخصص صفحتك لها:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {adPlatforms.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformTab(idx)}
                className={`p-4 rounded-2xl font-black text-xs md:text-sm transition-all border-2 text-right flex flex-col justify-between ${
                  activePlatformTab === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">🎯 منصة الإعلانات</span>
                <span>{plat.platformName}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePlatformTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-800 border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                    {adPlatforms[activePlatformTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {adPlatforms[activePlatformTab].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {adPlatforms[activePlatformTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {adPlatforms[activePlatformTab].optimizations.map((opt, oIdx) => (
                      <div key={oIdx} className="bg-slate-900 p-3.5 rounded-xl border border-emerald-500/40 flex items-start gap-2.5">
                        <FaCheckCircle className="text-emerald-400 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-black text-white">{opt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-emerald-400 font-black text-xs block mb-1">
                      الأنشطة والأسواق الأنسب لهذه المنصة:
                    </span>
                    <p className="text-slate-300 font-bold text-xs md:text-sm">
                      {adPlatforms[activePlatformTab].targetMarkets}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaRocket className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    هل تطلق إعلاناتك على هذه المنصة؟
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    احصل على صفحة هبوط مخصصة ومربوطة بالكامل مع البيكسل لتبدأ حملتك بأقوى عائد استثماري.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم صفحة هبوط مخصصة لـ (${adPlatforms[activePlatformTab].platformName})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="اطلب صفحة هبوط لمنصتك الإعلانية"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>اطلب صفحتك الآن</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          6. التشريح الهندسي والنفسي لصفحة الهبوط عالية التحويل (ANATOMY TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              هندسة الإقناع البصري والبيعي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              التشريح الداخلي لـ <span className="text-emerald-600">صفحة الهبوط المثالية</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              كيف نرتب أقسام صفحة الهبوط لكي نحول الزائر المتردد إلى مشتري واثق خلال أقل من 60 ثانية؟
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {anatomyLayers.map((layer, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAnatomyTab(idx)}
                className={`p-4 rounded-2xl border-2 text-right transition-all ${
                  activeAnatomyTab === idx
                    ? "bg-slate-900 text-white border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className={`text-xs font-black block mb-1 ${activeAnatomyTab === idx ? "text-emerald-400" : "text-emerald-700"}`}>
                  {layer.layerNum}
                </span>
                <span className="font-black text-xs md:text-sm leading-snug block">
                  {layer.layerName}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-black mb-3">
              {anatomyLayers[activeAnatomyTab].layerNum} من هيكل الصفحة
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {anatomyLayers[activeAnatomyTab].layerName}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-6">
              {anatomyLayers[activeAnatomyTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {anatomyLayers[activeAnatomyTab].keyElements.map((el, eIdx) => (
                <div key={eIdx} className="bg-white p-4 rounded-xl border-2 border-emerald-300 flex items-center gap-3 shadow-sm">
                  <FaCheckDouble className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-xs md:text-sm">{el}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. محاكي العائد والمبيعات ومخطط صفحة الهبوط (ROAS SIMULATOR)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أداة محاكاة المبيعات وتخطيط الصفحة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              احسب فرق التحويل وخطة <span className="text-emerald-600">صفحة الهبوط الخاصة بك</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              حدد حجم زياراتك الإعلانية ونوع صفحة الهبوط لترى الفرق الهائل في عدد العملاء والمبيعات المتوقعة:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border-4 border-emerald-500 rounded-3xl p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  1. اختر متوسط عدد زوار حملتك الإعلانية شهرياً:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {visitorOptions.map((v, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVisitors(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        calcVisitors === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  2. اختر نوع صفحة الهبوط المطلوبة:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {pageTypeOptions.map((pt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcPageType(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                        calcPageType === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <span className="font-black text-xs md:text-sm">{pt.label}</span>
                      <span className={`text-[11px] font-bold ${calcPageType === idx ? "text-emerald-100" : "text-slate-500"}`}>
                        تحويل تقليدي {pt.oldConv} ← تحويلنا {pt.newConv}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  3. اختر طبيعة المنتج أو الخدمة:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {orderValueOptions.map((ov, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcOrderValue(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcOrderValue === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs mb-1">{ov.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{ov.avgDesc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  4. اختر تقنية البرمجة المفضلة:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {techChoiceOptions.map((tc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcTechChoice(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcTechChoice === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs md:text-sm mb-1">{tc.label}</div>
                      <div className={`text-[11px] font-bold ${calcTechChoice === idx ? "text-emerald-100" : "text-slate-500"}`}>
                        السرعة: {tc.speed}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* نتيجة المحاكاة والطلب */}
            <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-emerald-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                نتيجة محاكاة التحويل الشهرية
              </div>
              <h3 className="text-xl md:text-2xl font-black text-emerald-400 mb-4">
                {pageTypeOptions[calcPageType].label}
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 text-center">
                  <span className="text-xs text-slate-400 font-bold block mb-1">بالصفحات التقليدية (1.2%)</span>
                  <span className="text-2xl font-black text-slate-300">{oldLeadsCount}</span>
                  <span className="text-[11px] text-slate-400 font-bold block mt-1">عميل / طلب شهرياً</span>
                </div>
                <div className="bg-emerald-950 p-4 rounded-2xl border-2 border-emerald-400 text-center shadow-[0_0_20px_rgba(16,185,129,0.25)]">
                  <span className="text-xs text-emerald-300 font-black block mb-1">بصفحة الهبوط لدينا (4.5%)</span>
                  <span className="text-3xl font-black text-emerald-400">{newLeadsCount}</span>
                  <span className="text-[11px] text-emerald-200 font-black block mt-1">عميل / طلب شهرياً!</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-b border-slate-700 py-4 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">التقنية المختارة:</span>
                  <span className="font-black text-white">{techChoiceOptions[calcTechChoice].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">زمن التحميل المتوقع:</span>
                  <span className="font-black text-emerald-400">{techChoiceOptions[calcTechChoice].speed}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">مدة التنفيذ والتسليم:</span>
                  <span className="font-black text-white">3 إلى 6 أيام عمل</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  `مرحباً م. عمرو، قمت بتجربة محاكي صفحات الهبوط:\n- النوع: ${pageTypeOptions[calcPageType].label}\n- الزيارات: ${visitorOptions[calcVisitors].label}\n- التقنية: ${techChoiceOptions[calcTechChoice].label}\nأرغب في معرفة عرض السعر والبدء.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                title="ابدأ تصميم صفحة الهبوط"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>احصل على عرض سعر لهذه الصفحة الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. منظومة التتبع الإعلاني والربط التقني (TRACKING & CRM MATRIX)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أتمتة كاملة وتتبع إعلاني لا يفقد أي عميل
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              ربط برمجي شامل مع <span className="text-emerald-600">البيكسلات، الدفع، والـ CRM</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نسلمك صفحة هبوط متكاملة تقنياً تقيس كل نقرة وترسل بيانات العملاء لفريق مبيعاتك في أجزاء من الثانية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {trackingEcosystem.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTrackingTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all ${
                  activeTrackingTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                {item.tabName}
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {trackingEcosystem[activeTrackingTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {trackingEcosystem[activeTrackingTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 mb-8">
              {trackingEcosystem[activeTrackingTab].systems.map((sys, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white p-4 rounded-xl border-2 border-emerald-300 flex items-center gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-900 text-xs md:text-sm">{sys}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم صفحة هبوط مع (${trackingEcosystem[activeTrackingTab].tabName})`)}
              target="_blank"
              rel="noopener noreferrer"
              title="اطلب هذا الربط التقني"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>اطلب تفعيل هذه المنظومة في صفحتك</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. تشخيص تسرب الميزانية الإعلانية وكيف نوقفه هندسياً
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أوقف نزيف ميزانيتك الإعلانية فوراً
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              أين تضيع أموال إعلاناتك في <span className="text-emerald-600">الصفحات التقليدية</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اضغط على أي مشكلة من المشاكل الأربع التالية لتكتشف كيف نعالجها هندسياً:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {adLeaks.map((leak, idx) => (
              <button
                key={idx}
                onClick={() => setActiveLeakTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeLeakTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span>{leak.leakTitle}</span>
                <FaTools className={`w-5 h-5 flex-shrink-0 ${activeLeakTab === idx ? "text-emerald-400" : "text-slate-400"}`} />
              </button>
            ))}
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">العَرَض الذي تراه في مدير الإعلانات:</span>
                <p className="text-slate-800 font-black text-base md:text-lg mb-5 bg-[#f5f7f5] p-4 rounded-xl border border-emerald-200">
                  &ldquo;{adLeaks[activeLeakTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-black text-emerald-700 uppercase block mb-1">الحل الهندسي والتسويقي الذي نطبقه:</span>
                <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                  {adLeaks[activeLeakTab].ourFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl border-2 border-emerald-400 text-center">
                <FaChartLine className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <div className="text-xs text-emerald-200 font-bold mb-2">الأثر المباشر على أرباحك:</div>
                <div className="text-lg font-black text-white mb-6">
                  {adLeaks[activeLeakTab].savedMetric}
                </div>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أعاني من (${adLeaks[activeLeakTab].leakTitle}) وأريد بناء صفحة هبوط احترافية`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="عالج مشكلة إعلاناتك الآن"
                  className="w-full bg-white hover:bg-emerald-50 text-slate-900 font-black py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>عالج هذه المشكلة الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. حلول صفحات الهبوط حسب القطاع التجاري (INDUSTRIES SECTION)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              خبرة متخصصة في أهم القطاعات
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              صفحات هبوط مفصلة لكل <span className="text-emerald-600">مجال وقطاع تجاري</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر مجال عملك لتستعرض العناصر البيعية والتقنية التي ندمجها في صفحة الهبوط الخاصة بك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {industrySolutions.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-right p-4 rounded-2xl font-black text-base transition-all border-2 flex items-center justify-between ${
                    activeIndustryTab === idx
                      ? "bg-emerald-600 text-white border-emerald-700 shadow-md"
                      : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                  }`}
                >
                  <span>{ind.sectorName}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                {industrySolutions[activeIndustryTab].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {industrySolutions[activeIndustryTab].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                ما ننفذه لصفحة الهبوط في هذا القطاع:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {industrySolutions[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في مجال (${industrySolutions[activeIndustryTab].sectorName}) وأريد تصميم صفحة هبوط احترافية`)}
                target="_blank"
                rel="noopener noreferrer"
                title="اطلب صفحة هبوط لمجالك"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب نموذجاً وعرض سعر لمجالك الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. جدول المقارنة الشامل (COMPARISON TABLE)
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مقارنة توضح الفارق في <span className="text-emerald-600">نتائج الحملات الإعلانية</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              لماذا تحقق صفحات الهبوط المهندسة لدينا أضعاف مبيعات المواقع العادية والقوالب الجاهزة؟
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-base">وجه المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-emerald-400 bg-slate-800">
                      صفحة هبوط احترافية معنا (CRO & Next.js)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-300">
                      توجيه الإعلان للموقع العادي
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-400">
                      القوالب الجاهزة الرخيصة
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-black text-slate-900 text-xs md:text-sm bg-[#f5f7f5]">
                        {row.criteria}
                      </td>
                      <td className="p-4 md:p-5 font-black text-emerald-800 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.ourLandingPage}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-600 text-xs md:text-sm">
                        {row.normalWebsite}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-sm">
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

      {/* =====================================================================
          12. خطوات العمل الهندسية (6 STEPS TIMELINE)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تنفيذ سريع ودقيق خلال أيام معدودة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مراحل بناء <span className="text-emerald-600">صفحة الهبوط الخاصة بك</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              منهجية متكاملة تجمع بين التسويق، كتابة المحتوى، التصميم، والبرمجة في 6 خطوات:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((step, idx) => (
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
                      مرحلة أساسية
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

      {/* =====================================================================
          13. الباقات والعروض (3 PACKAGES SECTION)
      ===================================================================== */}
      <section id="packages" className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              استثمار يسترد قيمته من أول حملة إعلانية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم وبرمجة صفحات الهبوط</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الباقة المناسبة لهدف حملتك الإعلانية، مع شمولية كتابة المحتوى البيعي وربط البيكسلات:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {landingPackages.map((pkg, idx) => (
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
          14. الدليل الشامل والـ SEO Content المعمق لصفحات الهبوط
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            الدليل الشامل لتصميم صفحات هبوط تسويقية تضاعف مبيعاتك (2026)
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              في عالم التسويق الرقمي والإعلانات الممولة اليوم، لم تعد المنافسة تقتصر على من ينفق ميزانية إعلانية أكبر على جوجل أو سناب شات أو ميتا أو تيك توك، بل أصبحت المنافسة الحقيقية في <strong className="text-slate-900">قدرتك على تحويل النقرات الإعلانية إلى عملاء ومبيعات فعلية</strong>. هنا تبرز أهمية الاستثمار في <strong className="text-emerald-700">تصميم صفحات الهبوط التسويقية (Landing Pages)</strong> المصممة وفق معايير تحسين معدل التحويل (CRO).
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. لماذا تخسر الحملات الإعلانية عندما لا تستخدم صفحة هبوط مخصصة؟
            </h3>
            <p>
              عندما يضغط العميل على إعلان لمنتج معين أو خدمة محددة، فإنه يتوقع الوصول إلى صفحة تحدثه مباشرة عن هذا العرض وتمكنه من طلبه في ثوانٍ. إرسال هذا العميل إلى الصفحة الرئيسية للموقع يجعله يصطدم بعشرات الأقسام والروابط، مما يسبب له تشتتاً ذهنياً (Analysis Paralysis) ينتهي بمغادرته للصفحة دون شراء. صفحة الهبوط تحل هذه المشكلة جذرياً عبر تقديم مسار بيعي واحد خالٍ من أي مشتتات.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. تأثير سرعة صفحة الهبوط على خوارزميات الإعلانات وتكلفة النقرة
            </h3>
            <p>
              تعتمد خوارزميات Google Ads و Meta و TikTok على تقييم تجربة الزائر بعد النقر على الإعلان. إذا كانت صفحة الهبوط بطيئة وتستغرق أكثر من 3 ثوانٍ للفتح على الجوال، فإن المنصة الإعلانية تخفض تقييم جودة إعلانك وترفع عليك تكلفة الألف ظهور (CPM) وتكلفة النقرة (CPC). باستخدام تقنية <strong className="text-slate-900">Next.js</strong> والبرمجة النظيفة، تفتح صفحات الهبوط لدينا في أقل من ثانية، مما يمنحك أولوية في المزادات الإعلانية بتكلفة أقل.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. أهمية التتبع عبر السيرفر (Conversion API) في صفحات الهبوط الحديثة
            </h3>
            <p>
              لا تكتمل قوة صفحة الهبوط إلا بوجود نظام تتبع دقيق يغذي حملاتك الإعلانية بالبيانات الصحيحة. من خلال إعداد <strong className="text-slate-900">Google Tag Manager و Server-Side Tracking</strong>، نضمن تسجيل كل عملية شراء أو طلب أو محادثة واتساب بدقة 100%، مما يساعد خوارزميات الذكاء الاصطناعي في المنصات الإعلانية على استهداف شريحة المشترين الأكثر ربحية لمشروعك.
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
              إجابات شاملة وواضحة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم صفحات الهبوط</span>
            </h2>
          </div>

          <div className="space-y-4">
            {landingFaqs.map((faq, idx) => (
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
            هل أنت مستعد لمضاعفة مبيعات حملتك الإعلانية القادمة؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على استشارة مجانية شاملة وعرض سعر لتصميم وبرمجة صفحة هبوط بيعية فائقة السرعة والإقناع.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم صفحة هبوط تسويقية لحملتي الإعلانية")}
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
    </div>
  );
}