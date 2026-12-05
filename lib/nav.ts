// مصدر واحد للتنقل والخدمات والدول وبيانات التواصل — بيستخدمه الهيدر والفوتر والرئيسية.

export const WHATSAPP_NUMBER = "201020347946";
export const DISPLAY_PHONE = "01020347946";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const CONSULT_MESSAGE = "مرحباً م. عمرو، أرغب في حجز استشارة مجانية لمناقشة مشروعي.";

export type ServiceKey = "nextjs" | "seo" | "shopify" | "wordpress" | "landing" | "ai";

export const SERVICES: {
  key: ServiceKey;
  name: string;
  short: string;
  href: string;
  description: string;
}[] = [
  {
    key: "nextjs",
    name: "تطوير مواقع Next.js",
    short: "Next.js",
    href: "/services/nextjs",
    description: "مواقع وتطبيقات ويب فائقة السرعة بـ Next.js وReact، مبنية لتتصدّر جوجل من أول يوم.",
  },
  {
    key: "seo",
    name: "تحسين محركات البحث SEO",
    short: "SEO",
    href: "/services/seo",
    description: "سيو تقني ومحلي ودلالي يرفع موقعك للصفحة الأولى ويجلب زيارات تشتري فعلاً.",
  },
  {
    key: "shopify",
    name: "تصميم متاجر شوبيفاي",
    short: "Shopify",
    href: "/services/shopify",
    description: "متاجر Shopify احترافية مع ربط الدفع والشحن، مصممة لرفع معدل التحويل.",
  },
  {
    key: "wordpress",
    name: "تصميم مواقع ووردبريس",
    short: "WordPress",
    href: "/services/wordpress",
    description: "مواقع شركات ومتاجر WooCommerce مخصصة وسريعة يسهل عليك إدارتها.",
  },
  {
    key: "landing",
    name: "صفحات الهبوط التسويقية",
    short: "Landing Pages",
    href: "/services/landing-pages",
    description: "صفحات هبوط بيعية عالية التحويل لحملاتك الإعلانية على جوجل وميتا وتيك توك.",
  },
  {
    key: "ai",
    name: "فيديوهات الذكاء الاصطناعي",
    short: "AI Video",
    href: "/services/vidioai",
    description: "فيديوهات إعلانية وتسويقية بالذكاء الاصطناعي لعلامتك التجارية ومتجرك.",
  },
];

export const MAIN_NAV = [
  { name: "الرئيسية", href: "/" },
  { name: "الأعمال", href: "/projects" },
  { name: "المدونة", href: "/blog" },
  { name: "من أنا", href: "/about" },
  { name: "تواصل", href: "/contact" },
];

export const LOCATIONS: { name: string; href: string; group: "gulf" | "egypt" }[] = [
  { name: "السعودية", href: "/websitedesigncompanysaudiarabia", group: "gulf" },
  { name: "الرياض", href: "/websitedesigncompanyriyadh", group: "gulf" },
  { name: "جدة", href: "/websitedesigncompanyjeddah", group: "gulf" },
  { name: "الإمارات", href: "/websitedesigncompanyuae", group: "gulf" },
  { name: "دبي", href: "/websitedesigncompanydubai", group: "gulf" },
  { name: "الشارقة", href: "/websitedesigncompanysharjah", group: "gulf" },
  { name: "الكويت", href: "/websitedesigncompanykuwait", group: "gulf" },
  { name: "مصر", href: "/websitedesigncompanyegypt", group: "egypt" },
  { name: "القاهرة", href: "/websitedesigncompanycairo", group: "egypt" },
  { name: "الإسكندرية", href: "/websitedesigncompanyalexandria", group: "egypt" },
];

export const SOCIALS = [
  { name: "واتساب", href: whatsappLink(), key: "whatsapp" as const },
  { name: "فيسبوك", href: "https://www.facebook.com/nadersalm123", key: "facebook" as const },
  { name: "لينكد إن", href: "https://www.linkedin.com/in/amr-salem-5765b0401/", key: "linkedin" as const },
];

// مشاريع حقيقية من سابقة الأعمال (الصور محسّنة في /public/work)
export const PROJECTS = [
  { slug: "pest-control-sa", name: "Pest Control SA", domain: "pest-control-sa.vercel.app", url: "https://pest-control-sa.vercel.app/", tag: "خدمات منزلية — السعودية", stack: "Next.js" },
  { slug: "thelighthousee", name: "The Light House", domain: "thelighthousee.com", url: "https://www.thelighthousee.com/en", tag: "سياحة وغوص", stack: "Next.js" },
  { slug: "mdadak", name: "Mdadak", domain: "mdadak.com", url: "https://mdadak.com/", tag: "منصة تعليمية وخدمات", stack: "Web Platform" },
  { slug: "ahmtegypttravel", name: "AHMT Egypt Travel", domain: "ahmtegypttravel.com", url: "https://www.ahmtegypttravel.com/", tag: "سياحة وسفر وحجوزات", stack: "Booking" },
  { slug: "purehuskgold", name: "Pure Husk Gold", domain: "purehuskgold.myeasyorders.com", url: "https://purehuskgold.myeasyorders.com/", tag: "متجر إلكتروني وصفحة هبوط", stack: "E-commerce" },
  { slug: "amnkhaligi", name: "Amn Khaligi", domain: "amnkhaligi.com", url: "https://www.amnkhaligi.com/", tag: "أنظمة أمنية — الخليج", stack: "Corporate" },
  { slug: "uniquee-ws", name: "Unique Web Solutions", domain: "uniquee-ws.com", url: "https://www.uniquee-ws.com/", tag: "وكالة رقمية وبرمجيات", stack: "Agency" },
  { slug: "adsagencymarketing", name: "Ads Agency Marketing", domain: "adsagencymarketing.com", url: "https://www.adsagencymarketing.com/", tag: "تسويق رقمي وإعلانات", stack: "Agency" },
  { slug: "cobra-plast", name: "Cobra Plast", domain: "cobra-plast.com", url: "https://cobra-plast.com/", tag: "مصنع وصناعات بلاستيكية", stack: "Corporate" },
  { slug: "elsubaie", name: "El Subaie", domain: "elsubaie.com", url: "https://elsubaie.com/", tag: "شركة أعمال وتجارة", stack: "Corporate" },
  { slug: "halaselim", name: "Hala Selim", domain: "halaselim.com", url: "https://www.halaselim.com/", tag: "منصة شخصية واستشارية", stack: "Personal Brand" },
  { slug: "travelfriend-ag", name: "Travel Friend AG", domain: "travelfriend-ag.com", url: "https://www.travelfriend-ag.com/", tag: "برامج سياحية دولية", stack: "Tourism" },
] as const;
