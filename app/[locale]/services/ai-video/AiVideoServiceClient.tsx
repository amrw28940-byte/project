"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import FloatingSocials from "@/components/FloatingSocials";
import LazyVideo from "@/components/LazyVideo";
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

export default function AiVideoServiceClient() {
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

  const whatsappNumber = "2010120347946";
  const displayPhone = "010120347946";

  const getWhatsappLink = (customMessage: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
  };

  const aiVideoStats = [
    {
      number: "-75%",
      label: "توفير في تكلفة الإنتاج الإعلاني",
      desc: "مقارنة بتكاليف الكاميرات، الاستوديوهات، والممثلين التقليديين",
      icon: <FaFileInvoiceDollar className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "4K UHD",
      label: "جودة سينمائية فائقة الواقعية",
      desc: "دمج احترافي لأقوى محركات توليد الفيديو والمونتاج البصري",
      icon: <FaFilm className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "3.5s",
      label: "قوة الخطف البصري (Thumb-Stop)",
      desc: "مشاهد افتتاحية مبهرة تجبر المشاهد على التوقف ومتابعة الإعلان",
      icon: <FaEye className="w-8 h-8 text-emerald-400" />
    },
    {
      number: "4.2X",
      label: "مضاعفة التفاعل والمبيعات (ROAS)",
      desc: "سيناريوهات بيعية مدروسة تحول المشاهدين إلى عملاء فعليين",
      icon: <FaChartLine className="w-8 h-8 text-emerald-400" />
    }
  ];

  const aiVideoServices = [
    {
      icon: <FaShoppingCart className="w-9 h-9" />,
      title: "إعلانات المنتجات السينمائية (AI Product Commercials)",
      badge: "الأكثر طلباً للمتاجر والبراندات",
      description:
        "نأخذ صورة ثابتة لمنتجك الحقيقي (زجاجة عطر، عبوة قهوة، منتج تجميل، ساعة، أو قطعة أزياء) ونحولها إلى إعلان تلفزيوني وسينمائي مبهر وسط بيئات خرافية (شلالات، فضاء، قصور فاخرة، أو مؤثرات بصرية) تخطف أنفاس المشاهد.",
      features: [
        "الحفاظ التام 100% على شكل وشعار وتفاصيل منتجك الحقيقي",
        "تحريك سينمائي للكاميرا والإضاءة والبيئة المحيطة بالمنتج",
        "إضافة مؤثرات صوتية محيطية (SFX) وموسيقى حماسية مرخصة",
        "تسليم الفيديو بمقاسات الجوال (9:16) والعرض (16:9) بأعلى دقة"
      ]
    },
    {
      icon: <FaUsers className="w-9 h-9" />,
      title: "فيديوهات المتحدثين الافتراضيين والـ UGC (AI Avatars & Spokespersons)",
      badge: "مقدمو برامج ومؤثرون بالـ AI",
      description:
        "بدلاً من البحث عن موديلز أو مؤثرين بتكاليف باهظة، نبتكر لشركتك متحدثاً رسمياً افتراضياً فائق الواقعية (بملامح خليجية، مصرية، أو عالمية) يتحدث بطلاقة وتزامن حركة شفاه مثالي (Lip-Sync) لشرح خدماتك أو الترويج لمنتجك.",
      features: [
        "شخصيات واقعية جداً بملابس رسمية، طبية، أو كاجوال حسب مجالك",
        "تزامن دقيق لحركة الشفاه وتعبيرات الوجه وحركة اليدين",
        "إمكانية استنساخ صورتك أو صوتك الشخصي (Digital Twin) لتقديم محتواك",
        "مثالي لإعلانات الـ UGC، الفيديوهات الطبية، والكورسات التعليمية"
      ]
    },
    {
      icon: <FaMobileAlt className="w-9 h-9" />,
      title: "فيديوهات Reels & TikTok & Shorts عالية الانتشار",
      badge: "نمو سريع ومبيعات فورية",
      description:
        "نصمم وننتج مقاطع فيديو قصيرة عمودية (Vertical Short-Form Videos) مصممة خصيصاً لخوارزميات تيك توك، إنستجرام ريلز، يوتيوب شورتس، وسناب شات، مع كابشن تفاعلي ديناميكي ومؤثرات بصرية تحافظ على المشاهد حتى آخر ثانية.",
      features: [
        "خطاف بصري وصوتي (Viral Hook) في أول ثانيتين لمنع التمرير",
        "كتابة نصوص متحركة (Dynamic Captions) بألوان هويتك التجارية",
        "دمج لقطات AI مذهلة مع شاشات موقعك أو تطبيقك (B-Roll)",
        "إيقاع مونتاج سريع يضاعف معدل إكمال الفيديو ومشاركته"
      ]
    },
    {
      icon: <FaBuilding className="w-9 h-9" />,
      title: "فيديوهات المشاريع العقارية والمعمارية (AI Real Estate Films)",
      badge: "مخصص للمطورين والوسطاء العقاريين",
      description:
        "نحول المخططات الهندسية والصور الثابتة للكمبوندات والمشاريع تحت الإنشاء (Off-Plan) في الرياض، دبي، والقاهرة إلى جولات فيديو سينمائية حية تظهر الفخامة، الحياة العائلية، والإطلالات الساحرة لاقتناص المستثمرين.",
      features: [
        "تحريك الصور المعمارية الثابتة (3D Renders) إلى لقطات فيديو حية",
        "إضافة حركة طبيعية للأشخاص، السيارات الفارهة، الإضاءة، والمياه",
        "تعليق صوتي فخم باللغتين العربية والإنجليزية يخاطب المستثمرين",
        "إبراز موقع المشروع، خطط السداد، وأرقام التواصل بشكل أنيق"
      ]
    },
    {
      title: "الفيديوهات التعريفية للشركات والمصانع (Corporate AI Videos)",
      badge: "بروفايل شركة مرئي بمعايير عالمية",
      description:
        "نقدم للشركات القابضة، المصانع، شركات المقاولات، ومكاتب الاستشارات فيديو تعريفي مؤسسي (Company Profile Video) يروي قصة الشركة، حجم أعمالها، ورؤيتها المستقبلية بمشاهد سينمائية فخمة دون الحاجة لطاقم تصوير ميداني.",
      features: [
        "كتابة سكريبت مؤسسي رصين يبرز نقاط القوة والريادة لشركتك",
        "توليد مشاهد واقعية تحاكي المصانع، المكاتب، والمشاريع الكبرى",
        "دمج الشعار والهوية البصرية والأرقام الإحصائية للشركة باحترافية",
        "متوفر بنسخ متعددة اللغات للعرض في المؤتمرات والموقع الإلكتروني"
      ]
    },
    {
      icon: <FaLaptopCode className="w-9 h-9" />,
      title: "فيديوهات شرح المواقع والتطبيقات والـ SaaS (Explainer Videos)",
      badge: "لتبسيط الخدمات التقنية والمنصات",
      description:
        "إذا كان لديك تطبيق جوال، منصة رقمية، أو خدمة تقنية، نصمم لك فيديو شرح تفاعلي يدمج بين شخصيات الذكاء الاصطناعي ولقطات حية لواجهة موقعك أو تطبيقك لتوضيح سهولة الاستخدام وتحفيز العميل على التسجيل الفوري.",
      features: [
        "عرض احترافي لشاشات الموقع أو التطبيق داخل موك أب ثلاثي الأبعاد",
        "شرح خطوة بخطوة لكيفية التسجيل أو الطلب بأسلوب مبسط وممتع",
        "إبراز المزايا التنافسية للمنصة وسرعة أدائها أمام المستخدم",
        "مثالي لوضعه في قسم الهيرو بموقعك أو في صفحات الهبوط الإعلانية"
      ]
    },
    {
      icon: <FaMicrophoneAlt className="w-9 h-9" />,
      title: "الهندسة الصوتية والدوبلاج الذكي بجميع اللهجات (AI Voiceover & Dubbing)",
      badge: "لهجات عربية أصيلة + 30 لغة عالمية",
      description:
        "نوفر تعليقاً صوتياً احترافياً بنبرات بشرية طبيعية 100% (حماسية، إعلانية، وثائقية، أو هادئة) مع إمكانية دبلجة وترجمة فيديوهاتك الحالية إلى أي لغة في العالم مع الحفاظ على نفس نبرة الصوت وتزامن الشفاه.",
      features: [
        "إتقان تام للهجة السعودية، الإماراتية، الكويتية، والمصرية، والفصحى",
        "تحكم كامل في الوقفات، التشكيل اللغوي، والانفعالات الصوتية",
        "هندسة صوتية ومكساج احترافي مع المؤثرات الصوتية والموسيقى",
        "ترجمة ودبلجة فورية للفيديوهات لاستهداف الأسواق الأجنبية"
      ]
    },
    {
      icon: <FaFilm className="w-9 h-9" />,
      title: "القصص الإعلانية والأنيميشن ثلاثي الأبعاد (3D AI Storytelling)",
      badge: "إبداع بصري خارج الصندوق",
      description:
        "نبتكر إعلانات قصصية بأنماط بصرية فريدة (مثل نمط Pixar ثلاثي الأبعاد، الأنمي، الخيال العلمي، أو اللقطات التاريخية) لربط جمهورك عاطفياً بعلامتك التجارية وجعل إعلانك حديث السوشيال ميديا.",
      features: [
        "ثبات كامل لملامح وملابس الشخصيات عبر جميع مشاهد القصة (Character Consistency)",
        "بناء عوالم خيالية أو مستقبلية مخصصة بالكامل لهوية براندك",
        "مناسب جداً لحملات التوعية، المطاعم، منتجات الأطفال، والعروض الموسمية",
        "جودة ريندر وإضاءة سينمائية تضاهي استوديوهات الإنتاج العالمية"
      ]
    }
  ];

  const videoPlatforms = [
    {
      platformName: "إعلانات تيك توك وإنستجرام ريلز (TikTok & Instagram Reels)",
      badge: "مقاس عمودي 9:16 | إيقاع خاطف",
      title: "فيديوهات AI مصممة لتصدر الـ Trend ومضاعفة المبيعات على تيك توك وريلز",
      description:
        "في تيك توك وريلز، القرار يتخذ في أول 1.5 ثانية! نصمم فيديوهات ذكاء اصطناعي تبدأ بمشهد بصري غير مألوف (Visual Hook) يكسر نمط التصفح، يليه عرض سريع ومباشر للمشكلة والحل الذي يقدمه منتجك، مع نصوص متحركة واضحة ودعوة صريحة للشراء.",
      specs: [
        "الأبعاد: عمودي كامل (1080x1920 - 9:16) يملأ شاشة الجوال",
        "المدة المثالية: من 15 إلى 45 ثانية بأعلى معدل احتفاظ بالجمهور (Retention)",
        "تغيير المشهد أو الزاوية كل 2 إلى 3 ثوانٍ لمنع ملل المشاهد",
        "مراعاة المناطق الآمنة (Safe Zones) لعدم تغطية الأزرار على النصوص"
      ],
      bestFor: "المتاجر الإلكترونية، البراندات، العيادات، المطاعم، وصناع المحتوى التقني والتجاري."
    },
    {
      platformName: "إعلانات سناب شات ومواسم الخليج (Snapchat Ads)",
      badge: "محبب جداً للجمهور السعودي والخليجي",
      title: "فيديوهات إعلانية بلهجة خليجية وتصميم يناسب مستخدمي سناب شات",
      description:
        "يُعد سناب شات المنصة الإعلانية الأقوى تأثيراً ومبيعات في السعودية، الكويت، والإمارات. ننتج فيديوهات AI تجمع بين الطابع الواقعي القريب من المستخدم (UGC Style) وبين الفخامة البصرية للمنتجات، مع تعليق صوتي باللهجة السعودية أو الخليجية البيضاء يحفز على رفع الشاشة للطلب الفوري.",
      specs: [
        "تصميم مخصص لزر (ارفع الشاشة للأعلى / Swipe Up) في أسفل الفيديو",
        "تعليق صوتي خليجي متقن بنبرة ودودة ومقنعة تزيد الثقة",
        "عرض واضح للسعر، الخصم، وتوفر الدفع عبر مدى وتابي وتمارا و KNET",
        "سرعة إيقاع تناسب طبيعة المشاهدة السريعة لقصص سناب شات"
      ],
      bestFor: "متاجر العطور والعود، العبايات والأزياء، عيادات التجميل والأسنان، والعقارات في الخليج."
    },
    {
      platformName: "إعلانات يوتيوب وفيسبوك (YouTube & Facebook Video Ads)",
      badge: "مقاس عرضي 16:9 أو مربع 1:1 | إقناع متكامل",
      title: "إعلانات فيديو سينمائية وشروحات تفصيلية لحملات يوتيوب وفيسبوك",
      description:
        "للخدمات الكبرى، المشاريع العقارية، الشركات B2B، والكورسات التي تحتاج إلى شرح أعمق؛ ننتج فيديوهات AI عرضية أو مربعة عالية الدقة (4K) تبني القصة التسويقية، تستعرض المزايا بالتفصيل، وتقنع العميل باتخاذ القرار الشرائي.",
      specs: [
        "الأبعاد: عرضي سينمائي (16:9) ليوتيوب والمواقع، أو (1:1 / 4:5) لفيسبوك",
        "خطاف قوي قبل ثانية التخطي (5-Second Skippable Ad Hook) في يوتيوب",
        "سرد قصصي متكامل يجمع بين المشاهد المولدة بالـ AI والإنفوجرافيك",
        "جودة صوت وصورة تليق بالعرض على شاشات الكمبيوتر والتلفزيون الذكي"
      ],
      bestFor: "شركات التطوير العقاري، المصانع، المنصات التعليمية، شركات البرمجيات، والمؤسسات الكبرى."
    },
    {
      platformName: "فيديوهات الهيرو للمواقع وصفحات الهبوط (Website & LP Videos)",
      badge: "مضغوطة هندسياً لسرعة تحميل 99%",
      title: "فيديوهات خلفية وتعريفية ترفع معدل التحويل داخل موقعك الإلكتروني",
      description:
        "بصفتنا خبراء في تطوير المواقع بـ Next.js وصفحات الهبوط، نعلم أن وجود فيديو احترافي في أول قسم بالموقع (Hero Section) يرفع معدل بقاء الزائر والتحويل بنسبة 80%. نصمم لك الفيديو ونقوم بضغطه هندسياً ليشتغل تلقائياً بأعلى نقاء دون أن يبطئ سرعة موقعك نهائياً.",
      specs: [
        "ضغط برمجي متقدم (WebM / Optimized MP4) بحجم خفيف جداً وجودة فائقة",
        "تصميم حلقات فيديو متصلة بسلاسة (Seamless Loop Videos) لخلفيات الهيرو",
        "فيديوهات مبيعات (VSL) مخصصة لصفحات الهبوط تزيد من طلبات الشراء",
        "توافق تام مع التشغيل التلقائي الصامت أو الناطق على الآيفون والأندرويد"
      ],
      bestFor: "كافة مواقع الشركات، المتاجر الإلكترونية، وصفحات الهبوط الإعلانية التي نطورها لعملائنا."
    }
  ];

  const aiEngines = [
    {
      tabName: "محركات توليد وتحريك الفيديو السينمائي",
      title: "نستخدم أقوى نماذج توليد الفيديو بالذكاء الاصطناعي في العالم (2026)",
      desc: "لا نعتمد على أداة واحدة مجانية أو بدائية؛ بل نمتلك اشتراكات احترافية في أقوى محركات السينما الرقمية والذكاء الاصطناعي العالمية، وندمج بينها للوصول إلى لقطات واقعية خالية من التشوهات.",
      tools: [
        "Runway Gen-3 Alpha Turbo (للحركة السينمائية الواقعية)",
        "OpenAI Sora & Kling AI Pro (لتوليد المشاهد المعقدة والفيزياء الدقيقة)",
        "Luma Dream Machine (لحركات الكاميرا الثلاثية الأبعاد السلسة)",
        "Midjourney v6.1 & Flux Pro (لتصميم الكادرات الأساسية بدقة 8K)",
        "Magnific AI & Topaz Video AI (لرفع الدقة والتفاصيل إلى 4K UHD)",
        "ComfyUI Custom Workflows (للحفاظ على ثبات شكل المنتج والشخصيات)"
      ]
    },
    {
      tabName: "محركات الشخصيات الناطقة والصوت البشري",
      title: "شخصيات ناطقة وأصوات بشرية لا يمكن تفريقها عن الحقيقة",
      desc: "نصنع متحدثين افتراضيين وتعليقاً صوتياً ينبض بالحياة والمشاعر، مع ضبط مخارج الحروف العربية واللهجات المحلية بدقة لغوية وهندسية كاملة.",
      tools: [
        "HeyGen Enterprise & Synthesia (للمتحدثين الافتراضيين واستنساخ الشخصيات)",
        "ElevenLabs Studio Pro (للتعليق الصوتي باللهجات العربية والعالمية)",
        "SyncLabs & LivePortrait (لمطابقة حركة الشفاه وتعبيرات الوجه بدقة)",
        "Adobe Podcast & Audition (للهندسة الصوتية وتنقية الصوت والمكساج)",
        "Suno & Udio AI Pro (لتأليف موسيقى تصويرية حصرية خالية من حقوق النشر)",
        "Epidemic Sound & Artlist (لمكتبات المؤثرات الصوتية السينمائية SFX)"
      ]
    },
    {
      tabName: "المونتاج البصري والـ Motion Graphics النهائي",
      title: "اللمسة البشرية الإبداعية التي تحول لقطات الـ AI إلى إعلان يبيع!",
      desc: "الذكاء الاصطناعي وحده لا يصنع إعلاناً ناجحاً بدون مخرج ومونتير محترف. نقوم بتجميع اللقطات المولدة بالـ AI داخل برامج المونتاج والخدع البصرية الاحترافية لإضافة النصوص، الشعارات، المؤثرات، وتصحيح الألوان.",
      tools: [
        "Adobe Premiere Pro (للمونتاج الاحترافي وضبط الإيقاع الإعلاني)",
        "Adobe After Effects (للخدع البصرية Vfx والموشن جرافيك ودمج المنتجات)",
        "DaVinci Resolve Studio (لتصحيح الألوان السينمائي Color Grading)",
        "CapCut Pro & Custom Templates (للكابشن التفاعلي السريع للـ Reels)",
        "Photoshop & Illustrator (لتجهيز طبقات المنتج والشعارات بدقة)",
        "تصدير متعدد الصيغ والمقاسات جاهز للرفع المباشر في مدير الإعلانات"
      ]
    }
  ];

  const videoStyleOptions = [
    {
      title: "إعلان منتج سينمائي (AI Product Commercial)",
      techUsed: "Midjourney + Runway Gen-3 + After Effects",
      deliveryTime: "3 - 5 أيام عمل",
      desc: "دمج منتجك الحقيقي في مشاهد سينمائية فاخرة مع تعليق صوتي ومؤثرات بصرية."
    },
    {
      title: "فيديو متحدث افتراضي / UGC (AI Avatar Video)",
      techUsed: "HeyGen Pro + ElevenLabs + Dynamic B-Roll",
      deliveryTime: "2 - 4 أيام عمل",
      desc: "شخصية واقعية تتحدث عن خدمتك أو منتجك مع استعراض لقطات حية وكابشن تفاعلي."
    },
    {
      title: "باقة فيديوهات Reels & TikTok (3 إلى 5 فيديوهات)",
      techUsed: "Kling AI + Viral Hooks + Motion Captions",
      deliveryTime: "4 - 7 أيام عمل",
      desc: "مجموعة فيديوهات إعلانية وتسويقية متنوعة الزوايا لاختبار أفضل إعلان رابح لحملتك."
    },
    {
      title: "فيلم عقاري أو مؤسسي فاخر (Corporate / Real Estate Film)",
      techUsed: "Full AI Cinema Pipeline + 4K Upscaling",
      deliveryTime: "5 - 8 أيام عمل",
      desc: "فيديو استعراضي متكامل للشركات الكبرى أو المشاريع العقارية باللغتين العربية والإنجليزية."
    }
  ];

  const durationOptions = [
    { label: "15 - 30 ثانية (خاطف للإعلانات الممولة)", scenes: "6 إلى 10 مشاهد سينمائية سريعة" },
    { label: "30 - 60 ثانية (الأكثر طلباً لـ Reels & TikTok)", scenes: "12 إلى 20 مشهداً متكاملاً" },
    { label: "60 - 90+ ثانية (شرح تفصيلي / بروفايل شركة)", scenes: "25+ مشهداً مع سرد قصصي كامل" }
  ];

  const voiceDialectOptions = [
    { label: "تعليق صوتي باللهجة السعودية / الخليجية", note: "الأقوى تأثيراً في أسواق الرياض، جدة، دبي، والكويت" },
    { label: "تعليق صوتي باللهجة المصرية الاحترافية", note: "مثالي للإعلانات والبراندات والشركات في السوق المصري" },
    { label: "اللغة العربية الفصحى الفخمة + الإنجليزية", note: "المعيار الرسمي للشركات الكبرى، العقارات، والتصدير" }
  ];

  const aspectRatioOptions = [
    { label: "عمودي 9:16 (Reels, TikTok, Snap, Shorts)", note: "مخصص لشاشات الجوال الكاملة" },
    { label: "عرضي 16:9 (YouTube, Website, TV Screens)", note: "مخصص للمواقع والعروض التقديمية" },
    { label: "تسليم بكلا المقاسين (عمودي 9:16 + عرضي 16:9)", note: "للنشر الشامل على كافة المنصات والموقع" }
  ];

  const videoAnatomy = [
    {
      timeRange: "الثانية 00:00 إلى 00:03",
      stageName: "1. الخطاف البصري والصوتي الخاطف (The 3-Second Thumb-Stopper)",
      desc: "المشاهد يمرر أصابعه بسرعة البرق على الجوال. باستخدام الذكاء الاصطناعي، نصنع مشهداً افتتاحياً مستحيلاً أو مبهرجاً بصرياً (مثل خروج منتجك من وسط الجليد أو الذهب المنصهر، أو سؤال صادم من متحدث افتراضي) يجبر عين وعقل المشاهد على التوقف فوراً.",
      elements: [
        "مشهد بصري فائق الجاذبية والحركة في أول إطار (First Frame)",
        "جملة افتتاحية صوتية تلمس رغبة أو مشكلة العميل مباشرة",
        "مؤثر صوتي (Whoosh / Impact SFX) يشد الانتباه السمعي",
        "عنوان نصي كبير وواضح في منتصف الشاشة يثير الفضول"
      ]
    },
    {
      timeRange: "الثانية 00:03 إلى 00:15",
      stageName: "2. تعميق المشكلة واستعراض الحل المبتكر (Problem & AI Visualization)",
      desc: "بعد إيقاف المشاهد، نستخدم قدرات الـ AI لتجسيد المشكلة التي يعاني منها بصرياً، ثم نقدم منتجك أو خدمتك كحل سحري وعملي، مع الانتقال السريع بين اللقطات للحفاظ على تدفق الدوبامين والتركيز.",
      elements: [
        "تغيير اللقطات كل 2-3 ثوانٍ بإيقاع بصري متناغم مع الصوت",
        "استعراض المنتج أو الخدمة في بيئة استخدام واقعية وفخمة",
        "إبراز 3 فوائد رئيسية بلغة بسيطة ومقنعة بعيداً عن الحشو",
        "دمج لقطات حقيقية للمنتج أو الموقع مع مشاهد الذكاء الاصطناعي"
      ]
    },
    {
      timeRange: "الثانية 00:15 إلى 00:25",
      stageName: "3. الإثبات وبناء الثقة والهيبة (Authority & Visual Proof)",
      desc: "نعزز ثقة المشاهد عبر عرض أرقام، نتائج، أو مشاهد تعكس جودة التصنيع والخدمة، بحيث يشعر العميل أنه يتعامل مع علامة تجارية كبرى ورائدة في مجالها.",
      elements: [
        "إظهار تفاصيل الجودة الدقيقة للمنتج (Macro AI Shots)",
        "عرض شارات الثقة (تقييمات العملاء، التراخيص، سرعة التوصيل)",
        "إبراز وسائل الدفع المريحة (مدى، تابي، تمارا، KNET، فودافون كاش)",
        "تأكيد الضمان أو الميزة التنافسية التي تنفرد بها عن المنافسين"
      ]
    },
    {
      timeRange: "الثانية 00:25 إلى 00:30+",
      stageName: "4. العرض الحاسم والدعوة لاتخاذ إجراء (The Offer & Call To Action)",
      desc: "نختم الفيديو بعرض لا يقاوم (خصم خاص، هدية مجانية، أو استشارة فورية) مع توجيه واضح ومباشر لما يجب على المشاهد فعله الآن (اضغط على الرابط، ارفع الشاشة، أو تواصل عبر واتساب).",
      elements: [
        "شاشة ختامية أنيقة (Outro) تحمل شعار الشركة وبيانات التواصل",
        "توجيه صوتي وبصري مباشر للضغط على زر الإعلان أو الرابط",
        "إضافة عنصر استعجال (العرض لفترة محدودة / الكمية محدودة)",
        "تناسق تام بين نهاية الفيديو وبين صفحة الهبوط التي سيذهب إليها العميل"
      ]
    }
  ];

  const industryVideos = [
    {
      sectorName: "العطور، التجميل، والأزياء",
      title: "إعلانات فيديو سينمائية فاخرة لبراندات العطور، العبايات، ومستحضرات التجميل",
      desc: "في قطاع العطور والموضة، العميل يشتري الإحساس والفخامة قبل المنتج! نصمم لزجاجة عطرك أو قطع الأزياء الخاصة بك إعلانات فيديو تضاهي إعلانات الماركات العالمية (Dior & Chanel) وسط قصور، صحاري ذهبية، أو زهور متطايرة بتكلفة بسيطة.",
      deliverables: [
        "دمج زجاجة العطر أو المنتج الحقيقي بنفس تفاصيله وشعاره بدقة 100%",
        "مشاهد سينمائية بطيئة (Slow-Motion) لتطاير الرذاذ، المكونات، والإضاءة",
        "موديلز افتراضيون بالذكاء الاصطناعي لاستعراض الملابس والعبايات والمجوهرات",
        "موسيقى تصويرية فخمة وتعليق صوتي يصف مكونات وإحساس المنتج"
      ]
    },
    {
      sectorName: "العقارات والمقاولات والديكور",
      title: "أفلام عقارية ومعمارية بالذكاء الاصطناعي لمشاريع الرياض، دبي، والقاهرة",
      desc: "سواء كنت تسوق مشروعاً عقارياً قيد الإنشاء أو شركة تشطيبات وديكور؛ نحول المخططات والصور الثابتة إلى فيديو ينبض بالحياة يستعرض الفلل، الواجهات، والتصميم الداخلي بأسلوب يجذب كبار المستثمرين.",
      deliverables: [
        "تحويل صور الريندر الهندسي (3D Renders) إلى لقطات فيديو سينمائية متحركة",
        "إظهار التحول المذهل للغرف والفراغات من الخرسانة إلى التشطيب الفاخر",
        "متحدث عقاري افتراضي يشرح مزايا الموقع وعائد الاستثمار وخطط الدفع",
        "نسخ متعددة اللغات (عربي، إنجليزي، روسي) لاستهداف المستثمرين الدوليين"
      ]
    },
    {
      sectorName: "العيادات والمراكز الطبية",
      title: "فيديوهات طبية وتوعوية وإعلانية للعيادات ومراكز الأسنان والتجميل",
      desc: "نبتكر للعيادات والمجمعات الطبية فيديوهات راقية تجمع بين المتحدث الطبي الافتراضي (بطبيب أو طبيبة بالمعطف الطبي) وبين الرسوم التوضيحية ثلاثية الأبعاد لشرح التقنيات العلاجية والعروض الترويجية.",
      deliverables: [
        "فيديوهات توعوية تشرح خطوات الإجراء الطبي (زراعة الأسنان، الليزر، البشرة) ببساطة",
        "إعلانات عروض موسمية جذابة تلتزم بسياسات المنصات الإعلانية الطبية",
        "إمكانية استنساخ صوت وصورة الطبيب الحقيقي لإنتاج عشرات الفيديوهات دون وقت تصوير",
        "ربط بصري مباشر لحجز الموعد عبر الواتساب أو صفحة الهبوط"
      ]
    },
    {
      sectorName: "المطاعم، الكافيهات، والأغذية",
      title: "فيديوهات شهية ومبتكرة للمطاعم، القهوة المختصة، والمنتجات الغذائية",
      desc: "نصنع لمطعمك أو كافيهك أو منتجك الغذائي فيديوهات إعلانية تفتح الشهية وتخطف الأبصار على تيك توك وسناب شات وإنستجرام، مع مؤثرات بصرية وصوتية تجعل المشاهد يطلب فوراً.",
      deliverables: [
        "لقطات قريبة فائقة الدقة (Food Macro Shots) لتصاعد البخار، الصوص، والقهوة",
        "إعلانات إبداعية غير تقليدية (CGI & AI Mixed) تجعل مطعمك تريند في منطقتك",
        "استعراض عروض البوكسات والوجبات العائلية مع أسعارها وطريقة الطلب",
        "مؤثرات صوتية حية (ASMR Food Sounds) تزيد من رغبة الشراء الفوري"
      ]
    },
    {
      sectorName: "المواقع، التطبيقات، والشركات التقنية",
      title: "فيديوهات ترويجية وشرح للمواقع الإلكترونية وتطبيقات الجوال والـ SaaS",
      desc: "أطلق موقعك الجديد أو تطبيقك بإعلان فيديو عصري يشرح للمستخدمين كيف يحل تطبيقك مشاكلهم، ويستعرض سرعة وسهولة واجهة الاستخدام بأسلوب تكنولوجي مبهر.",
      deliverables: [
        "دمج شاشات الموقع أو التطبيق الحقيقية داخل مشاهد سينمائية وهواتف ثلاثية الأبعاد",
        "متحدث افتراضي يشرح خطوات التسجيل والمميزات بأسلوب سلس",
        "مؤثرات بصرية تقنية (Futuristic UI Animations) تعكس حداثة شركتك",
        "مثالي لحملات تحميل التطبيقات (App Install Ads) وجذب المشتركين"
      ]
    }
  ];

  const videoProblems = [
    {
      problemTitle: "تكاليف التصوير الميداني والممثلين والاستوديوهات باهظة جداً",
      symptom: "لإنتاج إعلان فيديو واحد بالطريقة التقليدية، تضطر لدفع آلاف الدولارات للمصورين، الإضاءة، إيجار المكان، والموديلز.",
      ourAiFix:
        "باستخدام استوديو الذكاء الاصطناعي المتكامل لدينا، نلغي كافة تكاليف اللوجستيات والتصوير الميداني. نصنع لك مشاهد في قصور، مكاتب عالمية، أو بيئات خيالية مع شخصيات ناطقة بتكلفة تقل بنسبة 75% عن الإنتاج التقليدي.",
      resultBadge: "توفير 75% من الميزانية مع جودة بصرية أعلى"
    },
    {
      problemTitle: "بطء التنفيذ واستغراق أسابيع لإخراج فيديو إعلاني واحد",
      symptom: "تضيع عليك المواسم البيعية والتريندات بسبب انتظار تنسيق مواعيد التصوير والمونتاج الذي يستغرق أسابيع طويلة.",
      ourAiFix:
        "نختصر دورة الإنتاج بالكامل؛ من كتابة السكريبت وتوليد المشاهد والتعليق الصوتي وحتى المونتاج النهائي وتصحيح الألوان ليتم التسليم خلال 3 إلى 5 أيام عمل فقط، مما يمنحك سرعة هائلة في إطلاق حملاتك.",
      resultBadge: "إنتاج وتسليم سريع خلال أيام معدودة"
    },
    {
      problemTitle: "الخوف من ظهور فيديوهات الـ AI بشكل مشوه أو غير واقعي",
      symptom: "جربت بعض أدوات الذكاء الاصطناعي المجانية سابقاً فظهرت الصور مشوهة، أو تغير شكل المنتج، أو كان الصوت آلياً مملاً.",
      ourAiFix:
        "نحن لا نسلم مخرجات خام من أدوات عادية! نحن ندمج بين هندسة الأوامر المتقدمة (Advanced Prompting) وبين المونتاج البشري في After Effects & Premiere، لنحافظ على شكل منتجك الحقيقي 100% ونخرج فيديو سينمائياً متقناً.",
      resultBadge: "دمج احترافي يجمع بين قوة الـ AI وإبداع المونتير البشري"
    },
    {
      problemTitle: "إجهاد الإعلان (Ad Fatigue) والحاجة لتغيير الفيديوهات باستمرار",
      symptom: "بعد أسبوعين من تشغيل الإعلان، يمل الجمهور من نفس الفيديو وترتفع تكلفة المبيعة وتحتاج لفيديوهات جديدة.",
      ourAiFix:
        "يتيح لنا الذكاء الاصطناعي إنتاج عدة نسخ وزوايا تسويقية مختلفة (Multiple Hooks & Variations) لنفس المنتج بسرعة كبيرة، لتتمكن من اختبارها (A/B Testing) وتجديد حملاتك الإعلانية باستمرار دون إعادة تصوير.",
      resultBadge: "توليد نسخ ومقدمات متعددة لمضاعفة عمر الحملة الإعلانية"
    }
  ];

  const comparisonData = [
    {
      feature: "التكلفة والميزانية المطلوبة",
      us: "تكلفة اقتصادية مدروسة توفر أكثر من 70% من ميزانيتك التسويقية",
      traditional: "مكلفة جداً (إيجار معدات، استوديو، ممثلين، وطاقم تصوير كامل)",
      amateurs: "رخيصة لكنها تخرج بجودة مشوهة تضر بسمعة علامتك التجارية"
    },
    {
      feature: "سرعة التنفيذ والتسليم",
      us: "سريعة جداً (من 3 إلى 6 أيام عمل للفيديو المتكامل)",
      traditional: "بطيئة وتستغرق من 3 إلى 6 أسابيع بين التحضير والتصوير والمونتاج",
      amateurs: "عشوائية وبدون خطة تسويقية أو سكريبت بيعي مدروس"
    },
    {
      feature: "الحفاظ على هوية وشكل المنتج الحقيقي",
      us: "دقة 100% في دمج صورة منتجك وشعارك الحقيقي داخل المشاهد السينمائية",
      traditional: "مقيدة فقط بما يمكن للكاميرا تصويره في الاستوديو العادي",
      amateurs: "توليد منتجات وهمية تختلف عن شكل منتج العميل الحقيقي"
    },
    {
      feature: "التعليق الصوتي واللهجات (Voiceover)",
      us: "أصوات بشرية طبيعية 100% باللهجة السعودية، المصرية، الخليجية، والإنجليزية",
      traditional: "يتطلب حجز استوديو صوت ومعلق صوتي بتكلفة إضافية لكل تعديل",
      amateurs: "أصوات آلية ركيكة ومملة تجعل المشاهد يغلق الفيديو فوراً"
    },
    {
      feature: "الخيال البصري والقدرة على الإبهار",
      us: "لا حدود للخيال! نصنع أي بيئة أو مشهد سينمائي يخدم فكرة الإعلان",
      traditional: "محدودة جداً بالمكان الجغرافي والميزانية المتاحة للديكور",
      amateurs: "مشاهد غير مترابطة تفتقر للإخراج الفني وتصحيح الألوان"
    }
  ];

  const productionSteps = [
    {
      num: "01",
      title: "دراسة المنتج وكتابة السكريبت البيعي (Scriptwriting)",
      desc: "نحلل منتجك أو خدمتك والجمهور المستهدف، ونكتب سيناريو إعلاني مقنع يبدأ بخطاف قوي (Hook) وينتهي بدعوة واضحة للشراء."
    },
    {
      num: "02",
      title: "رسم القصة المصورة وتصميم الكادرات (AI Storyboard)",
      desc: "نصمم المشاهد الثابتة الأساسية بدقة 8K ونقوم بدمج صور منتجك الحقيقي وهويتك البصرية داخل البيئات المختارة."
    },
    {
      num: "03",
      title: "التحريك السينمائي وتوليد الشخصيات (AI Video Generation)",
      desc: "نحرك المشاهد والكاميرات باستخدام أقوى محركات الفيديو (Runway, Kling, Sora) ونولّد المتحدثين الافتراضيين بحركة شفاه متقنة."
    },
    {
      num: "04",
      title: "التعليق الصوتي والهندسة الصوتية (Voiceover & SFX)",
      desc: "نسجل التعليق الصوتي باللهجة المطلوبة (سعودي، مصري، فصحى، إنجليزي) ونضيف المؤثرات الصوتية المحيطية والموسيقى التصويرية."
    },
    {
      num: "05",
      title: "المونتاج، الخدع البصرية، والكابشن التفاعلي",
      desc: "نقوم بعمل المونتاج النهائي في Premiere & After Effects، نصحح الألوان سينمائياً، ونضيف النصوص المتحركة وشعار شركتك."
    },
    {
      num: "06",
      title: "المراجعة والتسليم بجميع المقاسات المطلوبة",
      desc: "نسلمك الفيديو النهائي بأعلى دقة (Full HD / 4K) بالمقاسات المناسبة لحملاتك الإعلانية وموقعك الإلكتروني جاهزاً للانتشار."
    }
  ];

  const videoPackages = [
    {
      name: "باقة إعلان السوشيال ميديا الخاطف (AI Viral Reel / Ad)",
      badge: "مثالية لإعلانات المنتجات والعروض السريعة",
      featured: false,
      desc: "فيديو إعلاني احترافي بالذكاء الاصطناعي مصمم لخطف الانتباه ومضاعفة المبيعات على تيك توك، ريلز، وسناب شات.",
      features: [
        "إنتاج فيديو إعلاني متكامل بمدة من 15 إلى 30 ثانية",
        "كتابة السكريبت البيعي وصياغة الخطاف الافتتاحي (Viral Hook)",
        "دمج صور منتجك أو خدمتك داخل مشاهد سينمائية بالـ AI",
        "تعليق صوتي احترافي باللهجة المطلوبة (سعودي، مصري، فصحى، إنجليزي)",
        "إضافة نصوص وكابشن تفاعلي متحرك + مؤثرات صوتية وموسيقى",
        "إمكانية إضافة متحدث افتراضي (AI Avatar) لشرح العرض",
        "تسليم بدقة عالية بمقاس الجوال العمودي (9:16)",
        "التسليم خلال 3 إلى 4 أيام عمل + تعديلات مجانية لضمان رضاك"
      ],
      cta: "اطلب باقة الإعلان الخاطف الآن"
    },
    {
      name: "باقة الحملة الإعلانية المتكاملة (AI Campaign Bundle - 3 Videos)",
      badge: "الأكثر طلباً للمتاجر، العقارات، والعيادات",
      featured: true,
      desc: "3 فيديوهات إعلانية متنوعة الزوايا والأفكار لاختبار أفضل إعلان رابح (A/B Testing) والسيطرة الكاملة على منصات التواصل.",
      features: [
        "إنتاج 3 فيديوهات إعلانية متكاملة (مدة كل فيديو 30 إلى 60 ثانية)",
        "تنويع أسلوب الفيديوهات (إعلان سينمائي للمنتج + فيديو متحدث UGC + فيديو عرض)",
        "كتابة 3 سيناريوهات بيعية مختلفة لمخاطبة كافة شرائح العملاء",
        "تعليق صوتي بشري طبيعي + هندسة صوتية ومؤثرات SFX سينمائية",
        "دمج احترافي للمنتجات، شاشات الموقع/التطبيق، والهوية البصرية",
        "تسليم كل فيديو بمقاسين (عمودي 9:16 للريلز + عرضي 16:9 أو مربع)",
        "نسخة إضافية مضغوطة هندسياً لوضعها في موقعك أو صفحة الهبوط",
        "أولوية في التنفيذ والتسليم المتدرج لإطلاق حملاتك فوراً"
      ],
      cta: "ابدأ باقة الـ 3 فيديوهات الآن"
    },
    {
      name: "باقة الأفلام المؤسسية والعقارية والنخبوية (AI Cinema Enterprise)",
      badge: "للشركات الكبرى، المشاريع العقارية، والبراندات",
      featured: false,
      desc: "إنتاج سينمائي فاخر بدقة 4K لفيلم تعريفي كامل أو حملة كبرى متعددة اللغات بمعايير إخراج عالمية.",
      features: [
        "فيلم إعلاني أو مؤسسي متكامل بمدة تصل إلى 90 - 120 ثانية (أو باقة 5 فيديوهات)",
        "إخراج بصري سينمائي بدقة 4K UHD مع تحريك المخططات والمشاريع",
        "بناء شخصيات افتراضية حصرية خاصة بعلامتك التجارية فقط (Custom Brand Avatar)",
        "تسليم الفيديو بنسختين لغويتين (عربي + إنجليزي) بدبلجة وتزامن شفاه كامل",
        "خدع بصرية متقدمة (After Effects VFX) وموشن جرافيك للبيانات والأرقام",
        "تأليف موسيقى تصويرية حصرية خاصة بهوية شركتك",
        "تسليم كافة المقاسات والملفات المفتوحة للاستخدام في الشاشات والمؤتمرات",
        "مدير مشروع مخصص واستشارات تسويقية لتوظيف الفيديو في حملاتك"
      ],
      cta: "احجز باقة الإنتاج السينمائي"
    }
  ];

  const aiVideoFaqs = FAQS;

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
                <FaMagic className="text-emerald-600 w-4 h-4" />
                <span>استوديو إنتاج الإعلانات السينمائية بالذكاء الاصطناعي (AI Video Studio)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.25] mb-6">
                خدمة <span className="text-emerald-600 underline decoration-emerald-400 decoration-4 underline-offset-8">تصميم فيديوهات الذكاء الاصطناعي AI</span> التي تخطف الأبصار وتضاعف المبيعات
              </h1>

              <p className="text-base md:text-xl text-slate-700 font-bold leading-relaxed mb-8">
                وداعاً لتكاليف التصوير الباهظة والفيديوهات التقليدية المملة! نحن نحول صور منتجاتك، عقاراتك، وخدماتك إلى <strong className="text-slate-900">إعلانات فيديو سينمائية خرافية، متحدثين افتراضيين ناطقين (AI Avatars)، ومقاطع Reels & TikTok & Snap</strong> باستخدام أقوى محركات الذكاء الاصطناعي العالمية <strong className="text-emerald-700">(Runway, Sora, Kling, HeyGen)</strong> مع تعليق صوتي بشري بجميع اللهجات العربية.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
                {[
                  "دمج منتجك الحقيقي 100% داخل مشاهد سينمائية مبهرة",
                  "متحدثون افتراضيون وتعليق صوتي بلهجة سعودية ومصرية",
                  "خطاف بصري (3s Hook) يوقف التمرير في تيك توك وسناب",
                  "توفير 75% من تكاليف الإنتاج التقليدي وتسليم خلال أيام"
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
                  href={getWhatsappLink("مرحباً م. عمرو، أريد الاستفسار عن خدمة تصميم وإنتاج فيديو إعلاني بالذكاء الاصطناعي AI")}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تواصل عبر واتساب لطلب فيديو AI"
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base md:text-lg px-8 py-4 rounded-2xl shadow-[0_12px_25px_-5px_rgba(16,185,129,0.45)] border-2 border-emerald-700 transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>اطلب فيديو مشروعك الآن: {displayPhone}</span>
                </a>

                <a
                  href="#packages"
                  title="استعرض باقات تصميم فيديوهات الذكاء الاصطناعي"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-base md:text-lg px-7 py-4 rounded-2xl border-2 border-emerald-500 shadow-md transition-all"
                >
                  <span>استكشف باقات الفيديو</span>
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
                    ai-cinema-production-4k.mp4
                  </span>
                </div>

                <div className="relative w-full aspect-video bg-slate-950">
                  <LazyVideo
                    src="/websitedesign.mp4"
                    autoPlay
                    className="w-full h-full object-cover"
                    title="تصميم وإنتاج فيديوهات الذكاء الاصطناعي AI"
                  />
                </div>

                <div className="p-4 bg-slate-900 text-white grid grid-cols-3 gap-2 text-center border-t-2 border-emerald-500">
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">دقة الريندر</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">4K Cinema</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">التعليق الصوتي</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">بشري 100%</span>
                  </div>
                  <div className="bg-slate-800 p-2 rounded-xl border border-emerald-500/40">
                    <span className="text-[11px] text-slate-300 font-bold block">مقاسات التسليم</span>
                    <span className="text-sm md:text-base font-black text-emerald-400">9:16 & 16:9</span>
                  </div>
                </div>

                <div className="p-4 bg-white flex items-center justify-between border-t border-emerald-100">
                  <div className="flex items-center gap-2">
                    <FaPlayCircle className="text-emerald-600 w-5 h-5" />
                    <span className="text-xs md:text-sm font-black text-slate-800">
                      إعلانات جاهزة لحملات TikTok, Snap & Meta
                    </span>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً، أرغب في مشاهدة نماذج وعرض سعر لتصميم فيديو بالذكاء الاصطناعي")}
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

      <section className="py-14 px-4 md:px-10 bg-slate-900 text-white border-b-4 border-emerald-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiVideoStats.map((stat, idx) => (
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
              المستقبل المرئي للتسويق والمبيعات
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              لماذا تحقق <span className="text-emerald-600">فيديوهات الذكاء الاصطناعي</span> أعلى عائد إعلاني؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg leading-relaxed">
              الجمهور على تيك توك، سناب شات، وإنستجرام أصيب بالملل من التصاميم الثابتة والفيديوهات العادية المكررة. نحن نمنح علامتك التجارية تفوقاً بصرياً ساحقاً يجمع بين الخيال السينمائي والإقناع البيعي:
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
                      مزيج لا يقهر: قوة الذكاء الاصطناعي + إبداع المونتير البشري
                    </h3>
                  </div>
                  <p className="text-slate-300 font-bold text-sm leading-relaxed mb-5">
                    نحن لا نعتمد على ضغطة زر عشوائية! كل فيديو يمر عبر خط إنتاج احترافي يجمع أحدث محركات الـ AI مع برامج المونتاج السينمائي:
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
                        className="bg-slate-800 border border-emerald-500/60 text-emerald-300 px-3 py-1.5 rounded-xl text-xs font-black"
                      >
                        ✓ {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-300 mb-6">
                  <h4 className="font-black text-slate-900 text-base md:text-lg mb-2">
                    ثبات هوية وشكل منتجك الحقيقي 100% (Product Consistency):
                  </h4>
                  <p className="text-xs md:text-sm text-slate-600 font-bold leading-relaxed">
                    ترسل لنا صورة منتجك أو شعار شركتك بالهاتف أو الكاميرا، ونقوم نحن ببناء العالم السينمائي والإضاءة والمؤثرات حول منتجك الحقيقي دون أي تغيير في ملامحه أو كتاباته.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-900 text-white p-5 rounded-2xl border-2 border-emerald-400">
                  <div>
                    <h4 className="font-black text-white text-base md:text-lg">
                      أرسل لنا صورة منتجك أو فكرة مشروعك
                    </h4>
                    <p className="text-xs md:text-sm text-emerald-200 font-bold">
                      وسنقترح عليك سيناريو إعلاني مجاني يناسب جمهورك.
                    </p>
                  </div>
                  <a
                    href={getWhatsappLink("مرحباً م. عمرو، لدي منتج/خدمة وأريد اقتراح سيناريو فيديو بالذكاء الاصطناعي")}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="تواصل عبر واتساب"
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
                  icon: <FaEye className="w-6 h-6 text-emerald-600" />,
                  title: "كسر جمود الإعلانات وخطف انتباه العميل في أول 3 ثوانٍ",
                  desc: "المشاهد غير المألوفة والمبهرة بصرياً التي نصنعها بالـ AI ترفع نسبة التوقف لمشاهدة الإعلان (Thumb-Stop Ratio) إلى أكثر من 45%، مما يخفض تكلفة النقرة الإعلانية."
                },
                {
                  icon: <FaMicrophoneAlt className="w-6 h-6 text-emerald-600" />,
                  title: "إتقان اللهجة السعودية، الخليجية، والمصرية بنبرة بشرية",
                  desc: "نخاطب عميلك بلهجته المحلية الصميمة عبر أصوات احترافية مليئة بالحماس والإقناع، مع مطابقة حركة الشفاه للشخصيات الناطقة بدقة مذهلة."
                },
                {
                  icon: <FaBolt className="w-6 h-6 text-emerald-600" />,
                  title: "سرعة إنتاج تواكب التريندات والمواسم البيعية",
                  desc: "بدلاً من الانتظار شهراً لتجهيز جلسة تصوير، ننتج لك إعلانات عروض رمضان، اليوم الوطني، الجمعة البيضاء، أو إطلاق المنتجات الجديدة في أيام معدودة."
                },
                {
                  icon: <FaChartLine className="w-6 h-6 text-emerald-600" />,
                  title: "كتابة سكريبت بيعي يركز على التحويل والمبيعات (CRO Script)",
                  desc: "نحن مسوقون ومطورون قبل أن نكون مصممي فيديو؛ لذا نصيغ كل ثانية في الفيديو لتقود المشاهد نحو الضغط على رابط موقعك أو صفحة الهبوط وإتمام الشراء."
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
              حلول إنتاج مرئي شاملة تحت سقف واحد
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
              خدماتنا في <span className="text-emerald-600">تصميم وإنتاج فيديوهات الـ AI</span>
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نبتكر كافة أشكال المحتوى المرئي والإعلاني للشركات، المتاجر، العقارات، والعيادات بأعلى جودة سينمائية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiVideoServices.map((srv, idx) => (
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
                  <span>اطلب هذا النوع الآن</span>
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
              توافق تام مع خوارزميات كل منصة
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              فيديوهات مهيأة لـ <span className="text-emerald-400">TikTok, Reels, Snapchat & YouTube</span>
            </h2>
            <p className="text-slate-300 font-bold text-base md:text-lg">
              نضبط أبعاد الفيديو، سرعة الإيقاع، الكابشن، ونبرة الصوت لتتطابق مع المنصة التي ستطلق عليها حملتك:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {videoPlatforms.map((plat, idx) => (
              <button
                key={idx}
                onClick={() => setActivePlatformTab(idx)}
                className={`p-4 rounded-2xl font-black text-xs md:text-sm transition-all border-2 text-right flex flex-col justify-between ${
                  activePlatformTab === idx
                    ? "bg-emerald-500 text-slate-950 border-white shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                    : "bg-slate-800 text-slate-200 border-emerald-500/40 hover:border-emerald-400"
                }`}
              >
                <span className="text-[11px] opacity-80 mb-1 block">🎬 منصة العرض</span>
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
                    {videoPlatforms[activePlatformTab].badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-emerald-400 mb-4">
                    {videoPlatforms[activePlatformTab].title}
                  </h3>
                  <p className="text-slate-200 font-bold text-base md:text-lg leading-relaxed mb-6">
                    {videoPlatforms[activePlatformTab].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {videoPlatforms[activePlatformTab].specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-slate-900 p-3.5 rounded-xl border border-emerald-500/40 flex items-start gap-2.5">
                        <FaCheckCircle className="text-emerald-400 w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-black text-white">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-2xl">
                    <span className="text-emerald-400 font-black text-xs block mb-1">
                      الأنشطة الأنسب لهذه الفيديوهات:
                    </span>
                    <p className="text-slate-300 font-bold text-xs md:text-sm">
                      {videoPlatforms[activePlatformTab].bestFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-900 border-2 border-emerald-500 rounded-2xl p-6 text-center flex flex-col items-center justify-center">
                  <FaPhotoVideo className="w-14 h-14 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-black text-white mb-2">
                    هل تستهدف هذه المنصة؟
                  </h4>
                  <p className="text-slate-300 text-sm font-bold mb-6 leading-relaxed">
                    دعنا نصمم لك فيديو إعلاني بالذكاء الاصطناعي مخصصاً لخوارزميات هذه المنصة ليحقق لك أعلى تفاعل ومبيعات.
                  </p>
                  <a
                    href={getWhatsappLink(`مرحباً م. عمرو، أريد تصميم فيديو بالذكاء الاصطناعي مخصص لـ (${videoPlatforms[activePlatformTab].platformName})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="اطلب فيديو لمنصتك"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>اطلب الفيديو الآن</span>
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
              خطط إعلانك المرئي في ثوانٍ
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مُخطط مواصفات <span className="text-emerald-600">فيديو الذكاء الاصطناعي</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              حدد نوع الفيديو، المدة، لهجة التعليق الصوتي، ومقاس العرض لتحصل على ملخص فني فوري لإنتاج إعلانك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-6 md:p-8 space-y-6">
              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  1. اختر أسلوب ونوع فيديو الذكاء الاصطناعي:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {videoStyleOptions.map((vs, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVideoStyle(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right font-black text-xs md:text-sm transition-all ${
                        calcVideoStyle === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      {vs.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  2. اختر مدة الفيديو المطلوبة:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {durationOptions.map((dur, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcDuration(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                        calcDuration === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <span className="font-black text-xs md:text-sm">{dur.label}</span>
                      <span className={`text-[11px] font-bold ${calcDuration === idx ? "text-emerald-100" : "text-slate-500"}`}>
                        {dur.scenes}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  3. اختر لهجة ولغة التعليق الصوتي (Voiceover):
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {voiceDialectOptions.map((vd, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcVoiceDialect(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcVoiceDialect === idx
                          ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs md:text-sm mb-0.5">{vd.label}</div>
                      <div className="text-[11px] opacity-80 font-bold">{vd.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-900 text-base mb-3">
                  4. اختر مقاس وأبعاد الفيديو:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {aspectRatioOptions.map((ar, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCalcAspectRatio(idx)}
                      className={`p-3.5 rounded-xl border-2 text-right transition-all ${
                        calcAspectRatio === idx
                          ? "bg-emerald-600 text-white border-emerald-800 shadow-md"
                          : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                      }`}
                    >
                      <div className="font-black text-xs mb-1">{ar.label}</div>
                      <div className={`text-[10px] font-bold ${calcAspectRatio === idx ? "text-emerald-100" : "text-slate-500"}`}>
                        {ar.note}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-emerald-500 rounded-3xl p-7 md:p-8 shadow-2xl">
              <div className="inline-block bg-emerald-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-black mb-4">
                ملخص خطة إنتاج الفيديو
              </div>
              <h3 className="text-xl md:text-2xl font-black text-emerald-400 mb-3">
                {videoStyleOptions[calcVideoStyle].title}
              </h3>
              <p className="text-slate-300 text-xs md:text-sm font-bold leading-relaxed mb-6">
                {videoStyleOptions[calcVideoStyle].desc}
              </p>

              <div className="space-y-3 border-t border-b border-slate-700 py-5 mb-6 text-xs md:text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">المحركات المستخدمة:</span>
                  <span className="font-black text-white">{videoStyleOptions[calcVideoStyle].techUsed}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">مدة الفيديو:</span>
                  <span className="font-black text-emerald-400">{durationOptions[calcDuration].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">عدد المشاهد:</span>
                  <span className="font-black text-white">{durationOptions[calcDuration].scenes}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">التعليق الصوتي:</span>
                  <span className="font-black text-emerald-300">{voiceDialectOptions[calcVoiceDialect].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">مقاس التسليم:</span>
                  <span className="font-black text-white">{aspectRatioOptions[calcAspectRatio].label}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400 font-bold">وقت التسليم المتوقع:</span>
                  <span className="font-black text-emerald-400">{videoStyleOptions[calcVideoStyle].deliveryTime}</span>
                </div>
              </div>

              <a
                href={getWhatsappLink(
                  `مرحباً م. عمرو، قمت بتحديد مواصفات فيديو الذكاء الاصطناعي:\n- النوع: ${videoStyleOptions[calcVideoStyle].title}\n- المدة: ${durationOptions[calcDuration].label}\n- الصوت: ${voiceDialectOptions[calcVoiceDialect].label}\n- المقاس: ${aspectRatioOptions[calcAspectRatio].label}\nأرغب في معرفة عرض السعر والبدء.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                title="احصل على تسعيرة هذا الفيديو عبر واتساب"
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base"
              >
                <FaWhatsapp className="w-6 h-6" />
                <span>احصل على تسعيرة هذا الفيديو الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              هندسة الإعلان المرئي الناجح
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              كيف نبني كل ثانية في <span className="text-emerald-600">فيديو الذكاء الاصطناعي</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نعتمد على هيكل زمني مدروس يحافظ على انتباه المشاهد من الثانية الأولى وحتى اتخاذ قرار الشراء:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {videoAnatomy.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAnatomyTab(idx)}
                className={`p-4 rounded-2xl border-2 text-right transition-all ${
                  activeAnatomyTab === idx
                    ? "bg-slate-900 text-white border-emerald-500 shadow-lg"
                    : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span className={`text-xs font-mono font-black block mb-1 ${activeAnatomyTab === idx ? "text-emerald-400" : "text-emerald-700"}`}>
                  ⏱ {item.timeRange}
                </span>
                <span className="font-black text-xs md:text-sm leading-snug block">
                  {item.stageName}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="inline-block bg-slate-900 text-emerald-400 px-4 py-1 rounded-full text-xs font-black mb-3">
              التوقيت الزمني: {videoAnatomy[activeAnatomyTab].timeRange}
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {videoAnatomy[activeAnatomyTab].stageName}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-6">
              {videoAnatomy[activeAnatomyTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {videoAnatomy[activeAnatomyTab].elements.map((el, eIdx) => (
                <div key={eIdx} className="bg-[#f5f7f5] p-4 rounded-xl border-2 border-emerald-300 flex items-center gap-3">
                  <FaCheckDouble className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-800 text-xs md:text-sm">{el}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              أحدث تكنولوجيا السينما الرقمية (2026)
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              الأدوات والمحركات التي نستخدمها في <span className="text-emerald-600">إنتاج فيديوهاتك</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              نجمع بين أقوى نماذج الذكاء الاصطناعي التوليدي وبين برامج المونتاج والخدع البصرية العالمية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {aiEngines.map((eng, idx) => (
              <button
                key={idx}
                onClick={() => setActiveEngineTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all ${
                  activeEngineTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                {eng.tabName}
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
              {aiEngines[activeEngineTab].title}
            </h3>
            <p className="text-slate-700 font-bold text-base leading-relaxed mb-8">
              {aiEngines[activeEngineTab].desc}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 mb-8">
              {aiEngines[activeEngineTab].tools.map((tool, tIdx) => (
                <div
                  key={tIdx}
                  className="bg-white p-4 rounded-xl border-2 border-emerald-300 flex items-center gap-2.5 shadow-sm"
                >
                  <FaCheckCircle className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                  <span className="font-black text-slate-900 text-xs md:text-sm">{tool}</span>
                </div>
              ))}
            </div>

            <a
              href={getWhatsappLink(`مرحباً م. عمرو، أريد إنتاج فيديو احترافي باستخدام (${aiEngines[activeEngineTab].tabName})`)}
              target="_blank"
              rel="noopener noreferrer"
              title="اطلب إنتاج فيديو الآن"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-7 py-3.5 rounded-xl transition-colors shadow-md text-sm md:text-base"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>اطلب إنتاج فيديو بهذه التقنيات الآن</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              تخصيص كامل يناسب طبيعة نشاطك
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              فيديوهات ذكاء اصطناعي مفصلة لكل <span className="text-emerald-600">قطاع تجاري</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر مجال عملك لترى كيف نوظف تقنيات الفيديو بالذكاء الاصطناعي لمضاعفة مبيعاتك:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {industryVideos.map((ind, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndustryTab(idx)}
                  className={`w-full text-right p-4 rounded-2xl font-black text-base transition-all border-2 flex items-center justify-between ${
                    activeIndustryTab === idx
                      ? "bg-emerald-600 text-white border-emerald-700 shadow-md"
                      : "bg-white text-slate-800 border-emerald-200 hover:border-emerald-400"
                  }`}
                >
                  <span>{ind.sectorName}</span>
                  <span>←</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
                {industryVideos[activeIndustryTab].title}
              </h3>
              <p className="text-slate-700 font-bold text-base md:text-lg leading-relaxed mb-6">
                {industryVideos[activeIndustryTab].desc}
              </p>

              <h4 className="font-black text-emerald-700 text-base mb-4">
                ما ننفذه لفيديوهات هذا القطاع:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {industryVideos[activeIndustryTab].deliverables.map((del, i) => (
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
                href={getWhatsappLink(`مرحباً م. عمرو، أعمل في قطاع (${industryVideos[activeIndustryTab].sectorName}) وأريد إنتاج فيديو بالذكاء الاصطناعي`)}
                target="_blank"
                rel="noopener noreferrer"
                title="اطلب فيديو لقطاعك"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black px-7 py-4 rounded-xl border-2 border-emerald-500 transition-all shadow-md"
              >
                <FaWhatsapp className="w-5 h-5 text-emerald-400" />
                <span>اطلب فكرة وعرض سعر لقطاعك الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              حلول ذكية لتحديات الإنتاج المرئي
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              كيف نتغلب على عقبات <span className="text-emerald-600">تصوير الفيديوهات التقليدية</span>؟
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اضغط على التحدي لتكتشف كيف حولناه إلى ميزة تنافسية لصالح مشروعك:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {videoProblems.map((prob, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProblemTab(idx)}
                className={`p-5 rounded-2xl border-2 text-right font-black text-sm md:text-base transition-all flex items-center justify-between gap-3 ${
                  activeProblemTab === idx
                    ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-lg"
                    : "bg-[#f5f7f5] text-slate-800 border-emerald-200 hover:border-emerald-400"
                }`}
              >
                <span>{prob.problemTitle}</span>
                <FaSlidersH className={`w-5 h-5 flex-shrink-0 ${activeProblemTab === idx ? "text-emerald-400" : "text-slate-400"}`} />
              </button>
            ))}
          </div>

          <div className="bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-xs font-black text-slate-500 uppercase block mb-1">المعاناة في الطريقة التقليدية:</span>
                <p className="text-slate-800 font-black text-base md:text-lg mb-5 bg-white p-4 rounded-xl border border-emerald-200">
                  &ldquo;{videoProblems[activeProblemTab].symptom}&rdquo;
                </p>

                <span className="text-xs font-black text-emerald-700 uppercase block mb-1">الحل في استوديو الـ AI لدينا:</span>
                <p className="text-slate-700 font-bold text-sm md:text-base leading-relaxed">
                  {videoProblems[activeProblemTab].ourAiFix}
                </p>
              </div>

              <div className="lg:col-span-4 bg-emerald-900 text-white p-6 rounded-2xl border-2 border-emerald-400 text-center">
                <FaVideo className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <div className="text-xs text-emerald-200 font-bold mb-2">النتيجة المحققة لك:</div>
                <div className="text-lg font-black text-white mb-6">
                  {videoProblems[activeProblemTab].resultBadge}
                </div>
                <a
                  href={getWhatsappLink(`مرحباً م. عمرو، أرغب في إنتاج فيديو إعلاني بالذكاء الاصطناعي لمشروعي`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="ابدأ إنتاج الفيديو الآن"
                  className="w-full bg-white hover:bg-emerald-50 text-slate-900 font-black py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 text-xs md:text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                  <span>ابدأ إنتاج فيديوهاتك الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-10 bg-[#f5f7f5] border-b-4 border-emerald-500">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مقارنة بين <span className="text-emerald-600">استوديو الـ AI لدينا</span> والطرق الأخرى
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              لماذا نجمع لك أفضل ما في العالمين: الجودة السينمائية والتكلفة الاقتصادية؟
            </p>
          </div>

          <div className="bg-white border-4 border-emerald-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b-4 border-emerald-500">
                    <th className="p-4 md:p-6 font-black text-sm md:text-base">معيار المقارنة</th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-emerald-400 bg-slate-800">
                      مع م. عمرو سالم (AI Pro + مونتاج بشري)
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-300">
                      شركات التصوير التقليدية
                    </th>
                    <th className="p-4 md:p-6 font-black text-sm md:text-base text-slate-400">
                      أدوات الـ AI العشوائية للهواة
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100">
                  {comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="p-4 md:p-5 font-black text-slate-900 text-xs md:text-sm bg-[#f5f7f5]">
                        {row.feature}
                      </td>
                      <td className="p-4 md:p-5 font-black text-emerald-800 text-xs md:text-sm bg-emerald-50/30">
                        <div className="flex items-start gap-2">
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0 w-4 h-4 mt-0.5" />
                          <span>{row.us}</span>
                        </div>
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-600 text-xs md:text-sm">
                        {row.traditional}
                      </td>
                      <td className="p-4 md:p-5 font-bold text-slate-500 text-xs md:text-sm">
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

      <section className="py-24 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-400 px-4 py-1 rounded-full text-xs md:text-sm font-black inline-block mb-4">
              خط إنتاج واضح ومنظم
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              مراحل صناعة <span className="text-emerald-600">فيديو الذكاء الاصطناعي</span> لمشروعك
            </h2>
            <p className="text-slate-700 font-bold text-base md:text-lg">
              نحول فكرتك إلى إعلان مرئي متكامل عبر 6 خطوات إبداعية وهندسية:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productionSteps.map((step, idx) => (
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
                      خطوة إنتاجية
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
              باقات مرنة تناسب كافة الميزانيات التسويقية
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              باقات <span className="text-emerald-600">تصميم وإنتاج فيديوهات الذكاء الاصطناعي</span>
            </h2>
            <p className="text-slate-600 font-bold text-base md:text-lg">
              اختر الباقة التي تناسب حملتك القادمة، شاملة كتابة السكريبت والتعليق الصوتي والمونتاج الكامل:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {videoPackages.map((pkg, idx) => (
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

      <section className="py-20 px-4 md:px-10 bg-white border-b-4 border-emerald-500">
        <div className="max-w-5xl mx-auto bg-[#f5f7f5] border-4 border-emerald-500 rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-6 border-r-4 border-emerald-500 pr-4">
            الدليل الشامل لإنتاج وتصميم فيديوهات الذكاء الاصطناعي الإعلانية (2026)
          </h2>

          <div className="space-y-6 text-slate-700 font-bold text-base leading-relaxed">
            <p>
              أحدثت تقنيات <strong className="text-slate-900">تصميم الفيديوهات بالذكاء الاصطناعي (AI Video Production)</strong> ثورة غير مسبوقة في عالم الإعلانات الرقمية والتجارة الإلكترونية في مصر، السعودية، الإمارات، والكويت. لم يعد إنتاج إعلان فيديو سينمائي فاخر حكراً على الشركات العملاقة التي ترصد مئات الآلاف من الدولارات للتصوير، بل أصبح بإمكان أي شركة أو متجر إلكتروني أو مشروع عقاري الحصول على فيديو إعلاني يخطف الأبصار بتكلفة مدروسة وفي أيام معدودة.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              1. كيف يضاعف فيديو الذكاء الاصطناعي عائد حملاتك الإعلانية (ROAS)؟
            </h3>
            <p>
              تعتمد خوارزميات منصات التواصل الاجتماعي (TikTok, Instagram Reels, Snapchat, Facebook) على معيارين أساسيين لخفض تكلفة إعلانك: نسبة التوقف لمشاهدة الفيديو في أول 3 ثوانٍ (Hook Rate)، ومتوسط وقت المشاهدة (Hold Rate). بفضل المشاهد السينمائية المبتكرة والمتحدثين الافتراضيين، تحقق فيديوهات الـ AI أرقاماً قياسية في جذب الانتباه، مما يدفع المنصة الإعلانية لتوصيل إعلانك لجمهور أكبر بتكلفة أقل.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              2. الفرق بين التوليد العشوائي وبين الإخراج الهندسي المتكامل للفيديو
            </h3>
            <p>
              السر وراء نجاح فيديوهاتنا لا يكمن فقط في استخدام محركات مثل <strong className="text-slate-900">Runway و Sora و Kling و HeyGen</strong>، بل في دمج هذه المخرجات داخل برامج المونتاج والخدع البصرية (<strong className="text-emerald-700">After Effects & Premiere Pro</strong>). نحن نحافظ على تطابق شكل منتجك الحقيقي، نضبط إيقاع الانتقالات مع التعليق الصوتي البشري، ونضيف الكابشن والمؤثرات الصوتية التي تحول الفيديو إلى أداة بيع حقيقية.
            </p>

            <h3 className="text-xl md:text-2xl font-black text-emerald-700 pt-2">
              3. التكامل بين فيديو الـ AI وصفحة الهبوط أو المتجر الإلكتروني
            </h3>
            <p>
              عندما يشاهد العميل فيديو إعلانياً مبهراً لمنتجك أو خدمتك، فإنه يضغط فوراً على الرابط ليتخذ قرار الشراء. ووجود الفيديو نفسه مدمجاً بأعلى سرعة داخل صفحة الهبوط أو متجرك الإلكتروني يعزز ثقة العميل ويضاعف معدل إتمام الطلبات (Conversion Rate).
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
              الأسئلة الشائعة حول <span className="text-emerald-600">تصميم فيديوهات الذكاء الاصطناعي</span>
            </h2>
          </div>

          <div className="space-y-4">
            {aiVideoFaqs.map((faq, idx) => (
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
            هل أنت مستعد لإبهار عملائك بفيديو إعلاني خارق بالذكاء الاصطناعي؟
          </h2>
          <p className="text-emerald-100 font-bold text-base md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            تواصل معنا الآن عبر الواتساب للحصول على فكرة وسيناريو مجاني وعرض سعر مخصص لإنتاج فيديو الذكاء الاصطناعي لمنتجك أو شركتك.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsappLink("مرحباً م. عمرو، أريد البدء في تصميم وإنتاج فيديو إعلاني بالذكاء الاصطناعي AI")}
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