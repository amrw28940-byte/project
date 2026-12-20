import type { Issue, PageFacts, SiteFacts } from "./types";
import { looksLikeQuestion } from "./html";

const ok = (issue: Omit<Issue, "status">): Issue => ({ ...issue, status: "pass" });
const warn = (issue: Omit<Issue, "status">): Issue => ({ ...issue, status: "warn" });
const fail = (issue: Omit<Issue, "status">): Issue => ({ ...issue, status: "fail" });
const skip = (issue: Omit<Issue, "status">): Issue => ({ ...issue, status: "skip" });

/**
 * Arabic count agreement: 1, 2, 3-10 and 11+ each take a different form.
 * Pass whole phrases so the verb agrees too.
 */
export function pl(count: number, forms: { one: string; two: string; few: string; many: string }): string {
  const abs = Math.abs(count);
  if (abs === 1) return forms.one;
  if (abs === 2) return forms.two;
  if (abs >= 3 && abs <= 10) return `${n(count)} ${forms.few}`;
  return `${n(count)} ${forms.many}`;
}

export function n(value: number, digits = 0): string {
  return value.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

export function kb(bytes: number): string {
  return `${n(Math.round(bytes / 1024))} كيلوبايت`;
}

export function secs(ms: number): string {
  return `${n(ms / 1000, ms < 1000 ? 2 : 1)} ثانية`;
}

type PageContext = {
  siteHost: string;
  auditedTitles: { url: string; title: string | null }[];
  auditedDescriptions: { url: string; description: string | null }[];
  brokenLinks: { url: string; status: number | null }[];
  linksChecked: number;
  linkRedirects: { url: string; status: number }[];
  canonicalStatus: number | null;
  heavyImages: { url: string; bytes: number }[];
};

export function pageIssues(facts: PageFacts, ctx: PageContext): Issue[] {
  const issues: Issue[] = [];
  if (!facts.ok) {
    issues.push(
      skip({
        id: "page.fetch",
        category: "seo",
        weight: 0,
        title: `الصفحة مردّتش بشكل سليم (${facts.httpStatus ?? "من غير رد"})`,
        detail: facts.error ?? "السيرفر رد بكود خطأ، فمعرفناش نقرا محتوى الصفحة.",
        source: facts.requestedUrl,
      })
    );
    return issues;
  }

  const title = facts.title?.trim() ?? "";
  if (!title) {
    issues.push(
      fail({
        id: "seo.title",
        category: "seo",
        weight: 10,
        title: "الصفحة من غير عنوان",
        detail: "مفيش وسم title في كود الصفحة، وده اللي بيظهر في نتيجة جوجل وفي تاب المتصفح.",
        fix: "اكتب عنوان من 15 لـ 60 حرف يوصف اللي في الصفحة، ويبدأ بالحاجة اللي بتقدمها مش باسم الشركة.",
        source: "HTML <title>",
      })
    );
  } else if (title.length > 60) {
    issues.push(
      warn({
        id: "seo.title",
        category: "seo",
        weight: 10,
        title: `العنوان أطول من اللازم (${n(title.length)} حرف)`,
        detail: `العنوان الحالي: «${title}». جوجل بيعرض حوالي 60 حرف منه، والباقي بيتقطع.`,
        fix: "قصّر العنوان لحد 60 حرف، وسيب أهم كلمة في الأول.",
        source: "HTML <title>",
      })
    );
  } else if (title.length < 15) {
    issues.push(
      warn({
        id: "seo.title",
        category: "seo",
        weight: 10,
        title: `العنوان قصير أوي (${n(title.length)} حرف)`,
        detail: `العنوان الحالي: «${title}». العنوان القصير مش بيقول للزائر ولا لجوجل الصفحة بتقدم إيه.`,
        fix: "وسّع العنوان لحد 40-60 حرف، وحط فيه الخدمة أو المكان.",
        source: "HTML <title>",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.title",
        category: "seo",
        weight: 10,
        title: `العنوان مظبوط (${n(title.length)} حرف)`,
        detail: `«${title}»`,
        source: "HTML <title>",
      })
    );
  }

  const description = facts.metaDescription?.trim() ?? "";
  if (!description) {
    issues.push(
      warn({
        id: "seo.description",
        category: "seo",
        weight: 8,
        title: "مفيش وصف للصفحة",
        detail: "مفيش meta description، فجوجل بياخد أي جملة من الصفحة ويعرضها، وساعات بيعرض حاجة مش مفيدة.",
        fix: "اكتب وصف من 120 لـ 160 حرف بيقول فايدة الصفحة ولمين، وبيلخّص اللي الزائر هيلاقيه.",
        source: "HTML <meta name=description>",
      })
    );
  } else if (description.length > 165) {
    issues.push(
      warn({
        id: "seo.description",
        category: "seo",
        weight: 8,
        title: `وصف الصفحة طويل (${n(description.length)} حرف)`,
        detail: `الوصف الحالي بيبدأ بـ «${description.slice(0, 90)}…». جوجل بيقطع الوصف بعد حوالي 160 حرف.`,
        fix: "اختصر الوصف لحد 160 حرف وخلي الفايدة في أول سطر.",
        source: "HTML <meta name=description>",
      })
    );
  } else if (description.length < 50) {
    issues.push(
      warn({
        id: "seo.description",
        category: "seo",
        weight: 8,
        title: `وصف الصفحة قصير (${n(description.length)} حرف)`,
        detail: `الوصف الحالي: «${description}»`,
        fix: "اكتب وصف من 120 لـ 160 حرف، فيه الخدمة والجمهور والفرق اللي بتقدمه.",
        source: "HTML <meta name=description>",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.description",
        category: "seo",
        weight: 8,
        title: `وصف الصفحة مظبوط (${n(description.length)} حرف)`,
        detail: `«${description.slice(0, 110)}${description.length > 110 ? "…" : ""}»`,
        source: "HTML <meta name=description>",
      })
    );
  }

  if (facts.h1.length === 0) {
    issues.push(
      fail({
        id: "seo.h1",
        category: "seo",
        weight: 8,
        title: "مفيش عنوان رئيسي (H1) في الصفحة",
        detail: "الصفحة مفيهاش H1، والقارئ بيضيع أول ما يدخل، وجوجل بيستخدم H1 في فهم موضوع الصفحة.",
        fix: "حط H1 واحد بيقول موضوع الصفحة بجملة واضحة، ويكون ظاهر في أعلى المحتوى.",
        source: "HTML headings",
      })
    );
  } else if (facts.h1.length > 1) {
    issues.push(
      warn({
        id: "seo.h1",
        category: "seo",
        weight: 8,
        title: `فيه ${pl(facts.h1.length, { one: "عنوان رئيسي واحد", two: "عنوانين رئيسيين", few: "عناوين رئيسية", many: "عنوان رئيسي" })} (H1) في نفس الصفحة`,
        detail: `العناوين: ${facts.h1.slice(0, 4).map((h) => `«${h}»`).join(" / ")}. أكتر من H1 بيشتّت الموضوع الرئيسي.`,
        fix: "سيب H1 واحد للموضوع الأساسي، وحوّل الباقي لعناوين H2.",
        source: "HTML headings",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.h1",
        category: "seo",
        weight: 8,
        title: "العنوان الرئيسي (H1) موجود",
        detail: `«${facts.h1[0]}»`,
        source: "HTML headings",
      })
    );
  }

  const skips: string[] = [];
  let previous = 0;
  for (const heading of facts.headingOutline) {
    if (previous && heading.level > previous + 1) skips.push(`بعد H${previous} جاي H${heading.level} («${heading.text.slice(0, 40)}»)`);
    previous = heading.level;
  }
  if (skips.length) {
    issues.push(
      warn({
        id: "seo.headingOrder",
        category: "seo",
        weight: 4,
        title: `ترتيب العناوين فيه ${pl(skips.length, { one: "قفزة واحدة", two: "قفزتين", few: "قفزات", many: "قفزة" })}`,
        detail: `${skips.slice(0, 3).join("، ")}. القفز في المستويات بيصعّب على القارئ والزاحف فهم ترتيب المحتوى.`,
        fix: "خلّي العناوين بتنزل درجة درجة: H1 ثم H2 ثم H3، من غير ما تنطّ مستوى.",
        source: "HTML headings",
      })
    );
  } else if (facts.headingOutline.length >= 3) {
    issues.push(
      ok({
        id: "seo.headingOrder",
        category: "seo",
        weight: 4,
        title: "ترتيب العناوين متسلسل صح",
        detail: `الصفحة فيها ${n(facts.headingOutline.length)} عنوان مرتبين من غير قفزات.`,
        source: "HTML headings",
      })
    );
  }

  const robots = (facts.robotsMeta ?? "").toLowerCase();
  if (robots.includes("noindex")) {
    issues.push(
      fail({
        id: "seo.indexable",
        category: "seo",
        weight: 12,
        title: "الصفحة ممنوعة من الفهرسة",
        detail: `في تعليمات robots بقيمة «${facts.robotsMeta}»، يعني جوجل ممنوع يعرض الصفحة في نتائج البحث.`,
        fix: "لو الصفحة المفروض تظهر في البحث، شيل noindex من الوسم ومن هيدر X-Robots-Tag.",
        source: "meta robots / X-Robots-Tag",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.indexable",
        category: "seo",
        weight: 12,
        title: "الصفحة مسموح لها تظهر في البحث",
        detail: "مفيش noindex على الصفحة.",
        source: "meta robots / X-Robots-Tag",
      })
    );
  }

  if (!facts.canonical) {
    issues.push(
      warn({
        id: "seo.canonical",
        category: "seo",
        weight: 6,
        title: "مفيش رابط أساسي (canonical)",
        detail: "الصفحة مش بتقول لجوجل أنهي نسخة هي الأصل، وده بيسبب تكرار لو الصفحة بتتفتح بأكتر من رابط.",
        fix: "حط <link rel=\"canonical\"> فيه رابط الصفحة نفسه بالضبط.",
        source: "HTML <link rel=canonical>",
      })
    );
  } else {
    const canonHost = hostOf(facts.canonical, facts.finalUrl);
    const sameHost = canonHost === ctx.siteHost;
    issues.push(
      sameHost
        ? ok({
            id: "seo.canonical",
            category: "seo",
            weight: 6,
            title: "الرابط الأساسي (canonical) مظبوط",
            detail: `بيشاور على ${facts.canonical}`,
            source: "HTML <link rel=canonical>",
          })
        : warn({
            id: "seo.canonical",
            category: "seo",
            weight: 6,
            title: "الرابط الأساسي بيشاور على دومين تاني",
            detail: `canonical بيشاور على ${facts.canonical} بدل الصفحة نفسها. جوجل هيعتبر النسخة الأصلية هناك.`,
            fix: "خلّي canonical يشاور على رابط الصفحة نفسه على نفس الدومين، إلا لو فيه سبب واضح غير كده.",
            source: "HTML <link rel=canonical>",
          })
    );
  }

  if (!facts.lang) {
    issues.push(
      warn({
        id: "seo.lang",
        category: "seo",
        weight: 4,
        title: "لغة الصفحة مش معلنة",
        detail: "وسم html مفيهوش lang، فالمتصفح ومحركات البحث مش متأكدين الصفحة بأي لغة.",
        fix: "حط lang على وسم html، مثل lang=\"ar\" للصفحات العربية.",
        source: "HTML <html lang>",
      })
    );
  } else {
    const expected = facts.arabicRatio > 0.35 ? "ar" : null;
    if (expected && !facts.lang.toLowerCase().startsWith(expected)) {
      issues.push(
        warn({
          id: "seo.lang",
          category: "seo",
          weight: 4,
          title: "لغة الصفحة مش مطابقة للمحتوى",
          detail: `الصفحة معلنة «${facts.lang}» لكن أغلب النص عربي.`,
          fix: "ظبّط lang على لغة المحتوى الفعلية.",
          source: "HTML <html lang>",
        })
      );
    } else {
      issues.push(
        ok({
          id: "seo.lang",
          category: "seo",
          weight: 4,
          title: "لغة الصفحة معلنة",
          detail: `lang="${facts.lang}"`,
          source: "HTML <html lang>",
        })
      );
    }
  }

  if (!facts.viewport) {
    issues.push(
      fail({
        id: "seo.viewport",
        category: "seo",
        weight: 5,
        title: "الصفحة مش مهيّأة للموبايل",
        detail: "مفيش meta viewport، فالصفحة هتظهر مصغّرة على الموبايل والزائر هيضطر يكبّر بإيده.",
        fix: "حط <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> في الهيد.",
        source: "HTML <meta name=viewport>",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.viewport",
        category: "seo",
        weight: 5,
        title: "الصفحة مهيّأة للموبايل",
        detail: `viewport: ${facts.viewport}`,
        source: "HTML <meta name=viewport>",
      })
    );
  }

  const hasOg = Boolean(ogMeta(facts, "og:title")) && Boolean(ogMeta(facts, "og:image"));
  issues.push(
    hasOg
      ? ok({
          id: "seo.social",
          category: "seo",
          weight: 4,
          title: "معاينة الصفحة على السوشيال ميديا موجودة",
          detail: "في og:title و og:image، فالرابط بيظهر بصورة وعنوان لما حد يشاركه.",
          source: "HTML Open Graph",
        })
      : warn({
          id: "seo.social",
          category: "seo",
          weight: 4,
          title: "معاينة السوشيال ميديا ناقصة",
          detail: `الموجود: ${["og:title", "og:description", "og:image"].filter((k) => ogMeta(facts, k)).join("، ") || "مفيش"}.`,
          fix: "حط og:title و og:description و og:image (1200×630) عشان الرابط يظهر بشكل محترم على واتساب وفيسبوك ولينكدإن.",
          source: "HTML Open Graph",
        })
  );

  if (facts.images > 0) {
    const ratio = facts.imagesMissingAlt / facts.images;
    const issue = {
      id: "seo.imgAlt",
      category: "seo" as const,
      weight: 6,
      source: "HTML <img alt>",
    };
    if (ratio > 0.5) {
      issues.push(
        fail({
          ...issue,
          title: `${pl(facts.imagesMissingAlt, { one: "صورة واحدة", two: "صورتين", few: "صور", many: "صورة" })} من ${n(facts.images)} من غير نص بديل`,
          detail: "الصور من غير alt مش بتقول لمحرك البحث ولا لقارئ الشاشة إيه اللي فيها.",
          fix: "اكتب alt قصير بيوصف الصورة، ولو الصورة زخرفية سيب alt فاضي (alt=\"\").",
        })
      );
    } else if (ratio > 0.15) {
      issues.push(
        warn({
          ...issue,
          title: `${pl(facts.imagesMissingAlt, { one: "صورة واحدة", two: "صورتين", few: "صور", many: "صورة" })} من ${n(facts.images)} من غير نص بديل`,
          detail: "معظم الصور ليها alt، لكن فيه صور لسه من غيره.",
          fix: "كمّل الـ alt على الصور الباقية، خصوصًا صور المنتجات والأعمال.",
        })
      );
    } else {
      issues.push(
        ok({
          ...issue,
          title: "الصور ليها نص بديل",
          detail: `${n(facts.images - facts.imagesMissingAlt)} صورة من ${n(facts.images)} عندها alt.`,
        })
      );
    }
  }

  if (facts.internalLinks < 5) {
    issues.push(
      warn({
        id: "seo.internalLinks",
        category: "seo",
        weight: 5,
        title: `روابط داخلية قليلة (${n(facts.internalLinks)})`,
        detail: "الصفحة مش بتوصّل الزائر ولا الزاحف لصفحات تانية في الموقع.",
        fix: "ضيف روابط للخدمات والمدونة وصفحة التواصل داخل المحتوى نفسه، مش في القائمة بس.",
        source: "HTML <a>",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.internalLinks",
        category: "seo",
        weight: 5,
        title: `الروابط الداخلية كافية (${n(facts.internalLinks)})`,
        detail: `الصفحة فيها ${n(facts.internalLinks)} رابط داخلي و${n(facts.externalLinks)} رابط خارجي.`,
        source: "HTML <a>",
      })
    );
  }

  if (facts.wordCount < 120) {
    issues.push(
      fail({
        id: "seo.thin",
        category: "seo",
        weight: 6,
        title: `محتوى الصفحة قليل جدًا (${n(facts.wordCount)} كلمة)`,
        detail: "الصفحة فيها كلام قليل أوي في HTML، وصعب تفيد زائر بيدور على إجابة.",
        fix: "اكتب محتوى حقيقي يجاوب على أسئلة الزائر: الخدمة، السعر، المناطق، الأسئلة الشائعة.",
        source: "نص الصفحة",
      })
    );
  } else if (facts.wordCount < 300) {
    issues.push(
      warn({
        id: "seo.thin",
        category: "seo",
        weight: 6,
        title: `محتوى الصفحة خفيف (${n(facts.wordCount)} كلمة)`,
        detail: "الصفحة ممكن تكون كفاية لو صفحة تواصل، لكن لو صفحة خدمة فالمحتوى قليل.",
        fix: "ضيف تفاصيل مفيدة: إيه اللي بتقدمه، لمين، وليه أنت، وأسئلة شائعة.",
        source: "نص الصفحة",
      })
    );
  } else {
    issues.push(
      ok({
        id: "seo.thin",
        category: "seo",
        weight: 6,
        title: `محتوى الصفحة كافي (${n(facts.wordCount)} كلمة)`,
        detail: "الصفحة فيها نص كفاية للزائر وللزاحف.",
        source: "نص الصفحة",
      })
    );
  }

  if (facts.httpResourceCount > 0 && facts.finalUrl.startsWith("https://")) {
    issues.push(
      warn({
        id: "seo.mixedContent",
        category: "seo",
        weight: 5,
        title: `${pl(facts.httpResourceCount, { one: "ملف واحد بيتحمّل", two: "ملفين بيتحمّلوا", few: "ملفات بتتحمّل", many: "ملف بيتحمّل" })} بـ http على صفحة https`,
        detail: "المتصفح بيمنع أو بيحذّر من الملفات دي، والصفحة ممكن تبان ناقصة.",
        fix: "غيّر روابط الملفات لـ https.",
        source: "HTML",
      })
    );
  }

  const duplicate = ctx.auditedTitles.find((item) => item.url !== facts.finalUrl && item.title && item.title === title);
  if (duplicate) {
    issues.push(
      warn({
        id: "seo.duplicateTitle",
        category: "seo",
        weight: 5,
        title: "عنوان الصفحة مكرر في صفحة تانية",
        detail: `نفس العنوان «${title}» موجود في ${duplicate.url}. الصفحتين هيتنافسوا على نفس الكلمة.`,
        fix: "خلّي كل صفحة ليها عنوان مختلف يوصفها هي.",
        source: "HTML <title>",
      })
    );
  }

  const duplicateDescription = ctx.auditedDescriptions.find(
    (item) => item.url !== facts.finalUrl && item.description && item.description === description
  );
  if (duplicateDescription && description) {
    issues.push(
      warn({
        id: "seo.duplicateDescription",
        category: "seo",
        weight: 4,
        title: "وصف الصفحة مكرر في صفحة تانية",
        detail: `نفس الوصف موجود في ${duplicateDescription.url}. جوجل بيعتبر الصفحات دي متشابهة.`,
        fix: "اكتب وصف مختلف لكل صفحة يوصف محتواها هي.",
        source: "HTML <meta name=description>",
      })
    );
  }

  if (ctx.linksChecked > 0) {
    const broken = ctx.brokenLinks;
    const issue = { id: "seo.brokenLinks", category: "seo" as const, weight: 5, source: `فحص ${n(ctx.linksChecked)} روابط` };
    if (broken.length === 0) {
      issues.push(ok({ ...issue, title: "الروابط اللي فحصناها شغالة", detail: `جرّبنا ${n(ctx.linksChecked)} رابط داخلي وكلهم ردوا بشكل سليم.` }));
    } else {
      issues.push(
        warn({
          ...issue,
          title: `${pl(broken.length, { one: "رابط واحد مكسور", two: "رابطين مكسورين", few: "روابط مكسورة", many: "رابط مكسور" })} من ${n(ctx.linksChecked)}`,
          detail: broken.slice(0, 5).map((link) => `${link.url} (${link.status ?? "من غير رد"})`).join("، "),
          fix: "صلّح أو شيل الروابط دي، الزائر لما يلاقي رابط مكسور بيثق أقل في الموقع.",
        })
      );
    }
  }

  const looksArabic = facts.arabicRatio > 0.3;
  if (looksArabic) {
    issues.push(
      facts.dir === "rtl"
        ? ok({
            id: "seo.dir",
            category: "seo",
            weight: 3,
            title: "اتجاه الصفحة مضبوط للعربي",
            detail: 'الصفحة معلنة dir="rtl".',
            source: "HTML <html dir>",
          })
        : warn({
            id: "seo.dir",
            category: "seo",
            weight: 3,
            title: "الصفحة عربية من غير اتجاه معلن",
            detail: facts.dir ? `الاتجاه المعلن "${facts.dir}" والنص عربي.` : "مفيش dir على وسم html، فالمتصفح ممكن يعرض النص من الشمال.",
            fix: 'حط dir="rtl" على وسم html في الصفحات العربية.',
            source: "HTML <html dir>",
          })
    );
  }

  if (/[^\x00-\x7F]/.test(facts.finalUrl)) {
    issues.push(
      warn({
        id: "seo.arabicUrl",
        category: "seo",
        weight: 3,
        title: "رابط الصفحة فيه حروف عربية",
        detail: "المتصفح بيحوّل الحروف دي لرموز %، والرابط بيطول ويصعب مشاركته أو كتابته.",
        fix: "استخدم كلمات إنجليزية قصيرة في الروابط (transliteration) وسيب العربي للعنوان والمحتوى.",
        source: "رابط الصفحة",
      })
    );
  }

  if (ctx.linkRedirects.length) {
    issues.push(
      warn({
        id: "seo.linkRedirects",
        category: "seo",
        weight: 3,
        title: `${pl(ctx.linkRedirects.length, { one: "رابط داخلي واحد بيحوّل", two: "رابطين داخليين بيحوّلوا", few: "روابط داخلية بتحوّل", many: "رابط داخلي بيحوّل" })}`,
        detail: ctx.linkRedirects.slice(0, 4).map((link) => `${link.url} (${link.status})`).join("، ") + ". كل تحويل بيضيّع جزء من قوة الرابط ووقت الزائر.",
        fix: "خلّي الروابط الداخلية تشاور على العنوان النهائي مباشرة.",
        source: `فحص ${n(ctx.linksChecked)} روابط`,
      })
    );
  }

  if (ctx.canonicalStatus !== null) {
    issues.push(
      ctx.canonicalStatus >= 200 && ctx.canonicalStatus < 300
        ? ok({
            id: "seo.canonicalStatus",
            category: "seo",
            weight: 4,
            title: "الرابط الأساسي بيفتح فعلاً",
            detail: `canonical رد بكود ${ctx.canonicalStatus}.`,
            source: "canonical",
          })
        : fail({
            id: "seo.canonicalStatus",
            category: "seo",
            weight: 4,
            title: `الرابط الأساسي بيرد بكود ${ctx.canonicalStatus}`,
            detail: "الصفحة بتقول لجوجل إن النسخة الأصلية على رابط مش شغال، وساعتها جوجل ممكن يتجاهل الإشارة كلها.",
            fix: "خلّي canonical يشاور على رابط بيرد 200.",
            source: "canonical",
          })
    );
  }

  // ---- Speed ----
  if (facts.ttfbMs !== null) {
    const issue = { id: "speed.ttfb", category: "speed" as const, weight: 10, source: "قياس من سيرفر الفحص" };
    if (facts.ttfbMs < 400) {
      issues.push(ok({ ...issue, title: `السيرفر بيرد بسرعة (${secs(facts.ttfbMs)})`, detail: `أول رد من السيرفر وصل بعد ${secs(facts.ttfbMs)}، وده وقت كويس.` }));
    } else if (facts.ttfbMs < 900) {
      issues.push(warn({ ...issue, title: `السيرفر بيرد في ${secs(facts.ttfbMs)}`, detail: "الرد مقبول لكن ممكن يكون أسرع، وخصوصًا لو الزائر بعيد عن سيرفرك.", fix: "شغّل كاش على السيرفر (ISR أو CDN) بدل توليد الصفحة كل مرة." }));
    } else {
      issues.push(fail({ ...issue, title: `السيرفر بطيء في الرد (${secs(facts.ttfbMs)})`, detail: `أول رد من السيرفر أخد ${secs(facts.ttfbMs)}. الزائر بيقعد مستني قبل ما يشوف أي حاجة.`, fix: "قلّل شغل السيرفر عند الطلب، استخدم كاش، وقيس من جديد." }));
    }
  }

  const htmlIssue = { id: "speed.htmlSize", category: "speed" as const, weight: 6, source: "حجم HTML المستلم" };
  if (facts.htmlBytes > 400_000) {
    issues.push(fail({ ...htmlIssue, title: `صفحة HTML ضخمة (${kb(facts.htmlBytes)})`, detail: "الحجم ده بيتحمّل على موبايل شبكة ضعيفة قبل ما أي حاجة تظهر.", fix: "قلّل الكود المضمّن في الصفحة، وابعد البيانات الكبيرة عن HTML." }));
  } else if (facts.htmlBytes > 150_000) {
    issues.push(warn({ ...htmlIssue, title: `صفحة HTML كبيرة شوية (${kb(facts.htmlBytes)})`, detail: "مش كارثة، لكن كل كيلوبايت زيادة بيأثر على الموبايل.", fix: "شوف لو فيه كود أو بيانات مضمّنة ممكن تتشال من الصفحة." }));
  } else {
    issues.push(ok({ ...htmlIssue, title: `حجم HTML معقول (${kb(facts.htmlBytes)})`, detail: `الصفحة نفسها ${kb(facts.htmlBytes)} من غير الصور والملفات.` }));
  }

  if (facts.scripts.blocking > 0) {
    issues.push(
      warn({
        id: "speed.blocking",
        category: "speed",
        weight: 8,
        title: `${pl(facts.scripts.blocking, { one: "سكربت واحد بيوقف", two: "سكربتين بيوقفوا", few: "سكربتات بتوقف", many: "سكربت بيوقف" })} عرض الصفحة`,
        detail: "سكربتات في الهيد من غير async أو defer بتخلي المتصفح يستنى تحميلها قبل ما يرسم أي حاجة.",
        fix: "ضيف defer أو async للسكربتات دي، أو انقلها لآخر الصفحة.",
        source: "HTML <script>",
      })
    );
  } else {
    issues.push(ok({ id: "speed.blocking", category: "speed", weight: 8, title: "مفيش سكربتات بتوقف العرض", detail: "كل السكربتات في الهيد بتتحمّل من غير ما تعطّل الرسم.", source: "HTML <script>" }));
  }

  if (facts.externalDomains.length > 12) {
    issues.push(fail({ id: "speed.thirdParty", category: "speed", weight: 6, title: `الصفحة بتعتمد على ${pl(facts.externalDomains.length, { one: "دومين خارجي واحد", two: "دومينين خارجيين", few: "دومينات خارجية", many: "دومين خارجي" })}`, detail: `أمثلة: ${facts.externalDomains.slice(0, 6).join("، ")}. كل دومين زيادة = اتصال زيادة ممكن يتأخر.`, fix: "شيل السكربتات اللي مش بتستخدمها، واجّل الباقي لحد ما الصفحة تظهر.", source: "HTML" }));
  } else if (facts.externalDomains.length > 6) {
    issues.push(warn({ id: "speed.thirdParty", category: "speed", weight: 6, title: `الصفحة بتحمّل من ${pl(facts.externalDomains.length, { one: "دومين خارجي واحد", two: "دومينين خارجيين", few: "دومينات خارجية", many: "دومين خارجي" })}`, detail: `أمثلة: ${facts.externalDomains.slice(0, 6).join("، ")}.`, fix: "راجع كل سكربت خارجي: محتاجه فعلًا؟ ممكن يتأجل؟", source: "HTML" }));
  } else {
    issues.push(ok({ id: "speed.thirdParty", category: "speed", weight: 6, title: "عدد الدومينات الخارجية تحت السيطرة", detail: `${n(facts.externalDomains.length)} دومين خارجي بس.`, source: "HTML" }));
  }

  if (facts.images > 3) {
    if (facts.modernImages === 0) {
      issues.push(warn({ id: "speed.imagesFormat", category: "speed", weight: 4, title: `الصور بصيغ قديمة (${pl(facts.images, { one: "صورة واحدة", two: "صورتين", few: "صور", many: "صورة" })})`, detail: "مفيش صور WebP أو AVIF، وهي أصغر من JPG وPNG بنسبة كبيرة بنفس الجودة.", fix: "حوّل الصور لـ WebP أو خلي نظام الصور عندك يعملها تلقائي.", source: "HTML <img>" }));
    } else {
      issues.push(ok({ id: "speed.imagesFormat", category: "speed", weight: 4, title: "في صور بصيغ حديثة", detail: `${n(facts.modernImages)} صورة من ${n(facts.images)} بصيغة WebP أو AVIF.`, source: "HTML <img>" }));
    }
    if (facts.imagesNoDimensions / facts.images > 0.3) {
      issues.push(warn({ id: "speed.imgDimensions", category: "speed", weight: 3, title: `${pl(facts.imagesNoDimensions, { one: "صورة واحدة", two: "صورتين", few: "صور", many: "صورة" })} من غير أبعاد محددة`, detail: "الصور من غير width وheight بتخلي الصفحة تنطّ وهي بتحمّل، وده بيزعّل الزائر.", fix: "حدّد width وheight لكل صورة، أو استخدم صورة بتاخد مكانها من التصميم.", source: "HTML <img>" }));
    }
    if (facts.images > 10 && facts.imagesLazy === 0) {
      issues.push(warn({ id: "speed.lazy", category: "speed", weight: 2, title: "مفيش تحميل مؤجل للصور", detail: `الصفحة فيها ${pl(facts.images, { one: "صورة واحدة", two: "صورتين", few: "صور", many: "صورة" })} وكلها بتحمّل مرة واحدة.`, fix: "حط loading=\"lazy\" على الصور اللي تحت الشاشة الأولى.", source: "HTML <img loading>" }));
    }
  }

  if (ctx.heavyImages.length) {
    const worst = ctx.heavyImages[0];
    issues.push(
      warn({
        id: "speed.imageWeight",
        category: "speed",
        weight: 4,
        title: `${pl(ctx.heavyImages.length, { one: "صورة واحدة تقيلة", two: "صورتين تقيلين", few: "صور تقيلة", many: "صورة تقيلة" })} على الصفحة`,
        detail: ctx.heavyImages.map((image) => `${image.url.split("/").pop() || image.url} (${kb(image.bytes)})`).join("، ") + `. أكبر واحدة ${kb(worst.bytes)} وده بيتحمّل على موبايل قبل ما حد يشوف حاجة.`,
        fix: "اضغط الصور وحدّد أبعادها على المقاس اللي بتظهر بيه، واستخدم WebP أو AVIF.",
        source: "HEAD على الصور",
      })
    );
  }

  if (facts.scripts.inlineBytes > 250_000) {
    issues.push(warn({ id: "speed.inlineScripts", category: "speed", weight: 3, title: `${kb(facts.scripts.inlineBytes)} جافاسكريبت جوّه الصفحة`, detail: "الكود المضمّن بيكبّر الصفحة وبيتحمّل مع كل زيارة.", fix: "انقل الأكواد الكبيرة لملفات منفصلة تتكاش.", source: "HTML <script>" }));
  }

  // ---- AI readiness ----
  const aiIssue = { id: "ai.htmlContent", category: "ai" as const, weight: 14, source: "HTML من غير تنفيذ جافاسكريبت" };
  if (facts.wordCount >= 200) {
    issues.push(ok({ ...aiIssue, title: "المحتوى موجود في HTML نفسه", detail: `لقينا ${n(facts.wordCount)} كلمة في HTML اللي وصّلناه من السيرفر، يعني أي زاحف بيقراها من غير ما ينفّذ جافاسكريبت.` }));
  } else if (facts.wordCount < 120 && facts.scripts.total > 3) {
    issues.push(fail({ ...aiIssue, title: "المحتوى بيظهر بعد تشغيل جافاسكريبت", detail: `في HTML نفسه لقينا ${n(facts.wordCount)} كلمة بس، والصفحة بتحمّل ${n(facts.scripts.total)} سكربت. الزاحف اللي مش بينفّذ جافاسكريبت بيشوف صفحة شبه فاضية، وده حال معظم زواحف الذكاء الاصطناعي.`, fix: "خلّي المحتوى الأساسي يتبني على السيرفر (SSR أو SSG) بحيث يوصل في HTML الأول." }));
  } else {
    issues.push(warn({ ...aiIssue, title: `المحتوى في HTML قليل (${n(facts.wordCount)} كلمة)`, detail: "الصفحة فيها نص، لكن ممكن جزء كبير منه بيتبني بعد التحميل.", fix: "اتأكد إن أهم فقرة والأسئلة الشائعة موجودين في HTML الأول." }));
  }

  const validBlocks = facts.jsonLd.filter((block) => block.ok);
  const types = [...new Set(validBlocks.flatMap((block) => block.types))];
  if (validBlocks.length === 0) {
    issues.push(fail({ id: "ai.schema", category: "ai", weight: 10, title: "مفيش بيانات منظمة (Schema.org)", detail: "الصفحة مفيهاش JSON-LD، فمحرك البحث والمساعد الذكي بيفهموا الصفحة من النص بس، من غير أي توضيح من إنت مين وده إيه.", fix: "ضيف JSON-LD مناسب: Organization للموقع، LocalBusiness لو عندك مكان، Article للمقالات، FAQPage للأسئلة الشائعة.", source: "HTML application/ld+json" }));
  } else if (types.length === 0) {
    issues.push(warn({ id: "ai.schema", category: "ai", weight: 10, title: "بيانات منظمة من غير نوع واضح", detail: `في ${n(validBlocks.length)} بلوك JSON-LD بس مفيهوش @type مفهوم.`, fix: "حدّد @type صح في كل بلوك.", source: "HTML application/ld+json" }));
  } else {
    issues.push(ok({ id: "ai.schema", category: "ai", weight: 10, title: "في بيانات منظمة", detail: `الأنواع الموجودة: ${types.slice(0, 8).join("، ")}.`, source: "HTML application/ld+json" }));
  }

  const invalid = facts.jsonLd.filter((block) => !block.ok);
  if (invalid.length) {
    issues.push(fail({ id: "ai.schemaInvalid", category: "ai", weight: 4, title: `${pl(invalid.length, { one: "بلوك Schema واحد فيه خطأ", two: "بلوكين Schema فيهم خطأ", few: "بلوكات Schema فيهم خطأ", many: "بلوك Schema فيه خطأ" })}`, detail: "الكود مش JSON سليم، فمحرك البحث بيتجاهله بالكامل.", fix: "راجع البلوك في أداة اختبار البيانات المنظمة وصلّح الفاصلة أو القوس الناقص.", source: "HTML application/ld+json" }));
  }

  const schemaDates = facts.jsonLd.some((block) => /"(datePublished|dateModified)"/.test(block.raw));
  const hasDates = schemaDates || facts.timeTags.length > 0;
  issues.push(
    hasDates
      ? ok({ id: "ai.dates", category: "ai", weight: 6, title: "في تواريخ على الصفحة", detail: facts.timeTags.length ? `في ${n(facts.timeTags.length)} عنصر <time> على الصفحة.` : "في تاريخ نشر أو تحديث في البيانات المنظمة.", source: "HTML / JSON-LD" })
      : warn({ id: "ai.dates", category: "ai", weight: 6, title: "مفيش تاريخ نشر أو تحديث", detail: "من غير تاريخ، المساعد الذكي مش عارف المحتوى ده لسه صالح ولا قديم، وساعات بيفضّل مصدر أحدث.", fix: "ضيف تاريخ النشر والتحديث في JSON-LD، واظهر تاريخ التحديث للزائر.", source: "HTML / JSON-LD" })
  );

  issues.push(
    facts.hasAuthorSignal
      ? ok({ id: "ai.author", category: "ai", weight: 6, title: "في إشارة لكاتب المحتوى", detail: "الصفحة بتوضح مين كتب المحتوى، وده بيرفع الثقة.", source: "HTML / JSON-LD" })
      : warn({ id: "ai.author", category: "ai", weight: 6, title: "مش واضح مين كتب المحتوى", detail: "مفيش اسم كاتب ولا بيانات author في البيانات المنظمة.", fix: "ضيف اسم الكاتب وسطر تعريف بيه، واربطه في JSON-LD.", source: "HTML / JSON-LD" })
  );

  const paragraph = facts.firstParagraph ?? "";
  const paragraphWords = paragraph ? paragraph.split(/\s+/).filter(Boolean).length : 0;
  if (paragraphWords >= 25 && paragraphWords <= 140) {
    issues.push(ok({ id: "ai.directAnswer", category: "ai", weight: 8, title: "الصفحة بتبدأ بجواب مباشر", detail: `أول فقرة فيها ${n(paragraphWords)} كلمة: «${paragraph.slice(0, 120)}…»`, source: "نص الصفحة" }));
  } else if (!paragraph) {
    issues.push(warn({ id: "ai.directAnswer", category: "ai", weight: 8, title: "مفيش فقرة تعريفية في الأول", detail: "الصفحة بتبدأ بعناوين أو صور من غير جملة تقول إيه اللي هنا.", fix: "اكتب فقرة من 2-3 سطور تحت العنوان الرئيسي تجاوب: إيه ده، ولمين، وليه.", source: "نص الصفحة" }));
  } else {
    issues.push(warn({ id: "ai.directAnswer", category: "ai", weight: 8, title: "أول فقرة مش جواب مباشر", detail: `أول فقرة ${n(paragraphWords)} كلمة. الفقرات الطويلة أوي أو القصيرة أوي بتصعّب على النموذج إنه ياخد جواب.`, fix: "ابدأ بجملة واحدة واضحة بتجاوب على السؤال الأساسي، وبعدها التفاصيل.", source: "نص الصفحة" }));
  }

  const questionHeadings = facts.headingOutline.filter((h) => h.level > 1 && looksLikeQuestion(h.text)).length;
  issues.push(
    facts.hasFaqSchema || questionHeadings >= 2
      ? ok({ id: "ai.faq", category: "ai", weight: 4, title: "الصفحة بترد على أسئلة", detail: facts.hasFaqSchema ? "في FAQPage في البيانات المنظمة." : `في ${n(questionHeadings)} عنوان على شكل سؤال.`, source: "HTML" })
      : warn({ id: "ai.faq", category: "ai", weight: 4, title: "مفيش أسئلة شائعة", detail: "الصفحة مش بترد على أسئلة صريحة، والمساعد الذكي بيدور على جواب مباشر.", fix: "ضيف قسم أسئلة شائعة (3-6 أسئلة) بعناوين على شكل سؤال وجواب قصير، مع FAQPage في Schema.", source: "HTML" })
  );

  if (!facts.hasMain && !facts.hasArticle) {
    issues.push(warn({ id: "ai.landmarks", category: "ai", weight: 3, title: "الصفحة مش محددة البنية", detail: "مفيش main ولا article، فالزاحف مش عارف فين المحتوى الأساسي وسط القوائم والإعلانات.", fix: "غلّف المحتوى الأساسي في <main> والمقالات في <article>.", source: "HTML" }));
  } else {
    issues.push(ok({ id: "ai.landmarks", category: "ai", weight: 3, title: "بنية الصفحة واضحة", detail: `${facts.hasMain ? "main " : ""}${facts.hasArticle ? "article " : ""}${facts.hasNav ? "nav" : ""}`.trim(), source: "HTML" }));
  }

  const nosniff = (facts.headers["x-content-type-options"] ?? "").toLowerCase().includes("nosniff");
  const csp = facts.headers["content-security-policy"] ?? "";
  if (!nosniff || !csp) {
    const missing = [!nosniff ? "X-Content-Type-Options" : null, !csp ? "Content-Security-Policy" : null].filter(Boolean).join(" و ");
    issues.push(
      warn({
        id: "speed.securityHeaders",
        category: "speed",
        weight: 2,
        title: `هيدر أمان ناقص: ${missing}`,
        detail: "الهيدرات دي بتمنع المتصفح من تنفيذ محتوى غريب لو حصل اختراق، ومش بتأثر على السرعة لكن بتأثر على ثقة المتصفح.",
        fix: "ضيف X-Content-Type-Options: nosniff، و Content-Security-Policy مناسبة لموقعك.",
        source: "هيدرات الرد",
      })
    );
  }

  const hasLocalBusiness = facts.jsonLd.some((block) => block.types.includes("LocalBusiness"));
  if (facts.phoneOnPage && !hasLocalBusiness) {
    issues.push(
      warn({
        id: "ai.localBusiness",
        category: "ai",
        weight: 4,
        title: "في رقم تواصل من غير بيانات LocalBusiness",
        detail: "الصفحة فيها رقم تليفون، بس مفيش LocalBusiness في البيانات المنظمة، فجوجل والمساعدات مش عارفين المكان والعنوان والساعات.",
        fix: "ضيف LocalBusiness فيه name و address و telephone و openingHours، أو استخدم الكود الجاهز في آخر التقرير.",
        source: "HTML / JSON-LD",
      })
    );
  }

  if (facts.phoneOnPage || facts.sameAsLinks.length > 0) {
    issues.push(ok({ id: "ai.entity", category: "ai", weight: 4, title: "بيانات التواصل واضحة", detail: `${facts.phoneOnPage ? "في رقم تليفون على الصفحة. " : ""}${facts.sameAsLinks.length ? `وفي ${n(facts.sameAsLinks.length)} رابط حسابات على منصات تانية.` : ""}`, source: "HTML / JSON-LD" }));
  } else {
    issues.push(warn({ id: "ai.entity", category: "ai", weight: 4, title: "بيانات التواصل والحسابات مش واضحة", detail: "مفيش رقم تليفون ظاهر ولا روابط حسابات مرتبطة بالكيان.", fix: "ضيف رقم تواصل وروابط حساباتك في sameAs داخل Organization.", source: "HTML / JSON-LD" }));
  }

  return issues;
}

function ogMeta(facts: PageFacts, key: string): string | null {
  const value = facts.og[key];
  return value ? value : null;
}

export function siteIssues(site: SiteFacts, fonts: { faces: number; withoutDisplay: number; subsetted: number; files: number } | null = null): Issue[] {
  const issues: Issue[] = [];
  if (!site.https) {
    issues.push(fail({ id: "seo.https", category: "seo", weight: 12, title: "الموقع مش شغال على HTTPS", detail: "المتصفح بيحذّر الزائر إن الاتصال مش آمن، وجودل بيفضّل المواقع الآمنة.", fix: "شغّل شهادة SSL وحوّل كل http لـ https.", source: "رابط الموقع" }));
  } else {
    issues.push(ok({ id: "seo.https", category: "seo", weight: 12, title: "الموقع شغال على HTTPS", detail: "الاتصال مشفّر.", source: "رابط الموقع" }));
  }

  if (!site.robots.found) {
    issues.push(warn({ id: "seo.robots", category: "seo", weight: 6, title: "مفيش ملف robots.txt", detail: `جرّبنا ${site.robots.url} ومردّش بملف. الملف ده بيقول للزواحف إيه المسموح.`, fix: "ضيف robots.txt في جذر الموقع، وفيه سطر Sitemap.", source: "robots.txt" }));
  } else if (site.robots.blocksEverything) {
    issues.push(fail({ id: "seo.robots", category: "seo", weight: 6, title: "robots.txt بيمنع الزواحف من الموقع كله", detail: "في قاعدة Disallow: / للزواحف العامة، يعني الموقع مش هيظهر في البحث.", fix: "شيل القاعدة العامة، واسمح بالصفحات اللي عايزها تظهر.", source: "robots.txt" }));
  } else {
    issues.push(ok({ id: "seo.robots", category: "seo", weight: 6, title: "ملف robots.txt موجود", detail: `${site.robots.sitemapLines.length ? `وفيه ${n(site.robots.sitemapLines.length)} سطر Sitemap.` : "بس مفيهوش سطر Sitemap."}`, source: "robots.txt" }));
  }

  if (!site.sitemap.found) {
    issues.push(warn({ id: "seo.sitemap", category: "seo", weight: 6, title: "مفيش خريطة موقع (sitemap.xml)", detail: "مقدرناش نلاقي sitemap، فجوجل بيكتشف الصفحات بالروابط بس.", fix: "ولّد sitemap.xml واذكره في robots.txt.", source: "sitemap.xml" }));
  } else if (site.sitemap.urlCount === 0) {
    issues.push(warn({ id: "seo.sitemap", category: "seo", weight: 6, title: "خريطة الموقع فاضية", detail: `${site.sitemap.url} مفتوح بس مفيهوش روابط مفهومة.`, fix: "راجع صيغة الملف، لازم يكون XML فيه عناصر <loc>.", source: "sitemap.xml" }));
  } else {
    issues.push(ok({ id: "seo.sitemap", category: "seo", weight: 6, title: `خريطة الموقع موجودة (${n(site.sitemap.urlCount)} رابط)`, detail: `${site.sitemap.url}${site.sitemap.isIndex ? " (ملف فهرس)" : ""}${site.sitemap.hasLastmod ? "، وفيه تواريخ تحديث." : "، من غير تواريخ تحديث."}`, source: "sitemap.xml" }));
  }

  if (!site.compression) {
    issues.push(warn({ id: "speed.compression", category: "speed", weight: 6, title: "الصفحات مش مضغوطة", detail: "السيرفر بيرد بالصفحة من غير gzip أو brotli، والحجم بيبقى أكبر 3-4 مرات.", fix: "فعّل ضغط Brotli أو gzip على السيرفر أو الـ CDN.", source: "هيدرات الرد" }));
  } else {
    issues.push(ok({ id: "speed.compression", category: "speed", weight: 6, title: `الصفحات مضغوطة (${site.compression})`, detail: "السيرفر بيبعت الصفحة مضغوطة، وده بيقلل وقت التحميل.", source: "هيدرات الرد" }));
  }

  if (!site.hsts) {
    issues.push(warn({ id: "speed.hsts", category: "speed", weight: 3, title: "مفيش HSTS", detail: "المتصفح مش متذكّر إنه لازم يستخدم https دايمًا مع الموقع ده.", fix: "ضيف هيدر Strict-Transport-Security بعد ما تتأكد إن كل الموقع شغال https.", source: "هيدرات الرد" }));
  } else {
    issues.push(ok({ id: "speed.hsts", category: "speed", weight: 3, title: "HSTS مفعّل", detail: "المتصفح بيستخدم https تلقائيًا.", source: "هيدرات الرد" }));
  }

  const aiIssue = { id: "ai.robotsAi", category: "ai" as const, weight: 10, source: "robots.txt" };
  if (!site.robots.found) {
    issues.push(skip({ ...aiIssue, title: "معرفناش نفحص زواحف الذكاء الاصطناعي", detail: "مفيش robots.txt، فمفيش قواعد تتفحص. غياب الملف معناه إن كل الزواحف مسموح لها." }));
  } else if (site.robots.blockedBots.length) {
    issues.push(fail({ ...aiIssue, title: `${pl(site.robots.blockedBots.length, { one: "زاحف ذكاء اصطناعي واحد ممنوع", two: "زاحفين ذكاء اصطناعي ممنوعين", few: "زواحف ذكاء اصطناعي ممنوعة", many: "زاحف ذكاء اصطناعي ممنوع" })}`, detail: site.robots.blockedBots.map((b) => `${b.bot} (${b.rule})`).join("، ") + ". الزواحف دي بتغذي إجابات ChatGPT وPerplexity وClaude، ومنعها معناه إن الموقع مش هيظهر في إجاباتهم." , fix: "لو عايز الموقع يظهر في إجابات الأدوات دي، اسمح للزواحف دي. ولو مش عايز، سيبها ممنوعة عن قصد واعرف التكلفة." }));
  } else {
    issues.push(ok({ ...aiIssue, title: "زواحف الذكاء الاصطناعي مش ممنوعة", detail: "مفيش قواعد بتمنع GPTBot أو ClaudeBot أو PerplexityBot أو غيرهم." }));
  }

  const llmsIssue = { id: "ai.llmsTxt", category: "ai" as const, weight: 6, source: "llms.txt" };
  if (!site.llmsTxt.found) {
    issues.push(warn({ ...llmsIssue, title: "مفيش ملف llms.txt", detail: `جرّبنا ${site.llmsTxt.url} ومردّش بملف. الملف ده بيقدّم للموديلات خريطة مختصرة للمحتوى المهم.`, fix: "ضيف llms.txt في الجذر: عنوان الموقع، سطر تعريف، وروابط أهم الصفحات بوصف قصير." }));
  } else if (!site.llmsTxt.hasTitle || site.llmsTxt.linkCount < 3) {
    issues.push(warn({ ...llmsIssue, title: "llms.txt موجود بس ناقص", detail: `الحجم ${kb(site.llmsTxt.bytes)}، ${site.llmsTxt.hasTitle ? "فيه عنوان" : "مفيش عنوان"}، و${n(site.llmsTxt.linkCount)} رابط.`, fix: "ابدأ بعنوان H1، سطر تعريف، وبعدين روابط الصفحات المهمة بوصف قصير لكل واحدة." }));
  } else {
    issues.push(ok({ ...llmsIssue, title: "ملف llms.txt موجود", detail: `${site.llmsTxt.url} فيه عنوان و${n(site.llmsTxt.linkCount)} رابط.` }));
  }

  if (fonts && fonts.faces > 0) {
    const fontIssue = { id: "speed.fonts", category: "speed" as const, weight: 5, source: "ملفات CSS الموقع" };
    if (fonts.withoutDisplay > 0) {
      issues.push(
        warn({
          ...fontIssue,
          title: `${pl(fonts.withoutDisplay, { one: "خط واحد من غير font-display", two: "خطين من غير font-display", few: "خطوط من غير font-display", many: "خط من غير font-display" })}`,
          detail: `${pl(fonts.faces, { one: "خط واحد", two: "خطين", few: "خطوط", many: "خط" })} معرّفة في CSS، و${n(fonts.withoutDisplay)} منهم من غير font-display. المتصفح بيفضل يخفي النص لحد ما الخط يوصل، وده بيخلي الصفحة تبان فاضية لحظة.`,
          fix: "حط font-display: swap أو optional على كل @font-face.",
        })
      );
    } else {
      issues.push(
        ok({
          ...fontIssue,
          title: "الخطوط بتتحمّل من غير ما تخفي النص",
          detail: `كل الخطوط (${n(fonts.faces)}) معرّفة font-display، فالنص بيظهر بخط النظام لحد ما خطك يوصل.`,
        })
      );
    }
    if (fonts.faces >= 2 && fonts.subsetted === 0) {
      issues.push(
        warn({
          ...fontIssue,
          title: "الخطوط من غير تقسيم unicode-range",
          detail: "مفيش unicode-range في @font-face، يعني المتصفح بيحمّل نطاق الحروف كله حتى لو الصفحة عربية بس.",
          fix: "استخدم خطوط مقسّمة بنطاقات (العربي وحده، اللاتيني وحده) عشان تحمّل أقل.",
        })
      );
    }
  }

  if (site.hreflang.length >= 2) {
    issues.push(ok({ id: "ai.hreflang", category: "ai", weight: 3, title: "النسخ بلغات تانية معلنة", detail: `${pl(site.hreflang.length, { one: "نسخة واحدة بلغة تانية", two: "نسختين بلغتين تانيتين", few: "نسخ بلغات مختلفة", many: "نسخة بلغات مختلفة" })} مربوطة بـ hreflang.`, source: "HTML hreflang" }));
  }

  return issues;
}

function hostOf(href: string, base: string): string | null {
  try {
    return new URL(href, base).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}
