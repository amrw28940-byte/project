"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Footer from "../../../components/Footer";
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

export default function ShopifyServiceClient() {
  // =====================================================================
  // حالات التفاعل (States) داخل صفحة خدمة تصميم متاجر شوبيفاي
  // =====================================================================
  const [activeArchTab, setActiveArchTab] = useState<number>(0);
  const [activeCountryPaymentTab, setActiveCountryPaymentTab] = useState<number>(0);
  const [activeCroFeatureTab, setActiveCroFeatureTab] = useState<number>(0);
  const [activeCodeSnippetTab, setActiveCodeSnippetTab] = useState<number>(0);
  const [activeIndustryTab, setActiveIndustryTab] = useState<number>(0);
  const [activeDiagnosticTab, setActiveDiagnosticTab] = useState<number>(0);
  const [activeMigrationTab, setActiveMigrationTab] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // حالات حاسبة ومخطط متجر شوبيفاي التفاعلي (Shopify Store Estimator)
  const [calcStoreType, setCalcStoreType] = useState<number>(0);
  const [calcTargetMarket, setCalcTargetMarket] = useState<number>(0);
  const [calcProductsCount, setCalcProductsCount] = useState<number>(1);
  const [calcLanguageSetup, setCalcLanguageSetup] = useState<number>(1);

  // حالات نموذج طلب متجر شوبيفاي أو فحص متجر حالي (Direct to WhatsApp)
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [brandCategory, setBrandCategory] = useState<string>("أزياء، ملابس، أو عبايات");
  const [storeGoal, setStoreGoal] = useState<string>("إنشاء متجر شوبيفاي جديد متكامل من الصفر");
  const [formError, setFormError] = useState<string>("");

  // إعدادات رقم الواتساب الرسمي المعتمد
  const whatsappNumber = "201020347946";
  const displayPhone = "01020347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  // دالة إرسال طلب متجر شوبيفاي تلقائياً إلى الواتساب
  const handleShopifyFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setFormError("يرجى إدخال الاسم ورقم الجوال (الواتساب) لإرسال طلبك.");
      return;
    }
    setFormError("");

    const message = `مرحباً م. عمرو، أرغب في طلب خدمة تصميم وتطوير متجر شوبيفاي (Shopify):
----------------------------------
👤 *الاسم / البراند:* ${clientName}
📱 *رقم الجوال:* ${clientPhone}
📧 *البريد الإلكتروني:* ${clientEmail || "غير محدد"}
🛍️ *مجال المتجر:* ${brandCategory}
🚀 *الخدمة المطلوبة:* ${storeGoal}
----------------------------------
أرجو التواصل معي لمناقشة خطة بناء المتجر وعرض السعر.`;

    window.open(getWhatsappLink(message), "_blank", "noopener,noreferrer");
  };

  // =====================================================================
  // 1. الإحصائيات والأرقام القياسية لمتاجر شوبيفاي المطورة لدينا
  // =====================================================================
  const shopifyStats = [
    {
      number: "+130",
      label: "متجر شوبيفاي ناجح في مصر والخليج",
      desc: "براندات أزياء، عطور، تجميل، إلكترونيات، وأثاث تحقق مبيعات يومية",
      icon: <FaStore className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "96%+",
      label: "سرعة أداء القالب على الجوال",
      desc: "تنظيف هندسي لأكواد Liquid وضغط الصور لمنع ارتداد الزوار",
      icon: <FaBolt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "99.99%",
      label: "استقرار وأمان سحابي وقت الذروة",
      desc: "تحمل آلاف الطلبات في الدقيقة أثناء عروض الجمعة البيضاء والمواسم",
      icon: <FaShieldAlt className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "+240%",
      label: "زيادة في معدل إتمام الشراء (CRO)",
      desc: "تخصيص تجربة السلة والـ Checkout وربط التقسيط والدفع السريع",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    }
  ];

  // =====================================================================
  // 2. الخدمات الثمانية المتكاملة في تطوير متاجر شوبيفاي (8 Core Services)
  // =====================================================================
  const shopifyServices = [
    {
      icon: <FaStore className="w-9 h-9" />,
      title: "تصميم وتأسيس متاجر شوبيفاي من الصفر (Turnkey Shopify Stores)",
      badge: "تسليم مفتاح جاهز للبيع",
      description:
        "نتولى بناء متجرك على شوبيفاي من الألف إلى الياء؛ بداية من إعداد الحساب، تصميم الهوية البصرية والواجهات المخصصة، رفع المنتجات وتقسيم المجموعات (Collections)، وصولاً إلى ربط الدومين وإطلاق المتجر.",
      features: [
        "تصميم واجهة مستخدم (UI/UX) فاخرة تعكس قيمة علامتك التجارية",
        "إعداد شجرة الأقسام والمنتجات والخيارات (المقاسات والألوان Variants)",
        "ضبط السياسات القانونية، الضرائب، وإشعارات البريد والواتساب للعملاء",
        "تسليم المتجر جاهزاً لاستقبال الطلبات فوراً مع تدريب عملي شامل"
      ]
    },
    {
      icon: <FaCode className="w-9 h-9" />,
      title: "برمجة وتخصيص قوالب Shopify Liquid & OS 2.0",
      badge: "تطوير برمجي مخصص",
      description:
        "لا نكتفي بتركيب قالب جاهز مكرر كما يفعل الهواة! نحن مبرمجو Liquid؛ نبني أقساماً تفاعلية حصرية (Custom Sections & Blocks) داخل بنية Online Store 2.0 لتتحكم في كل جزء بمتجرك بمرونة مطلقة.",
      features: [
        "برمجة سكاشن مخصصة قابلة للسحب والإفلات من داخل محرر شوبيفاي",
        "بناء حقول مخصصة (Metafields & Metaobjects) لمواصفات المنتجات الدقيقة",
        "تطوير فلاتر بحث ذكية وسريعة (Ajax Filters) حسب السعر واللون والمقاس",
        "كود برمجي نقي خالٍ من الإضافات الثقيلة التي تبطئ المتجر"
      ]
    },
    {
      icon: <FaLanguage className="w-9 h-9" />,
      title: "تعريب قوالب شوبيفاي وهندسة ثنائية اللغة (RTL & Bilingual)",
      badge: "عربي أصيل RTL + إنجليزي LTR",
      description:
        "نحول أقوى قوالب شوبيفاي العالمية (مثل Dawn, Prestige, Impulse, Ella, Kalles) لتعمل باللغة العربية باتجاه (RTL) متقن 100% مع خطوط عربية فخمة، أو نبني متجراً ثنائي اللغة (عربي / إنجليزي) بضغطة زر.",
      features: [
        "ضبط هندسي كامل لاتجاهات العناصر، السلايدر، والقوائم بالعربية (RTL)",
        "دمج أرقى الخطوط العربية (مثل Cairo, Tajawal, Almarai) بأعلى سرعة",
        "تفعيل تعدد اللغات وتعدد العملات (Multi-Currency) للبيع المحلي والدولي",
        "ترجمة كاملة لصفحات السلة، الحساب، وخطوات إتمام الدفع (Checkout)"
      ]
    },
    {
      icon: <FaRocket className="w-9 h-9" />,
      title: "برمجة متاجر Headless Shopify بتقنية Next.js 15",
      badge: "الأداء الخارق للبراندات الكبرى",
      description:
        "للبراندات الطموحة التي تريد سرعة فتح أقل من 0.5 ثانية وتصميماً لا حدود له؛ نفصل واجهة المتجر ونبرمجها بـ Next.js 15 & React مع ربطها بلوحة تحكم شوبيفاي عبر Shopify Storefront GraphQL API.",
      features: [
        "سرعة تصفح لحظية (99/100 على Google PageSpeed) مستحيلة في القوالب العادية",
        "حرية مطلقة 100% في تصميم حركات تفاعلية وتجربة تسوق سينمائية",
        "الاحتفاظ بكامل قوة لوحة تحكم شوبيفاي لإدارة المخزون والدفع والطلبات",
        "تفوق كاسح في أرشفة محركات البحث (Technical SSR SEO)"
      ]
    },
    {
      icon: <FaCreditCard className="w-9 h-9" />,
      title: "ربط بوابات الدفع، التقسيط، والدفع عند الاستلام (COD)",
      badge: "تكامل مالي في مصر والخليج",
      description:
        "نربط متجر شوبيفاي الخاص بك بكافة بوابات الدفع الإلكتروني المعتمدة في دولتك، مع تفعيل أنظمة التقسيط (اشتر الآن وادفع لاحقاً BNPL) ونماذج الدفع عند الاستلام السريعة.",
      features: [
        "ربط مدى، Apple Pay، تابي (Tabby)، وتمارا (Tamara) في السعودية والإمارات",
        "ربط Paymob، فودافون كاش، فوري، كاشير، وفاليو (ValU) في مصر",
        "ربط كي نت (KNET) عبر ماي فاتورة أو تاب في دولة الكويت",
        "برمجة نموذج الطلب في خطوة واحدة (One-Click COD Form) لزيادة المبيعات"
      ]
    },
    {
      icon: <FaTruck className="w-9 h-9" />,
      title: "ربط شركات الشحن وأتمتة اللوجستيات والمخزون",
      badge: "إصدار بوالص شحن تلقائي",
      description:
        "نربط متجرك برمجياً مع شركات الشحن والتوصيل المحلية والدولية، مع تقسيم دقيق للمدن والمحافظات لحساب تكلفة الشحن تلقائياً وإصدار بوالص الشحن بضغطة زر.",
      features: [
        "ربط أوتوماتيكي مع بوسطة (Bosta) ومايلرز وأرامكس في مصر",
        "ربط سمسا (SMSA)، أرامكس، برق، وسبل، وأوتو (OTO) في السعودية والخليج",
        "ضبط شروط الشحن المجاني عند الوصول لقيمة سلة محددة (Free Shipping Bar)",
        "تزامن المخزون الفوري وإرسال رسائل تتبع الشحنة للعميل عبر الواتساب"
      ]
    },
    {
      icon: <FaChartLine className="w-9 h-9" />,
      title: "رفع معدل التحويل ومضاعفة قيمة السلة (Shopify CRO & Upsell)",
      badge: "بيع أكثر لنفس عدد الزوار",
      description:
        "نحول متجرك إلى ماكينة بيع ذكية عبر برمجة خصائص البيع الإضافي (Upsell & Cross-sell)، عروض الكميات (Bundles)، واستعادة السلات المتروكة تلقائياً.",
      features: [
        "سلة جانبية منزلقة ذكية (Slide Cart Drawer) مع شريط هدايا وشحن مجاني",
        "عروض الكميات (اشترِ 2 واحصل على خصم 20%) داخل صفحة المنتج",
        "ربط Server-Side Tracking (Meta CAPI, TikTok & Snap Pixels) للإعلانات",
        "أتمتة استرداد السلات المتروكة عبر رسائل الواتساب والبريد الإلكتروني"
      ]
    },
    {
      icon: <FaSearchDollar className="w-9 h-9" />,
      title: "تحسين محركات البحث وتسريع شوبيفاي (Shopify SEO & Speed)",
      badge: "تصدر جوجل وحل بطء المتجر",
      description:
        "نعالج المشاكل التقنية الشهيرة في سيو شوبيفاي (مثل تكرار روابط المنتجات داخل الـ Collections) ونزيل أكواد التطبيقات المتبقية لتسريع المتجر وتصدر النتائج الأولى في جوجل.",
      features: [
        "إصلاح هيكلة روابط Canonical في ملفات Liquid لمنع عقوبة التكرار",
        "تفعيل وتدقيق Product & Review JSON-LD Schema لظهور النجوم والأسعار",
        "تنظيف أكواد القالب من بقايا التطبيقات المحذوفة وتسريع فتح الموبايل",
        "تهيئة المتجر للربط المجاني مع Google Merchant Center & Shopping"
      ]
    }
  ];

  // =====================================================================
  // 3. مقارنة معمارية شوبيفاي: Custom Liquid vs Headless Next.js vs Shopify Plus
  // =====================================================================
  const shopifyArchitectures = [
    {
      tabName: "1. شوبيفاي المطور بـ Custom Liquid (OS 2.0)",
      badge: "الخيار الأمثل لـ 90% من البراندات والمتاجر",
      title: "قالب Shopify Online Store 2.0 مخصص الكود وفائق السرعة",
      description:
        "نبني متجرك على أحدث معمارية رسمية من شوبيفاي (OS 2.0) باستخدام لغة Liquid و Tailwind/CSS المخصص. تحصل على متجر سريع جداً، سهل الإدارة بالكامل من لوحة تحكم شوبيفاي دون الحاجة لمبرمج عند إضافة أقسام أو عروض جديدة، وبتكلفة استثمارية ممتازة.",
      specs: [
        "إدارة شاملة 100% من داخل محرر شوبيفاي البصري (Theme Editor)",
        "سرعة تحميل عالية جداً (92% - 97%) بفضل الكود النظيف الخالي من الحشو",
        "توافق فوري ومباشر مع كافة تطبيقات شوبيفاي وبوابات الدفع والشحن",
        "لا توجد أي تكاليف استضافة إضافية خارج اشتراك شوبيفاي الشهري"
      ],
      recommendedFor: "براندات الملابس، العطور، التجميل، الأحذية، الإكسسوارات، ومتاجر التجزئة الناشئة والمتوسطة."
    },
    {
      tabName: "2. متاجر Headless Shopify بـ Next.js 15 & Storefront API",
      badge: "للبراندات الكبرى الباحثة عن سرعة < 0.5 ثانية وتصميم خارق",
      title: "واجهة متجر مبرمجة بـ Next.js 15 متصلة بمحرك شوبيفاي عبر GraphQL",
      description:
        "الجيل الأحدث من التجارة الإلكترونية العالمية! نستخدم شوبيفاي كمحرك خلفي (Back-end) لإدارة المنتجات والمخزون والدفع، بينما نبرمج واجهة المتجر الأمامية (Front-end) بالكامل باستخدام Next.js 15 و React على سحابة Vercel. النتيجة: متجر يفتح كأنه تطبيق جوال في رمشة عين!",
      specs: [
        "انتقال لحظي بين صفحات المنتجات والأقسام (Zero-Latency Page Transitions)",
        "حرية تصميمية مطلقة (Custom 3D/Motion UI) غير مقيدة بقوالب شوبيفاي",
        "تحكم هندسي كامل في مسارات الروابط والـ Technical SEO لنتائج كاسحة في جوجل",
        "أمان مضاعف لفصل واجهة المتجر تماماً عن قاعدة البيانات ولوحة الإدارة"
      ],
      recommendedFor: "البراندات الكبرى، المتاجر ذات الزيارات المليونية، والشركات التي تريد التفوق التقني المطلق على المنافسين."
    },
    {
      tabName: "3. تطوير متاجر الشركات والجملة (Shopify B2B & Plus)",
      badge: "للمصانع، الموزعين، والبراندات متعددة الفروع والدول",
      title: "حلول متقدمة للبيع بالجملة والتجزئة وتعدد الأسواق الدولية (Shopify Markets)",
      description:
        "نجهز للمصانع والشركات الكبرى متاجر تدعم البيع للمستهلك (B2C) والبيع للتجار بالجملة (B2B) في نفس المنصة، مع تخصيص قوائم أسعار خاصة لكل دولة أو شريحة عملاء، وتخصيص صفحة الدفع (Checkout Extensibility).",
      specs: [
        "إعداد Shopify Markets للبيع في عدة دول بعملات ومخازن وضرائب مستقلة",
        "قوائم أسعار جملة مخصصة للشركات والحد الأدنى للطلب (MOQ Rules)",
        "ربط برمجي (ERP & CRM Integration) مع أنظمة المحاسبة والمستودعات مثل Odoo",
        "تخصيص متقدم لصفحة الـ Checkout لزيادة الثقة ومعدل التحويل"
      ],
      recommendedFor: "المصانع، الوكلاء التجاريين، والبراندات الإقليمية التي تبيع في مصر والسعودية والإمارات معاً."
    }
  ];

  // =====================================================================
  // 4. منظومة الربط المالي والشحن حسب الدولة (مصر، السعودية، الإمارات، الكويت)
  // =====================================================================
  const countryPaymentEcosystems = [
    {
      country: "السوق المصري (Egypt Shopify Ecosystem)",
      flag: "🇪🇬",
      title: "ربط متكامل لبوابات الدفع والشحن والتقسيط لمتاجر شوبيفاي في مصر",
      desc: "نعرف تماماً ما يحتاجه المتسوق المصري في شوبيفاي؛ من حب الدفع عند الاستلام (COD) والمحافظ الإلكترونية (فودافون كاش وانستا باي) إلى التقسيط عبر فاليو والشحن السريع لكل المحافظات عبر بوسطة.",
      paymentGateways: [
        "Paymob باي موب (الفيزا، ماستركارد، بطاقات ميزة، وفودافون كاش)",
        "Fawry فوري & Kashier كاشير & OPay",
        "تفعيل التقسيط عبر فاليو (ValU) وسهولة (Souhoola) وسيمبل (Sympl)",
        "نموذج الدفع عند الاستلام الذكي (One-Step COD Form) داخل صفحة المنتج"
      ],
      shippingPartners: [
        "Bosta بوسطة (ربط أوتوماتيكي لإصدار البوالص وتتبع الشحنات)",
        "Mylerz مايلرز للتوصيل السريع في القاهرة والمحافظات",
        "Aramex Egypt أرامكس & Sprint سبرينت",
        "تقسيم دقيق لأسعار شحن محافظات مصر (القاهرة، الإسكندرية، الدلتا، الصعيد)"
      ]
    },
    {
      country: "السوق السعودي (Saudi Arabia Shopify Ecosystem)",
      flag: "🇸🇦",
      title: "تهيئة متاجر شوبيفاي للسوق السعودي مع مدى وتابي وتمارا وسمسا",
      desc: "المتسوق في المملكة العربية السعودية يفضل المتاجر الموثوقة التي توفر الدفع بضغطة زر عبر مدى و Apple Pay، أو تقسيط المشتريات على 4 دفعات عبر تابي وتمارا بدون فوائد. نربط لك كل هذه المنظومة رسمياً.",
      paymentGateways: [
        "بطاقات مدى (Mada) و Apple Pay و STC Pay",
        "ربط تابي (Tabby) وتمارا (Tamara) مع إظهار ودجت التقسيط تحت سعر المنتج",
        "بوابات PayTabs Saudi, Moyasar ميسر, HyperPay, و Tap Payments",
        "إصدار فواتير ضريبية متوافقة مع ضريبة القيمة المضافة السعودية (15% VAT)"
      ],
      shippingPartners: [
        "SMSA Express سمسا & Aramex أرامكس",
        "بوابة أوتو (OTO) و Torod طرود للربط مع أكثر من 30 شركة شحن سعودية",
        "سبل (SPL) & برق (Barq) & أي مكان (AyMakan) & DHL",
        "تغطية شاملة للرياض، جدة، الدمام، مكة، وكافة مدن ومناطق المملكة"
      ]
    },
    {
      country: "السوق الإماراتي (UAE Shopify Ecosystem)",
      flag: "🇦🇪",
      title: "ربط متاجر شوبيفاي في دبي والإمارات مع Stripe وتابي وتمارا",
      desc: "في الإمارات، تتمتع شوبيفاي بدعم رسمي مباشر لبوابة Stripe UAE و Shopify Payments بالدرهم الإماراتي (AED). نصمم لك متجراً ثنائي اللغة (عربي/إنجليزي) مربوطاً بأسرع وسائل الدفع والتوصيل في نفس اليوم.",
      paymentGateways: [
        "Stripe UAE & Network International (دفع فوري بالبطاقات و Apple Pay)",
        "تفعيل التقسيط عبر تابي (Tabby) وتمارا (Tamara) بالدرهم الإماراتي",
        "PayTabs UAE, Telr, و Amazon Payment Services",
        "دعم تعدد العملات (AED, USD, SAR, EUR) وضبط ضريبة الإمارات (5% VAT)"
      ],
      shippingPartners: [
        "Quiqup (للتوصيل السريع في نفس اليوم داخل دبي والإمارات)",
        "Aramex UAE & Jeebly & Fetchr",
        "Emirates Post بريد الإمارات & DHL Express للشحن الدولي",
        "تقسيم آلي للإمارات السبع (دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، أم القيوين)"
      ]
    },
    {
      country: "السوق الكويتي (Kuwait Shopify Ecosystem)",
      flag: "🇰🇼",
      title: "ربط كي نت (KNET) وشركات التوصيل لمتاجر شوبيفاي في الكويت",
      desc: "لا يمكن لأي متجر إلكتروني النجاح في الكويت بدون بوابة الدفع الأولى هناك وهي كي نت (KNET). نقوم بربط متجرك على شوبيفاي ببوابة كي نت و Apple Pay بالدينار الكويتي (KWD) مع تقسيم مناطق التوصيل.",
      paymentGateways: [
        "ربط كي نت (KNET) الرسمي عبر MyFatoorah ماي فاتورة أو Tap Payments تاب",
        "ربط بوابة Upayments يو بيمنتس المعتمدة في الكويت",
        "تفعيل الدفع السريع عبر Apple Pay والبطاقات الائتمانية الخليجية",
        "عرض الأسعار بالدينار الكويتي (KWD) بـ 3 خانات عشرية مضبوطة برمجياً"
      ],
      shippingPartners: [
        "ربط شركات التوصيل السريع في الكويت (مشكور Mashkor & أرمادا Armada)",
        "بوستا بلس (Posta Plus) & أرامكس الكويت & DHL",
        "تقسيم محافظات الكويت الستة (العاصمة، حولي، الفروانية، الأحمدي، الجهراء، مبارك الكبير)",
        "تجهيز خيار الاستلام من الفرع (Local Pickup) أو التوصيل للمنزل"
      ]
    }
  ];

  // =====================================================================
  // 5. مختبر أكواد Shopify Liquid المخصصة لرفع المبيعات (Liquid Code Lab)
  // =====================================================================
  const liquidCodeExamples = [
    {
      snippetTitle: "1. شريط الشحن المجاني التفاعلي داخل السلة (Dynamic Free Shipping Bar)",
      benefit: "يرفع متوسط قيمة سلة المشتريات (AOV) بنسبة 35% عبر تشجيع العميل على إضافة منتج آخر للحصول على شحن مجاني، مبرمج مباشرة في Liquid بدون تطبيقات خارجية تبطئ المتجر.",
      code: `{% comment %} Amr Salem Custom Liquid: Dynamic Free Shipping Progress {% endcomment %}
{% assign free_shipping_threshold = 1000 | times: 100 %}
{% assign cart_total = cart.total_price %}
{% assign remaining_amount = free_shipping_threshold | minus: cart_total %}

<div class="amr-shipping-bar bg-emerald-950 p-3 rounded-xl border border-emerald-500">
  {% if cart_total >= free_shipping_threshold %}
    <p class="text-emerald-400 font-bold text-sm">
      🎉 مبروك! لقد حصلت على شحن مجاني لطلبك الآن!
    </p>
  {% else %}
    <p class="text-white text-xs">
      أضف منتجات بقيمة <strong>{{ remaining_amount | money }}</strong> للحصول على <strong>شحن مجاني!</strong>
    </p>
  {% endif %}
</div>`
    },
    {
      snippetTitle: "2. إصلاح مشكلة تكرار الروابط للـ SEO (Canonical URL Liquid Fix)",
      benefit: "يعالج أشهر خطأ سيو في قوالب شوبيفاي الافتراضية، ويضمن توجيه قوة الأرشفة للرابط الأصلي للمنتج ليتصدر الصفحة الأولى في جوجل بسرعة.",
      code: `{% comment %} Amr Salem SEO Fix: Force Clean Product URL in Collections {% endcomment %}
<a href="{{ product.url }}" class="product-card__link" title="{{ product.title | escape }}">
  {{ product.title }}
</a>
{% comment %} Instead of default: {{ product.url | within: collection }} {% endcomment %}
<link rel="canonical" href="{{ canonical_url }}" />`
    },
    {
      snippetTitle: "3. شارة التوفير وحساب نسبة الخصم تلقائياً (Auto Discount Badge)",
      benefit: "يظهر للعميل المبلغ ونسبة التوفير بشكل بصري جذاب يحفز القرار الشرائي الفوري في صفحات العروض والتخفيضات.",
      code: `{% if product.compare_at_price > product.price %}
  {% assign savings = product.compare_at_price | minus: product.price %}
  {% assign discount_pct = savings | times: 100.0 | divided_by: product.compare_at_price | round %}
  <span class="badge-sale bg-emerald-600 text-white font-black px-3 py-1 rounded-full">
    وفر {{ discount_pct }}% ({{ savings | money }})
  </span>
{% endif %}`
    }
  ];

  // =====================================================================
  // 6. بيانات حاسبة ومخطط متجر شوبيفاي التفاعلي (Shopify Store Planner)
  // =====================================================================
  const calcStoreTypes = [
    {
      title: "متجر براند ناشئ أو منتج رابح (Starter / Single Brand)",
      arch: "Shopify OS 2.0 Custom RTL Theme",
      duration: "5 - 8 أيام عمل",
      desc: "مثالي لإطلاق براند جديد أو حملة إعلانية سريعة بتصميم فاخر ونموذج شراء سريع."
    },
    {
      title: "متجر إلكتروني متكامل متعدد الأقسام (Growth Pro Store)",
      arch: "Advanced Custom Liquid + CRO Suite",
      duration: "10 - 15 يوم عمل",
      desc: "متجر شامل للأزياء، العطور، التجميل، أو الإلكترونيات مع ربط الدفع، التقسيط، الشحن، والـ SEO."
    },
    {
      title: "متجر خارق السرعة بـ Next.js (Headless Shopify Enterprise)",
      arch: "Next.js 15 Front-End + Shopify Storefront API",
      duration: "3 - 4 أسابيع",
      desc: "أعلى معمارية تقنية في العالم؛ سرعة فتح 0.5 ثانية وتصميم تفاعلي حصري 100%."
    },
    {
      title: "تطوير وتسريع متجر شوبيفاي حالي (Store Redesign & Optimization)",
      arch: "Liquid Code Refactoring + Speed & SEO Fix",
      duration: "5 - 10 أيام عمل",
      desc: "إعادة تصميم متجرك الحالي، إصلاح بطء الموبايل، ورفع معدل التحويل والمبيعات."
    }
  ];

  const calcMarkets = [
    { label: "السوق المصري (EGP - Paymob / فوري / بوسطة)", gateways: "Paymob, ValU, COD, Bosta" },
    { label: "السوق السعودي (SAR - مدى / تابي / تمارا / سمسا)", gateways: "Mada, Tabby, Tamara, SMSA" },
    { label: "السوق الإماراتي أو الكويتي (AED / KWD - Stripe / KNET)", gateways: "Stripe, KNET, Tabby, Quiqup" },
    { label: "بيع دولي متعدد العملات والدول (Shopify Markets)", gateways: "Multi-Currency & DHL/Aramex" }
  ];

  const calcProductsOptions = [
    { label: "من 1 إلى 20 منتجاً (براند مركز)", setupNote: "شامل رفع وتنسيق كافة المنتجات وصورها" },
    { label: "من 20 إلى 100 منتج (متجر متوسط)", setupNote: "شامل تقسيم المجموعات والفلاتر الذكية" },
    { label: "أكثر من 100+ منتج (كتالوج ضخم)", setupNote: "شامل الاستيراد المنظم والأتمتة وتهيئة السيو" }
  ];

  const calcLangOptions = [
    { label: "اللغة العربية فقط (تعريب RTL احترافي كامل)", langCode: "Arabic RTL Native" },
    { label: "ثنائي اللغة (عربي RTL + إنجليزي LTR)", langCode: "Bilingual AR / EN + Hreflang SEO" }
  ];

  // =====================================================================
  // 7. تشخيص أسباب ضعف المبيعات في متاجر شوبيفاي وكيف نعالجها هندسياً
  // =====================================================================
  const shopifyDiagnostics = [
    {
      problem: "تراكم التطبيقات (App Bloat) التي جعلت المتجر بطيئاً جداً على الموبايل",
      symptom: "قمت بتثبيت 15 تطبيقاً في شوبيفاي (للعداد، التقييمات، الشريط المتحرك، والـ Upsell)، فأصبح المتجر يستغرق 6 ثوانٍ للفتح وتراجعت مبيعات الإعلانات.",
      engineeringFix:
        "كل تطبيق خارجي يحقن ملفات JavaScript ثقيلة في متجرك ويكلفك اشتراكاً شهرياً بالدولار. نحن نستبدل هذه التطبيقات ببرمجة الخصائص مباشرة داخل كود القالب (Native Liquid Code)، وننظف مخلفات التطبيقات القديمة لترتفع سرعة متجرك إلى فوق 95% وتوفر مئات الدولارات شهرياً.",
      resultMetric: "توفير اشتراكات التطبيقات + رفع سرعة المتجر إلى 96%+"
    },
    {
      problem: "القالب معرب بشكل سيئ والخطوط والأزرار متداخلة على شاشة الجوال",
      symptom: "المتجر يستخدم قالباً أجنبياً تم تعريبه بطريقة عشوائية، فتظهر النصوص من اليسار لليمين، وتختفي بعض الأزرار، ويشعر العميل بعدم الثقة.",
      engineeringFix:
        "نعيد هندسة ملفات الـ CSS والـ Liquid الخاصة بالقالب لبناء اتجاه عربي أصيل (True RTL Architecture) من اليمين لليسار، مع دمج خطوط عربية فاخرة متوافقة مع الهوية، وضبط أبعاد البطاقات والسلة على كافة شاشات الآيفون والأندرويد.",
      resultMetric: "مظهر براند عالمي يرفع ثقة المشتري ومعدل التحويل فوراً"
    },
    {
      problem: "سلات متروكة كثيرة (Abandoned Checkouts) والعملاء لا يكملون خطوة الدفع",
      symptom: "يدخل الزوار من إعلانات تيك توك وفيسبوك ويضيفون المنتجات للسلة، لكن 85% منهم يغادرون قبل إتمام الطلب النهائي.",
      engineeringFix:
        "نعالج ذلك بتبسيط رحلة الشراء: نبرمج سلة جانبية منزلقة (Slide Cart) تقود للـ Checkout مباشرة دون تحميل صفحة إضافية، نفعّل الدفع السريع (Apple Pay) والتقسيط (تابي/تمارا/فاليو)، أو نضيف نموذج طلب مباشر في خطوة واحدة (One-Step COD) لعملاء الدفع عند الاستلام.",
      resultMetric: "مضاعفة نسبة إتمام الطلبات وتقليل السلات المتروكة بنسبة 60%"
    },
    {
      problem: "متجر شوبيفاي لا يظهر في جوجل ويعتمد 100% على الإعلانات المدفوعة",
      symptom: "إذا أوقفت حملات الإعلانات الممولة ليوم واحد تتوقف مبيعات المتجر تماماً لعدم وجود زيارات مجانية من بحث جوجل.",
      engineeringFix:
        "نطبق خطة Shopify SEO شاملة؛ نصلح مشكلة تكرار روابط المنتجات داخل المجموعات، نبرمج Product & FAQ Schema، ونكتب أوصافاً شرائية للمجموعات والمنتجات لتتصدر الكلمات البحثية في جوجل وتجلب مبيعات مجانية يومياً.",
      resultMetric: "بناء قناة مبيعات مجانية ومستدامة من محرك بحث جوجل"
    }
  ];

  // =====================================================================
  // 8. نقل المتاجر إلى شوبيفاي بدون فقدان البيانات أو السيو (Store Migration)
  // =====================================================================
  const migrationPaths = [
    {
      fromPlatform: "الانتقال من ووكومرس (WooCommerce) إلى شوبيفاي",
      title: "تخلص من صداع السيرفرات وتحديثات الإضافات وانتقل لاستقرار شوبيفاي",
      desc: "إذا كنت تعاني من بطء ووكومرس أو توقف الموقع أثناء الحملات الإعلانية، ننقل متجرك بالكامل (المنتجات، الصور، الأقسام، العملاء، والطلبات السابقة) إلى شوبيفاي مع الحفاظ التام على ترتيبك في جوجل عبر تحويلات 301 Redirects الدقيقة."
    },
    {
      fromPlatform: "الانتقال من سلة أو زد أو إكسباند كارت إلى شوبيفاي",
      title: "امتلك حرية التخصيص الكاملة والتوسع العالمي لبراندك على شوبيفاي",
      desc: "ننقل كافة منتجاتك وبيانات عملائك إلى شوبيفاي لتستفيد من أقوى منظومة ربط إعلاني في العالم (Meta, TikTok & Google Native Integration)، وحرية تعديل الكود والتصميم بلا قيود، والبيع الدولي متعدد العملات."
    },
    {
      fromPlatform: "ترقية قالب شوبيفاي قديم إلى Online Store 2.0 أو Headless",
      title: "حدّث متجرك الحالي على شوبيفاي لأحدث تقنيات السرعة والتحويل",
      desc: "نطور متجرك الحالي على شوبيفاي دون أن يتوقف عن البيع؛ نبني التصميم الجديد على بيئة تطوير معزولة، نختبر السرعة والمميزات الجديدة، ثم ننشر التحديث بضغطة زر مع الحفاظ على كافة بياناتك وأرشفتك."
    }
  ];

  // =====================================================================
  // 9. حلول شوبيفاي حسب قطاع البراند (Industries Section)
  // =====================================================================
  const shopifyIndustries = [
    {
      sector: "الأزياء، الملابس، والعبايات",
      title: "تصميم متاجر شوبيفاي لبراندات الملابس، العبايات، والأحذية",
      desc: "قطاع الموضة يحتاج إلى عرض بصري يخطف الأنظار وسهولة في اختيار المقاس واللون. نصمم متاجر أزياء تضاهي Zara و Namshi مع جداول مقاسات تفاعلية وعينات ألوان حية.",
      deliverables: [
        "عينات ألوان وصور متغيرة لكل لون ومقاس (Color & Image Swatches)",
        "جدول مقاسات ذكي منبثق (Interactive Size Guide Popup) لتقليل المرتجعات",
        "ميزة التسوق من الإطلالة الكاملة (Shop the Look) لبيع عدة قطع معاً",
        "عرض فيديو للموديل داخل صفحة المنتج بأعلى سرعة تحميل"
      ]
    },
    {
      sector: "العطور، العود، ومستحضرات التجميل",
      title: "تصميم متاجر شوبيفاي فاخرة للعطور، البخور، ومنتجات العناية والجمال",
      desc: "في عالم العطور والتجميل، التصميم الفخم هو الذي يبيع! نبني لبراندك واجهة ملكية تبرز مكونات العطر (المقدمة، القلب، القاعدة) أو فوائد منتج العناية مع عروض المجموعات والهدايا.",
      deliverables: [
        "قسم تفاعلي مخصص لعرض الهرم العطري والمكونات بالصور",
        "نظام بناء البوكس أو المجموعة (Build Your Own Bundle / Box)",
        "عروض التوفير الذكية (اشترِ عطرين واحصل على الثالث مجاناً)",
        "ربط تابي وتمارا وفاليو لتسهيل شراء الباقات الفاخرة بالتقسيط"
      ]
    },
    {
      sector: "الإلكترونيات، الإكسسوارات، وقطع الغيار",
      title: "تطوير متاجر شوبيفاي للإلكترونيات والأجهزة الذكية ومستلزماتها",
      desc: "المتاجر التقنية تحتوي على مئات المنتجات والمواصفات الدقيقة. نبرمج قوائم ضخمة (Mega Menus) وفلاتر بحث فائقة السرعة تسهل على العميل الوصول للجهاز أو القطعة المناسبة في ثوانٍ.",
      deliverables: [
        "جداول مواصفات تقنية منظمة باستخدام Shopify Metafields",
        "محرك بحث ذكي فوري (Predictive Search) يظهر النتائج بالصور والأسعار",
        "اقتراح الإكسسوارات المكملة تلقائياً (Frequently Bought Together)",
        "إبراز شهادات الضمان والاستبدال لتعزيز ثقة المشتري"
      ]
    },
    {
      sector: "الأثاث، الديكور، والمفروشات المنزلية",
      title: "تصميم متاجر شوبيفاي لمعارض الأثاث، الإضاءة، والديكور المنزلي",
      desc: "نحول معرض الأثاث أو المفروشات الخاص بك إلى صالة عرض رقمية فاخرة تستعرض الغرف، الأبعاد الهندسية، وخيارات الأقمشة والألوان مع حساب شحن مخصص للأوزان والأحجام.",
      deliverables: [
        "نقاط تفاعلية على صور الغرف (Shoppable Image Hotspots) لعرض سعر كل قطعة",
        "تخصيص خيارات المنتج (اختيار نوع القماش، اللون، والمقاس بدقة)",
        "دعم عرض النماذج ثلاثية الأبعاد والواقع المعزز (3D & AR Models)",
        "ضبط قواعد شحن وتوصيل مخصصة للمنتجات الكبيرة حسب المدينة"
      ]
    },
    {
      sector: "القهوة المختصة، التمور، والأغذية الصحية",
      title: "تصميم متاجر شوبيفاي لمحامص القهوة، التمور الفاخرة، والمكملات",
      desc: "نصمم متاجر سريعة وشهية بصرياً لبراندات القهوة، المكسرات، التمور، والمكملات الغذائية، مع خيارات الاشتراكات الشهرية والطلب السريع المتكرر.",
      deliverables: [
        "خيارات تخصيص المنتج (مثل درجة التحميص أو نوع الطحن للقهوة)",
        "تفعيل نظام الاشتراكات الدورية والطلب المتكرر بسهولة",
        "إبراز القيم الغذائية وتاريخ الإنتاج والاعتمادات الصحية",
        "شحن سريع مبرد أو عادي مربوط مع شركات التوصيل المحلية"
      ]
    }
  ];

  // =====================================================================
  // 10. جدول المقارنة: تطوير شوبيفاي معنا vs القوالب الجاهزة العشوائية vs المنصات التقليدية
  // =====================================================================
  const shopifyComparisonTable = [
    {
      criteria: "التصميم وهوية البراند والتعريب",
      withUs: "تصميم مخصص فاخر وتعريب أصيل (True RTL) بخطوط احترافية يبني هيبة براندك",
      cheapSetup: "قالب مجاني أو مقرصن مكرر لدى آلاف المتاجر بتعريب مكسور يفقدك ثقة العميل",
      otherPlatforms: "خيارات تصميم محدودة وتتشابه جميع المتاجر في نفس الشكل التقليدي"
    },
    {
      criteria: "سرعة المتجر على الجوال",
      withUs: "سرعة قياسية (95% - 99%) لأننا نبرمج الخصائص بـ Liquid دون إغراق المتجر بالتطبيقات",
      cheapSetup: "بطيء جداً (أقل من 50%) بسبب تثبيت عشرات التطبيقات الخارجية غير المتوافقة",
      otherPlatforms: "تعاني من البطء أو التوقف المفاجئ عند زيادة ضغط الزيارات الإعلانية"
    },
    {
      criteria: "معدل التحويل وقيمة السلة (CRO & AOV)",
      withUs: "سلة منزلقة ذكية، شريط شحن مجاني، عروض كميات، ودفع في خطوة واحدة يضاعف المبيعات",
      cheapSetup: "مسار شراء تقليدي طويل ومعقد يؤدي لترك السلة قبل إتمام الدفع",
      otherPlatforms: "صفحات دفع بطيئة ومعقدة تقلل من نسبة إتمام الطلبات"
    },
    {
      criteria: "التتبع الإعلاني (Meta, TikTok & Snap Pixels)",
      withUs: "ربط هندسي كامل لـ Conversion API (Server-Side) لتتبع كل مبيعة بدقة 100%",
      cheapSetup: "ربط بدائي يفقد أكثر من 35% من قراءات المبيعات ويهدر ميزانية الإعلانات",
      otherPlatforms: "مشاكل تقنية متكررة في مزامنة الكتالوج وأحداث الشراء مع المنصات الإعلانية"
    },
    {
      criteria: "تأسيس السيو وتصدر جوجل (Shopify SEO)",
      withUs: "إصلاح برمجي لروابط الـ Canonical، تفعيل Product Schema، وتهيئة الأقسام لتصدر جوجل",
      cheapSetup: "ترك أخطاء شوبيفاي الافتراضية في تكرار الروابط مما يمنع أرشفة المتجر",
      otherPlatforms: "بنية سيو ضعيفة لا تساعد المتجر على المنافسة في الكلمات الشرائية الكبرى"
    }
  ];

  // =====================================================================
  // 11. باقات تصميم وبرمجة متاجر شوبيفاي (3 باقات احترافية)
  // =====================================================================
  const shopifyPackages = [
    {
      name: "باقة انطلاق البراند على شوبيفاي (Shopify Brand Starter)",
      badge: "مثالية للبراندات الناشئة والمتاجر الجديدة",
      featured: false,
      desc: "متجر شوبيفاي احترافي متكامل الأركان ومصمم بهوية براندك، جاهز للبيع الفوري وإطلاق حملاتك الإعلانية في أيام معدودة.",
      features: [
        "إعداد وتأسيس متجر شوبيفاي بالكامل وربط الدومين الرسمي",
        "تخصيص وتعريب احترافي كامل (RTL) لقالب OS 2.0 فائق السرعة",
        "تصميم البنرات الرئيسية وتنسيق الألوان والخطوط العربية الفاخرة",
        "إنشاء الأقسام (Collections) ورفع وتنسيق حتى 30 منتجاً بالمقاسات والصور",
        "ربط بوابات الدفع (Paymob / فوري / مدى / Stripe) والدفع عند الاستلام COD",
        "ربط شركات الشحن (بوسطة / سمسا / أرامكس) وضبط أسعار شحن المحافظات/المدن",
        "ربط بيكسل فيسبوك، تيك توك، سناب شات، و Google Analytics 4",
        "تدريب عملي كامل على إدارة الطلبات والمخزون + دعم فني مجاني"
      ],
      cta: "اطلب باقة انطلاق البراند الآن"
    },
    {
      name: "باقة شوبيفاي برو ومضاعفة المبيعات (Shopify CRO & SEO Pro)",
      badge: "الأكثر طلباً للبراندات والمتاجر الطموحة",
      featured: true,
      desc: "الحل الهندسي والتسويقي المتكامل؛ تصميم مخصص بـ Liquid، أدوات مضاعفة المبيعات داخل المتجر، وتأسيس سيو شامل لتصدر جوجل.",
      features: [
        "كل ما في باقة الانطلاق + تصميم واجهة متجر مخصصة (Custom Liquid Sections)",
        "دعم ثنائي اللغة (عربي RTL / إنجليزي LTR) وتعدد العملات للبيع المحلي والدولي",
        "برمجة سلة جانبية ذكية (Slide Cart) مع شريط الشحن المجاني التفاعلي",
        "تفعيل عروض الكميات والباقات (Bundles & Upsell) لرفع متوسط قيمة الطلب",
        "تفعيل أنظمة التقسيط (تابي Tabby، تمارا Tamara، وفاليو ValU) داخل صفحة المنتج",
        "برمجة نموذج الشراء السريع في خطوة واحدة (One-Step COD Form) عند الحاجة",
        "تأسيس سيو متقدم لمتجر شوبيفاي (Canonical Fix, Product Schema & Speed 95%+)",
        "ربط Server-Side Tracking (Conversion API) + دعم فني واستشارات مستمرة"
      ],
      cta: "ابدأ متجر شوبيفاي برو الآن"
    },
    {
      name: "باقة شوبيفاي النخبة و Headless Next.js (Shopify Enterprise Elite)",
      badge: "للبراندات الكبرى والأداء الخارق < 0.5 ثانية",
      featured: false,
      desc: "أقوى معمارية تجارة إلكترونية؛ إما تطوير قالب Liquid حصري من الصفر لشركات Shopify Plus أو بناء واجهة Headless بـ Next.js 15.",
      features: [
        "برمجة خاصة بالكامل (Custom Theme from Scratch أو Headless Next.js 15 + Storefront API)",
        "أداء قياسي خارق (99/100 على Google PageSpeed) وتحميل لحظي للصفحات",
        "تصميم تجربة مستخدم سينمائية حصرية لا مثيل لها لدى أي منافس",
        "رفع وتنسيق عدد كبير من المنتجات أو نقل متجرك القديم بالكامل (Full Migration)",
        "إعداد متاجر متعددة الدول والعملات والمخازن (Shopify Markets & B2B)",
        "ربط برمجي مخصص (API Integration) مع أنظمة الـ ERP والـ CRM والمحاسبة",
        "خطة سيو شاملة لبناء السلطة الموضوعية وتصدر الكلمات التنافسية في جوجل",
        "أولوية قصوى في التنفيذ والتطوير المستمر مع م. عمرو سالم"
      ],
      cta: "احجز باقة شوبيفاي النخبة"
    }
  ];

  // =====================================================================
  // 12. الأسئلة الشائعة الموسعة (12 سؤالاً شائعاً حول تصميم متاجر شوبيفاي)
  // =====================================================================
  const shopifyFaqs = FAQS;

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-900 overflow-x-hidden" dir="rtl">
      {/* الأيقونات العائمة والهيدر */}
      <FloatingSocials />

      {/* =====================================================================
          1. قسم الهيرو الرئيسي لخدمة شوبيفاي (SHOPIFY HERO SECTION)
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
                <FaShoppingCart className="text-emerald-600 w-4 h-4" />
                <span>تطوير متاجر شوبيفاي الاحترافية (Shopify Liquid & Headless Next.js)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.22] mb-6">
                خدمة <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">تصميم متاجر شوبيفاي</span> التي تحول براندك إلى ماكينة مبيعات عالمية
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                لا تقبل بمتجر شوبيفاي تقليدي بطيء أو معرب بشكل عشوائي! نحن نبرمج ونصمم <strong className="text-slate-900">متاجر شوبيفاي مخصصة الكود (Custom Liquid OS 2.0 & Headless Storefront)</strong> بتعريب أصيل <strong className="text-emerald-700">RTL</strong>، سرعة فتح قياسية على الجوال، وتكامل رسمي مع <strong className="text-slate-900">Paymob، فاليو، مدى، تابي، تمارا، KNET، وبوسطة وسمسا</strong> لمضاعفة مبيعاتك في مصر والخليج.
              </p>

              {/* نقاط القوة السريعة في الهيرو */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "برمجة قوالب Liquid مخصصة وتعريب RTL أصيل 100%",
                  "ربط شامل للدفع، التقسيط (Tabby/Tamara/ValU)، والشحن",
                  "سرعة أداء 96%+ بدون الاعتماد على تطبيقات تبطئ المتجر",
                  "تأسيس Shopify SEO وربط Server-Side Pixels للإعلانات"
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
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن تصميم وتطوير متجر شوبيفاي احترافي")}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تواصل عبر واتساب لتصميم متجر شوبيفاي"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>أطلق متجرك الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم متاجر شوبيفاي"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف باقات شوبيفاي</span>
                  <FaArrowLeft className="w-4 h-4 text-emerald-400" />
                </a>
              </div>
            </motion.div>

            {/* العمود الأيسر: عرض فيديو المتجر ولوحة مبيعات Shopify Live */}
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
                    shopify-plus-storefront.liquid
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-slate-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title="تصميم وتطوير متاجر شوبيفاي الاحترافية"
                  />
                </div>

                {/* شريط مؤشرات متجر شوبيفاي */}
                <div className="p-4 bg-slate-900 text-white grid grid-cols-3 gap-2 text-center border-t-2 border-emerald-500">
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">بنية القالب</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">OS 2.0 / Next.js</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">سرعة الجوال</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">97/100 Speed</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">التعريب والدفع</span>
                    <span className="text-xs md:text-sm font-black text-emerald-400">RTL + BNPL</span>
                  </div>
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      مطور معتمد في بيئة Shopify Partners
                    </span>
                  </div>
                  <a
                    href="#shopify-order-form"
                    title="اطلب متجرك الآن"
                    className="text-xs md:text-sm font-black text-emerald-700 hover:text-emerald-900 underline"
                  >
                    ابدأ متجرك ←
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          2. شريط الإحصائيات والأرقام القياسية (SHOPIFY STATS SECTION)
      ===================================================================== */}
      <section className="py-14 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shopifyStats.map((stat, idx) => (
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
          3. لماذا نطور متاجر شوبيفاي بطريقة هندسية تتفوق على القوالب العادية؟
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-sm font-black inline-block mb-4">
              الفرق بين المتجر الهاوي والمتجر الذي يبيع بالملايين
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا تختارنا لتصميم وبرمجة <span className="text-emerald-600">متجر شوبيفاي الخاص بك</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              الكثيرون يمكنهم فتح حساب على شوبيفاي وتركيب قالب جاهز، لكن النتيجة غالباً تكون متجراً بطيئاً، غير متناسق بالعربية، ومثقلاً باشتراكات التطبيقات. نحن نقدم لك <strong className="text-slate-900">هندسة برمجية وتجارية متكاملة</strong> تجعل متجرك يتفوق منذ اليوم الأول:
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
                    <FaCubes className="w-8 h-8 text-emerald-400" />
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      مميزات بيعية مبرمجة داخل القالب مجاناً (بدون اشتراكات تطبيقات!)
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    بدلاً من دفع 100$ شهرياً لتطبيقات خارجية تبطئ متجرك، نقوم ببرمجة أهم أدوات زيادة المبيعات مباشرة داخل كود القالب (Native Liquid):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      "شريط الشحن المجاني التفاعلي بالسلة",
                      "حزم وعروض الكميات (Bundle Offers)",
                      "عداد تنازلي للعروض الحصرية",
                      "جدول المقاسات الذكي (Size Guide)",
                      "عينات الألوان والصور (Color Swatches)",
                      "زر الشراء السريع المثبت بالجوال",
                      "شارات الثقة والدفع الآمن تحت السلة",
                      "تواصل واتساب مباشر باسم المنتج"
                    ].map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3 py-2 rounded-xl text-xs font-black"
                      >
                        ✓ {feat}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400">
                  <div>
                    <h4 className="font-black text-white text-base md:text-lg">
                      هل لديك براند وتريد إطلاقه على شوبيفاي؟
                    </h4>
                    <p className="text-xs md:text-sm text-emerald-200 font-bold">
                      احصل على استشارة مجانية لاختيار أنسب هيكل وبوابات دفع لمتجرك.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، لدي براند وأرغب في استشارة مجانية لبناء متجر على شوبيفاي")}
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
                  icon: <FaLanguage className="w-6 h-6 text-emerald-600" />,
                  title: "هندسة تعريب RTL أصيلة وثنائية اللغة (عربي / إنجليزي)",
                  desc: "نضبط اتجاهات القالب بالكامل لتعمل بالعربية بأناقة تامة وخطوط فخمة، مع إمكانية التبديل للإنجليزية والبيع بعدة عملات بضغطة زر."
                },
                {
                  icon: <FaBolt className="w-6 h-6 text-emerald-600" />,
                  title: "سرعة تصفح خارقة تضاعف عائد إعلانات TikTok & Meta",
                  desc: "ننظف أكواد القالب ونضغط الصور والأيقونات ليفتح متجرك في أقل من ثانية على الجوال، مما يمنع تسرب الزوار القادمين من الإعلانات الممولة."
                },
                {
                  icon: <FaCreditCard className="w-6 h-6 text-emerald-600" />,
                  title: "خبرة كاملة في بوابات الدفع والشحن في مصر والخليج",
                  desc: "نتولى عنك عناء الربط التقني مع Paymob، فاليو، فوري، وبوسطة في مصر، أو مدى، تابي، تمارا، KNET، وسمسا وأرامكس في السعودية والإمارات والكويت."
                },
                {
                  icon: <FaSearchDollar className="w-6 h-6 text-emerald-600" />,
                  title: "تأسيس Shopify SEO لتصدر بحث جوجل مجاناً",
                  desc: "نعالج مشاكل الأرشفة الافتراضية في شوبيفاي، ونضبط الـ Schema والـ Meta Tags لتظهر منتجاتك بالأسعار والتقييمات في الصفحة الأولى لجوجل."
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
          4. الخدمات الثمانية المتكاملة في تطوير متاجر شوبيفاي (8 CORE SERVICES)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول شوبيفاي متكاملة من التأسيس حتى التصدر
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا الاحترافية في <span className="text-emerald-600">تطوير متاجر شوبيفاي</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نغطي كافة الاحتياجات التقنية، التصميمية، والتسويقية لبناء متجر إلكتروني عالمي المستوى:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shopifyServices.map((srv, idx) => (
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
          5. مقارنة معمارية شوبيفاي: Custom Liquid vs Headless Next.js (ARCHITECTURE TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              اختر المعمارية التقنية التي تناسب طموح براندك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              تطوير <span className="text-emerald-400">Shopify Liquid OS 2.0</span> أم <span className="text-emerald-400">Headless Next.js</span>؟
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              نمتلك الخبرة الهندسية في بناء متاجر شوبيفاي بكافة المستويات التقنية العالمية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {shopifyArchitectures.map((arch, idx) => (
              <button
                key={idx}
                onClick={() => setActiveArchTab(idx)}
                className={`p-5 rounded-2xl font-black text-xs md:text-base transition-all border-2 text-right flex flex-col justify-between ${
                  activeArchTab === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">⚙️ معمارية التطوير</span>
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
                    {shopifyArchitectures[activeArchTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {shopifyArchitectures[activeArchTab].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {shopifyArchitectures[activeArchTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {shopifyArchitectures[activeArchTab].specs.map((spec, sIdx) => (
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
                      {shopifyArchitectures[activeArchTab].recommendedFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaLaptopCode className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    اختر هذه المعمارية لمتجرك
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    تحدث معنا الآن لمناقشة تفاصيل براندك والحصول على عرض سعر لتنفيذ متجرك بهذه التقنية.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، أرغب في بناء متجر شوبيفاي بمعمارية (${shopifyArchitectures[activeArchTab].tabName})`)}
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
          6. منظومة الربط المالي والشحن حسب الدولة (COUNTRY PAYMENT & SHIPPING TABS)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              ربط رسمي متكامل لبوابات الدفع والشحن
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              منظومة الدفع والشحن في شوبيفاي لـ <span className="text-emerald-600">مصر، السعودية، الإمارات، والكويت</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر دولتك المستهدفة لتستعرض بوابات الدفع والتقسيط وشركات الشحن التي نربطها في متجر شوبيفاي الخاص بك:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {countryPaymentEcosystems.map((eco, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCountryPaymentTab(idx)}
                className={`p-4 rounded-2xl border-2 text-right font-black text-xs md:text-sm transition-all flex flex-col justify-between ${
                  activeCountryPaymentTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg scale-[1.02]"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className="text-xl mb-1 block">{eco.flag}</span>
                <span>{eco.country}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">
              {countryPaymentEcosystems[activeCountryPaymentTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {countryPaymentEcosystems[activeCountryPaymentTab].desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* بوابات الدفع والتقسيط */}
              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-400 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4 border-b border-emerald-100 pb-3">
                  <FaCreditCard className="text-emerald-600 w-6 h-6" />
                  <h4 className="font-black text-slate-900 text-lg">بوابات الدفع والتقسيط (BNPL)</h4>
                </div>
                <ul className="space-y-3">
                  {countryPaymentEcosystems[activeCountryPaymentTab].paymentGateways.map((pg, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-black text-slate-800">
                      <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{pg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* شركات الشحن واللوجستيات */}
              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-400 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4 border-b border-emerald-100 pb-3">
                  <FaTruck className="text-emerald-600 w-6 h-6" />
                  <h4 className="font-black text-slate-900 text-lg">شركات الشحن وإصدار البوالص</h4>
                </div>
                <ul className="space-y-3">
                  {countryPaymentEcosystems[activeCountryPaymentTab].shippingPartners.map((sp, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-black text-slate-800">
                      <FaCheckCircle className="text-emerald-600 w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم متجر شوبيفاي مهيأ لـ (${countryPaymentEcosystems[activeCountryPaymentTab].country}) مع ربط الدفع والشحن`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>اطلب تجهيز متجرك لهذا السوق الآن</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. حاسبة ومخطط متجر شوبيفاي التفاعلي (SHOPIFY STORE PLANNER)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أداة تخطيط متجر شوبيفاي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              خطط مواصفات <span className="text-emerald-600">متجر شوبيفاي الخاص بك</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              حدد نوع المتجر، السوق المستهدف، وحجم المنتجات لتحصل على المواصفات التقنية والمدة الزمنية للتنفيذ:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border-4 border-emerald-500 rounded-3xl p-6 md:p-8 space-y-6 shadow-lg">
              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  1. اختر نوع متجر شوبيفاي المطلوب:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcStoreTypes.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcStoreType(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        calcStoreType === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {st.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  2. اختر السوق وبوابات الدفع والشحن:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcMarkets.map((mk, idx) => (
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
                  3. عدد المنتجات المبدئي عند الإطلاق:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {calcProductsOptions.map((po, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcProductsCount(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcProductsCount === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs mb-1">{po.label}</div>
                      <div className="text-[10px] opacity-80 font-bold">{po.setupNote}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  4. نظام اللغات المطلوب في المتجر:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {calcLangOptions.map((lo, idx) => (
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

            {/* ملخص مواصفات متجر شوبيفاي */}
            <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-emerald-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                ملخص خطة متجر شوبيفاي
              </div>
              <h3 className="text-xl md:text-2xl font-black text-emerald-400 mb-3">
                {calcStoreTypes[calcStoreType].title}
              </h3>
              <p className="text-slate-300 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {calcStoreTypes[calcStoreType].desc}
              </p>

              <div className="space-y-3 border-t border-b border-slate-700 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">معمارية البناء:</span>
                  <span className="font-black text-white">{calcStoreTypes[calcStoreType].arch}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">المدة المتوقعة:</span>
                  <span className="font-black text-emerald-400">{calcStoreTypes[calcStoreType].duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">الربط المالي والشحن:</span>
                  <span className="font-black text-white">{calcMarkets[calcTargetMarket].gateways}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">نطاق المنتجات:</span>
                  <span className="font-black text-emerald-300">{calcProductsOptions[calcProductsCount].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">نظام اللغات:</span>
                  <span className="font-black text-white">{calcLangOptions[calcLanguageSetup].langCode}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  `مرحباً م. عمرو، قمت بتخطيط متجر شوبيفاي:\n- النوع: ${calcStoreTypes[calcStoreType].title}\n- السوق: ${calcMarkets[calcTargetMarket].label}\n- المنتجات: ${calcProductsOptions[calcProductsCount].label}\n- اللغات: ${calcLangOptions[calcLanguageSetup].label}\nأرغب في معرفة عرض السعر والبدء.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>احصل على تسعيرة هذا المتجر الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. مختبر أكواد Shopify Liquid المخصصة (LIQUID CODE LAB)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              كود نقي بدون تطبيقات خارجية ثقيلة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              مختبر برمجة <span className="text-emerald-400">Shopify Liquid</span> لرفع المبيعات والسرعة
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              شاهد نماذج من الأكواد المخصصة التي نزرعها داخل قالب شوبيفاي الخاص بك لزيادة المبيعات وإصلاح السيو دون تحميل أي تطبيق يبطئ المتجر:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              {liquidCodeExamples.map((ex, idx) => (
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
                  snippets/amr-custom-feature.liquid
                </span>
              </div>

              <div className="p-6 font-mono text-xs md:text-sm text-emerald-300 overflow-x-auto leading-relaxed" dir="ltr">
                <pre>{liquidCodeExamples[activeCodeSnippetTab].code}</pre>
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-300">
                  ✓ صفر تأثير على سرعة التحميل + صفر اشتراك شهري
                </span>
                <a
                  href={getWhatsappLink("مرحباً م. عمرو، أريد تطوير متجر شوبيفاي بأكواد Liquid مخصصة وسريعة")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  اطلب تطوير متجرك الآن ←
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. تشخيص مشاكل متاجر شوبيفاي الحالية وكيف نعالجها هندسياً
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول جذرية لمشاكل متاجر شوبيفاي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              هل لديك متجر شوبيفاي حالي يعاني من <span className="text-emerald-600">البطء أو ضعف المبيعات</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اضغط على المشكلة لترى كيف نقوم بإصلاحها وتطوير متجرك ليحقق أقصى مبيعات:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {shopifyDiagnostics.map((diag, idx) => (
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
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">المشكلة التي تواجهها:</span>
                <p className="text-slate-800 font-black text-base md:text-lg mb-5 bg-white p-4 rounded-xl border border-emerald-200">
                  &ldquo;{shopifyDiagnostics[activeDiagnosticTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-black text-emerald-700 uppercase block mb-1">الحل الهندسي الذي ننفذه لمتجرك:</span>
                <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                  {shopifyDiagnostics[activeDiagnosticTab].engineeringFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl border-2 border-emerald-400 text-center">
                <FaChartLine className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <div className="text-xs text-emerald-200 font-bold mb-2">النتيجة المباشرة:</div>
                <div className="text-lg font-black text-white mb-6">
                  {shopifyDiagnostics[activeDiagnosticTab].resultMetric}
                </div>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أعاني في متجر شوبيفاي من (${shopifyDiagnostics[activeDiagnosticTab].problem}) وأريد إصلاحها`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-emerald-50 text-slate-900 font-black py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>اطلب إصلاح متجرك الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. حلول شوبيفاي حسب قطاع البراند (INDUSTRIES SECTION)
      ===================================================================== */}
      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تخصيص كامل يناسب طبيعة منتجاتك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              متاجر شوبيفاي مفصلة لكل <span className="text-emerald-600">قطاع وتخصص تجاري</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر مجال براندك لتستعرض الخصائص البيعية والتقنية التي نبرمجها خصيصاً لمتجرك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {shopifyIndustries.map((ind, idx) => (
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
                {shopifyIndustries[activeIndustryTab].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {shopifyIndustries[activeIndustryTab].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                أبرز الخصائص التي نوفرها لمتجرك في هذا القطاع:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {shopifyIndustries[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(`مرحباً م. عمرو، لدي براند في مجال (${shopifyIndustries[activeIndustryTab].sector}) وأريد تصميم متجر شوبيفاي احترافي`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب متجر شوبيفاي لبراندك الآن</span>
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
              مقارنة بين <span className="text-emerald-600">تطوير شوبيفاي معنا</span> والطرق التقليدية
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              لماذا تحقق المتاجر المهندسة لدينا مبيعات وأرباحاً تفوق القوالب العشوائية؟
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-base">معيار المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-emerald-400 bg-slate-800">
                      متجر شوبيفاي احترافي معنا (Custom Liquid & CRO)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-300">
                      إعداد شوبيفاي عشوائي للهواة
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-400">
                      المنصات التقليدية المحدودة
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {shopifyComparisonTable.map((row, idx) => (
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
                        {row.cheapSetup}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-sm">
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

      {/* =====================================================================
          12. الباقات والعروض (3 SHOPIFY PACKAGES SECTION)
      ===================================================================== */}
      <section id="packages" className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              استثمار متكامل لإطلاق وتوسيع براندك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم وبرمجة متاجر شوبيفاي</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الباقة المناسبة لحجم براندك، شاملة التصميم، التعريب، ربط الدفع والشحن، والتدريب الكامل:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {shopifyPackages.map((pkg, idx) => (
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
          13. نموذج طلب متجر شوبيفاي المباشر للواتساب (SHOPIFY ORDER FORM)
      ===================================================================== */}
      <section
        id="shopify-order-form"
        className="py-24 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="bg-white text-slate-900 rounded-3xl border-4 border-emerald-500 p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 px-4 py-1 rounded-full text-xs font-black inline-block mb-3">
                ابدأ متجرك اليوم مع استشارة مجانية
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-3">
                اطلب بناء أو تطوير <span className="text-emerald-600">متجر شوبيفاي الخاص بك</span>
              </h2>
              <p className="text-slate-600 font-bold text-sm md:text-base">
                سجل بياناتك وحدد مجال براندك، وسنفتح لك محادثة واتساب مباشرة بالبيانات للرد عليك فوراً بخطة العمل وعرض السعر:
              </p>
            </div>

            <form onSubmit={handleShopifyFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    الاسم الكامل / اسم البراند <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="اسمك أو اسم المتجر"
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
                      placeholder="name@brand.com"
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
                    مجال المنتجات أو البراند
                  </label>
                  <select
                    value={brandCategory}
                    onChange={(e) => setBrandCategory(e.target.value)}
                    className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 px-4 text-sm font-black text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="أزياء، ملابس، أو عبايات">أزياء، ملابس، أو عبايات</option>
                    <option value="عطور، عود، أو مستحضرات تجميل وعناية">عطور، عود، أو مستحضرات تجميل وعناية</option>
                    <option value="أحذية، شنط، أو إكسسوارات ومجوهرات">أحذية، شنط، أو إكسسوارات ومجوهرات</option>
                    <option value="إلكترونيات، أجهزة، أو مستلزمات ذكية">إلكترونيات، أجهزة، أو مستلزمات ذكية</option>
                    <option value="أثاث، ديكور منزلي، أو مفروشات">أثاث، ديكور منزلي، أو مفروشات</option>
                    <option value="قهوة مختصة، أغذية، أو مكملات">قهوة مختصة، أغذية، أو مكملات</option>
                    <option value="مجال آخر / متجر شامل">مجال آخر / متجر شامل</option>
                  </select>
                </div>

                <div>
                  <label className="block font-black text-slate-900 text-xs md:text-sm mb-2">
                    ما هي الخدمة المطلوبة؟
                  </label>
                  <select
                    value={storeGoal}
                    onChange={(e) => setStoreGoal(e.target.value)}
                    className="w-full bg-[#f5f7f5] border-2 border-emerald-300 focus:border-emerald-600 rounded-2xl py-3.5 px-4 text-sm font-black text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="إنشاء متجر شوبيفاي جديد متكامل من الصفر">إنشاء متجر شوبيفاي جديد متكامل من الصفر</option>
                    <option value="تطوير وتعريب وتسريع متجر شوبيفاي حالي">تطوير وتعريب وتسريع متجر شوبيفاي حالي</option>
                    <option value="بناء متجر Headless Shopify بـ Next.js 15">بناء متجر Headless Shopify بـ Next.js 15</option>
                    <option value="نقل متجري من منصة أخرى إلى شوبيفاي">نقل متجري من منصة أخرى إلى شوبيفاي</option>
                    <option value="ربط بوابات الدفع والشحن وتأسيس السيو">ربط بوابات الدفع والشحن وتأسيس السيو</option>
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
          14. الدليل الشامل والـ SEO Content المعمق لتصميم متاجر شوبيفاي
      ===================================================================== */}
      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            الدليل الشامل لتصميم وتطوير متاجر شوبيفاي (Shopify) الناجحة في 2026
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              أصبحت منصة <strong className="text-slate-900">شوبيفاي (Shopify)</strong> العمود الفقري لأنجح العلامات التجارية والمتاجر الإلكترونية في مصر، المملكة العربية السعودية، الإمارات، والكويت. السر وراء هذا الاكتساح هو أن شوبيفاي تمنح صاحب البراند بنية تحتية سحابية لا تسقط أبداً، وتجربة شراء على الجوال هي الأسرع عالمياً. ولكن للاستفادة القصوى من هذه القوة، تحتاج إلى <strong className="text-emerald-700">شركة تصميم متاجر شوبيفاي</strong> تتقن لغة <strong className="text-slate-900">Shopify Liquid</strong> وتفهم سلوك المشتري العربي.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. لماذا يفشل المتجر المبني بالتطبيقات العشوائية وينجح المتجر المبرمج بـ Liquid؟
            </h3>
            <p>
              يلجأ غير المتخصصين إلى تثبيت تطبيق خارجي لكل ميزة بسيطة في المتجر، مما يؤدي إلى تحميل عشرات ملفات الجافاسكريبت الخارجية التي تبطئ فتح المتجر على الجوال وتستنزف ميزانية صاحب المتجر باشتراكات شهرية بالدولار. نحن نعكس هذه المعادلة تماماً؛ حيث نقوم ببرمجة الخصائص البيعية والتسويقية مباشرة داخل كود القالب الأساسي، لتحصل على متجر خفيف كالريشة يفتح في أقل من ثانية واحدة وبدون مصاريف تطبيقات شهرية.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. التكامل مع منظومة الدفع والتقسيط والشحن في مصر والخليج
            </h3>
            <p>
              توطين متجر شوبيفاي (Store Localization) هو مفتاح مضاعفة معدل التحويل. عندما يدخل العميل في مصر ويجد الدفع متاحاً عبر <strong className="text-slate-900">فودافون كاش و Paymob وفوري وتقسيط فاليو والشحن عبر بوسطة</strong>، أو يدخل العميل في السعودية والإمارات والكويت ويجد <strong className="text-emerald-700">مدى، Apple Pay، كي نت KNET، وتقسيط تابي وتمارا</strong>، فإن حاجز التردد يختفي تماماً وتكتمل عملية الشراء في ثوانٍ.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. مستقبل التجارة الإلكترونية: Headless Shopify مع Next.js 15
            </h3>
            <p>
              للشركات والبراندات التي تطمح لأداء يتجاوز حدود القوالب التقليدية، نقدم تقنية <strong className="text-slate-900">Headless Commerce</strong> عبر ربط واجهة أمامية مبنية بـ <strong className="text-emerald-700">Next.js 15</strong> مع محرك شوبيفاي الخلفي (Storefront API). هذه المعمارية تمنحك أسرع متجر إلكتروني على وجه الأرض مع صدارة مطلقة في نتائج بحث جوجل (SEO).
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
              إجابات شاملة لكل استفساراتك حول شوبيفاي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم متاجر شوبيفاي</span>
            </h2>
          </div>

          <div className="space-y-4">
            {shopifyFaqs.map((faq, idx) => (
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
            هل أنت مستعد لإطلاق متجر شوبيفاي يحقق مبيعات استثنائية؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على استشارة مجانية شاملة وعرض سعر مخصص لبناء أو تطوير متجر شوبيفاي الخاص ببراندك بأعلى معايير السرعة والـ CRO.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم وتطوير متجر شوبيفاي احترافي")}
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