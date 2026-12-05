// مصدر واحد لبيانات الموقع الأساسية (الدومين، الاسم، بيانات التواصل)
// الدومين يُقرأ من NEXT_PUBLIC_SITE_URL، والافتراضي هو النسخة الأساسية بدون www.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://amrsalm.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Amr Salem Studio";

export const SITE_LOCALE = "ar_SA";

/** يحوّل مساراً نسبياً إلى رابط مطلق على الدومين الأساسي */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const BRAND_SUFFIX =
  /\s*[|\-–—]\s*(?:استوديو\s+)?(?:م\.\s*)?عمرو\s+(?:سالم|محمد\s+السيد)(?:\s+الرقمي)?\s*$|\s*[|\-–—]\s*Amr Salem(?: Digital)?(?: Studio)?\s*$/i;

/** يشيل اسم البراند من آخر العنوان (لو مكتوب يدوياً في Sanity) لأن الـ template بيضيفه تلقائياً */
export function stripBrandSuffix(title: string): string {
  let t = title.trim();
  while (BRAND_SUFFIX.test(t)) t = t.replace(BRAND_SUFFIX, "").trim();
  return t;
}
