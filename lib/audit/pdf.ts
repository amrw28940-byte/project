import type { AuditReport, Issue } from "./types";
import type { GscData } from "./gsc";

export type Brand = { name: string | null; notes: string | null; logoDataUrl: string | null };

const esc = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NAVY = "#103C5F";
const TEAL = "#448D82";
const MINT = "#7ECDBC";
const PALE = "#E9F5FC";

/** Numbers in the Latin face, never Arabic-Indic, so tables line up. */
const num = (value: number | string): string => `<span class="num">${value}</span>`;

/** Tool bands, kept from the report itself: 85+ كويس, 65+ محتاج شغل, below that ضعيف. */
function band(score: number | null): string {
  if (score === null) return "مش مقاس";
  if (score >= 85) return "كويس";
  if (score >= 65) return "محتاج شغل";
  return "ضعيف";
}

/** Four severities from the tool's own weights, so the label never invents urgency. */
function severity(issue: Issue): { word: string; fill: string } {
  const heavy = issue.status === "fail" ? issue.weight >= 8 : false;
  if (heavy) return { word: "حرج", fill: NAVY };
  if (issue.status === "fail") return { word: "مرتفع", fill: TEAL };
  if (issue.weight >= 6) return { word: "متوسط", fill: "#6B8296" };
  return { word: "منخفض", fill: "#C9D8E2" };
}

function scoreBar(score: number | null): string {
  const filled = Math.round(((score ?? 0) / 100) * 10);
  return `<div class="segbar">${Array.from({ length: 10 }, (_, index) =>
    `<span class="seg ${index < filled ? "on" : "off"}"></span>`
  ).join("")}</div>`;
}

const NUM = new Intl.NumberFormat("en-US");

const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

/** 2026-11-19 becomes 19 نوفمبر 2026, so nobody has to guess day from month. */
const dayAr = (iso: string | null | undefined): string => {
  if (!iso) return "—";
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.getUTCDate()} ${MONTHS_AR[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

const DATE_AR = (iso: string): string =>
  new Date(iso).toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" });

/* ---------- rough height model, so findings can be split across pages ---------- */

const BODY_CHARS = 63; // per line, 4 columns at 9.5pt
const HEAD_CHARS = 46; // per line, 4 columns at 12.5pt bold
const lines = (text: string, per: number): number => Math.max(1, Math.ceil(text.length / per));

function findingHeight(issue: Issue): number {
  const head = lines(issue.title, HEAD_CHARS) * 6.35;
  const detail = lines(issue.detail, BODY_CHARS) * 4.94;
  const fix = issue.fix ? lines(`إزاي تصلحه: ${issue.fix}`, BODY_CHARS) * 4.94 + 1.5 : 0;
  return 8 + head + 2 + 4.94 + 1.5 + detail + fix;
}

type Block = { html: string; height: number };

function chunk(blocks: Block[], capacity: number): Block[][] {
  const pages: Block[][] = [];
  let current: Block[] = [];
  let used = 0;
  for (const block of blocks) {
    if (current.length && used + block.height > capacity) {
      pages.push(current);
      current = [];
      used = 0;
    }
    current.push(block);
    used += block.height;
  }
  if (current.length) pages.push(current);
  return pages;
}

export function buildReportHtml(
  report: AuditReport,
  brand: Brand,
  shots: { phone: string | null; desktop: string | null },
  gsc: GscData | null = null
): string {
  const domain = `${report.host}${report.auditedPrefix ?? ""}`;
  const score = report.scores.overall;
  const brandName = brand.name?.trim() || "عمرو سالم · استوديو";
  const hasOwnBrand = Boolean(brand.name?.trim() || brand.logoDataUrl);
  const date = DATE_AR(report.fetchedAt);
  const titleSize = domain.length > 24 ? "32pt" : "40pt";

  const failures = report.pages.flatMap((page) =>
    page.issues
      .filter((issue) => issue.status === "fail" || issue.status === "warn")
      .map((issue) => ({ issue, page: page.label }))
  );
  const siteWide = report.siteIssues.filter((issue) => issue.status === "fail" || issue.status === "warn");

  const finding = (issue: Issue, context: string): string => {
    const sev = severity(issue);
    return `<article class="finding${sev.word === "حرج" ? " critical" : ""}">
      <div class="sev"><span class="sevmark ${sev.word === "منخفض" ? "outline" : ""}" style="background:${sev.fill}"></span><span class="sevword">${sev.word}</span></div>
      <div class="fbody">
        <h4>${esc(issue.title)}</h4>
        <p class="ctx">${esc(context)}</p>
        <p>${esc(issue.detail)}</p>
        ${issue.fix ? `<p class="fix"><span class="fixtag">إزاي تصلحه:</span> ${esc(issue.fix)}</p>` : ""}
      </div>
    </article>`;
  };

  const findingBlocks: Block[] = [
    ...siteWide.map((issue) => ({ html: finding(issue, "على الموقع كله"), height: findingHeight(issue) })),
    ...failures.slice(0, 14).map((entry) => ({
      html: finding(entry.issue, entry.page),
      height: findingHeight(entry.issue),
    })),
  ];
  if (!findingBlocks.length) {
    findingBlocks.push({ html: `<p>مفيش مشاكل أو ملاحظات على الصفحات اللي فحصناها.</p>`, height: 20 });
  }

  const categories = (["seo", "speed", "ai"] as const)
    .map((key) => {
      const item = report.scores[key];
      const label = key === "seo" ? "السيو" : key === "speed" ? "السرعة" : "جاهزية الذكاء الاصطناعي";
      return `<div class="kv"><span class="label">${label}</span><span class="value">${item.score ?? "—"}<span class="of">/100</span></span></div>`;
    })
    .join("");

  const nextSteps = report.priorities.length
    ? `<ol class="steps">${report.priorities
        .slice(0, 6)
        .map(
          (item) =>
            `<li><span class="stepnum">${item.category === "seo" ? "سيو" : item.category === "speed" ? "سرعة" : "ذكاء"}</span>
             <div><b>${esc(item.title)}</b><p>${esc(item.fix ?? item.detail)}</p></div></li>`
        )
        .join("")}</ol>`
    : `<p>مفيش خطوات مطلوبة دلوقتي.</p>`;

  const shotsPage = `<div class="shotsbed">
      ${
        shots.desktop
          ? `<figure class="desktop"><div class="bed"><img src="${shots.desktop}" alt=""/></div><figcaption>الرئيسية · ${num("1280")}px</figcaption></figure>`
          : `<figure class="desktop"><p class="caption">مقدرناش نرسم نسخة الكمبيوتر في المرة دي.</p></figure>`
      }
      ${
        shots.phone
          ? `<figure class="phone"><div class="bed"><img src="${shots.phone}" alt=""/></div><figcaption>الرئيسية · ${num("390")}px</figcaption></figure>`
          : `<figure class="phone"><p class="caption">مقدرناش نرسم نسخة الموبايل في المرة دي.</p></figure>`
      }
    </div>
    <p class="caption shotnote">الصفحة الرئيسية زي ما ظهرت في المتصفح وقت الفحص، بعرض كل نسخة بالبكسل.</p>`;

  const whatEach = `<h3 class="sub">اللي بيقيسه كل قسم</h3>
    <div class="kvlist wide">
      <div class="kv"><span class="label">السيو</span><span class="value small">العنوان والوصف والهيكل والروابط والبيانات المنظمة وملفات robots وsitemap.</span></div>
      <div class="kv"><span class="label">السرعة</span><span class="value small">حجم الصفحة والصور والخطوط والسكربتات اللي بتوقف الرسم وزمن الاستجابة.</span></div>
      <div class="kv"><span class="label">جاهزية الذكاء الاصطناعي</span><span class="value small">المحتوى من غير جافاسكريبت، والبيانات المنظمة، والأسئلة الشائعة، وبيانات التواصل.</span></div>
    </div>`;

  const method = `<p>الفحص بيقرا الصفحة زي ما الزاحف بيقراها، من غير تنفيذ جافاسكريبت، وبيختبر ${num(report.pages.length)} صفحات: الصفحة اللي طلبتها وأهم الصفحات المرتبطة بيها.</p>
    <div class="kvlist">
      <div class="kv"><span class="label">الرابط</span><span class="value small" dir="ltr">${esc(report.siteUrl)}</span></div>
      <div class="kv"><span class="label">تاريخ الفحص</span><span class="value small">${esc(date)}</span></div>
      <div class="kv"><span class="label">الصفحات</span><span class="value small">${report.pages.length}</span></div>
      <div class="kv"><span class="label">الوقت</span><span class="value small">${num(Math.round(report.durationMs / 100) / 10)} ثانية</span></div>
    </div>
    ${whatEach}
    ${
      report.limits.length
        ? `<h3 class="sub">اللي مقدرناش نفحصه</h3>
           <ul class="limits">${report.limits.map((limit) => `<li>${esc(limit)}</li>`).join("")}</ul>`
        : ""
    }`;

  const cover = `<section class="page cover">
    <div class="mark"><span class="markname">عمرو سالم</span><span class="marksub">DIGITAL STUDIO</span></div>
    <div class="eyebrow">تقرير تدقيق</div>
    <h1 class="covertitle" style="font-size:${titleSize}">${esc(domain)}</h1>
    <div class="coversub">السيو · السرعة · جاهزية الذكاء الاصطناعي</div>
    <div class="scoreblock">
      <div class="bignum">${score ?? "—"}<span class="of100">/100</span></div>
      ${scoreBar(score)}
      <div class="bandword">${band(score)}</div>
    </div>
    <div class="prepared">
      <div class="preplabel">أُعِدَّ لـ</div>
      <div class="preprow">
        ${brand.logoDataUrl ? `<span class="plate"><img src="${brand.logoDataUrl}" alt=""/></span>` : ""}
        <span class="prepname${brand.logoDataUrl ? "" : " big"}">${esc(brandName)}</span>
      </div>
    </div>
    <div class="coverfoot"><span dir="ltr">amrsalm.com/ar/audit</span><span>${esc(date)}</span></div>
  </section>`;

  const scorePage = `<h2 class="sect"><span class="secno">%SECNO%</span>النتيجة</h2>
    <p class="subline" dir="auto"><span dir="ltr">${esc(domain)}</span> · ${esc(date)}</p>
    <div class="scorebody">
      <div class="scorerow"><div class="bignum navy">${score ?? "—"}<span class="of100">/100</span></div><div class="bandbig">${band(score)}</div></div>
      ${scoreBar(score)}
      <div class="kvlist wide">${categories}</div>
    </div>
    <p class="note">النتيجة من 100، ومبنية على الأوزان دي: السيو ${num("35")}%، السرعة ${num("25")}%، جاهزية الذكاء الاصطناعي ${num("40")}%. كل بند ليه وزن، والملاحظة بتاخد نص الوزن.</p>`;

  const profile = report.profile?.items?.length
    ? `<div class="profile">${report.profile.items
        .map(
          (item) => `<div class="prow">
            <div class="pcell"><span class="label">${esc(item.label)}</span></div>
            <div class="pbody">
              <div class="pval${item.confirmed ? "" : " unknown"}">${esc(item.value)}</div>
              <p class="pev">${esc(item.evidence.replace(/\.\s*$/, ""))}</p>
            </div>
          </div>`
        )
        .join("")}</div>
      <div class="profilehow">
        <span class="label">إزاي عرفنا ده</span>
        <p>لغة الموقع من وسم lang في الصفحة. النظام من أثر حقيقي في الصفحة أو في رد السيرفر، زي مسار أصول أو وسم generator، مش من تخمين. الاستضافة والدومين من سجلات النت نفسها: بنسأل سيرفرات DNS عن الدومين، واسم الشركة من سجل RDAP الرسمي اللي بيشرف على النطاق أو على عنوان الشبكة.</p>
      </div>
      ${
        report.profile.items.some((item) => !item.confirmed)
          ? `<p class="note" style="position:static;margin-top:8mm">اللي جنبه «مش ظاهر» معناه إن السجل الرسمي مردّش بالاسم. سيبناها فاضية بدل ما نخمّن.</p>`
          : ""
      }`
    : null;

  const gscRow = (label: string, value: string, evidence?: string): string =>
    `<div class="prow compact">
      <div class="pcell"><span class="label">${esc(label)}</span></div>
      <div class="pbody">
        <div class="pval">${esc(value)}</div>
        ${evidence ? `<p class="pev">${esc(evidence.replace(/\.\s*$/, ""))}</p>` : ""}
      </div>
    </div>`;

  const gscPage = !gsc
    ? `<p>القسم ده بيقرا من حسابك إنت في Search Console: الصفحات دي بتظهر على أي كلمات، وفي أي ترتيب، وبتاخد كام ظهور وكام ضغطة. الأرقام بتيجي من جوجل نفسها، مش من تقديرات.</p>
       <p>التقرير ده اتعمل من غير ربط، فمفيش أرقام ترتيب فيه.</p>
       <div class="profilehow"><span class="label">إزاي تربط</span><p>١. من صفحة التقرير على amrsalm.com/ar/audit اضغط «اربط Search Console».<br>٢. اختار حساب جوجل اللي الموقع متوثّق عليه في Search Console، ووافق على القراءة فقط.<br>٣. ارجع للتقرير، هتلاقي الأرقام، وتقدر تنزّل نسخة PDF فيها الترتيب.</p></div>
       <div class="profilehow"><span class="label">إيه اللي هيظهر لما تربط</span><p>أعلى الكلمات اللي موقعك بيظهر عليها وترتيبك في كل واحدة، وأهم الصفحات وترتيبها، وكلمات ترتيبك فيها بين 11 و20 وبتاخد ظهور من غير نقرات. ولو مفيش عند جوجل بيانات للموقع، السطر بيقول كده صريح بدل ما يبان إن ترتيبك وحش.</p></div>
       <p class="note" style="position:static;margin-top:8mm">الربط مجاني، والقراءة فقط من حساب صاحب الموقع، والصلاحية بتفضل في متصفحه هو مش عندنا.</p>`
    : `<div class="profile">
        ${
          gsc.totals
            ? gscRow("النقرات", NUM.format(gsc.totals.clicks), gsc.previous ? `الفترة اللي قبلها ${NUM.format(gsc.previous.clicks)} نقرة و${NUM.format(gsc.previous.impressions)} ظهور` : undefined) +
              gscRow("الظهور", NUM.format(gsc.totals.impressions)) +
              gscRow("متوسط الترتيب", String(Math.round(gsc.totals.position * 10) / 10))
            : ""
        }
      </div>
      ${
        gsc.queries.length
          ? `<h3 class="sub">أعلى الكلمات</h3>
             <table class="gtable">
               <thead><tr><th class="q">الكلمة</th><th class="n">الترتيب</th><th class="n">ظهور</th><th class="n">نقرات</th></tr></thead>
               <tbody>${gsc.queries
                 .slice(0, 8)
                 .map(
                   (row) =>
                     `<tr><td class="q">${esc(row.query)}</td><td class="n">${row.position}</td><td class="n">${NUM.format(row.impressions)}</td><td class="n">${NUM.format(row.clicks)}</td></tr>`
                 )
                 .join("")}</tbody>
             </table>`
          : ""
      }
      ${
        gsc.pages.length
          ? `<h3 class="sub">أهم الصفحات</h3>
             <table class="gtable">
               <thead><tr><th class="q">الصفحة</th><th class="n">الترتيب</th><th class="n">ظهور</th><th class="n">نقرات</th></tr></thead>
               <tbody>${gsc.pages
                 .slice(0, 5)
                 .map((row) => {
                   let path = row.page;
                   try {
                     path = decodeURIComponent(new URL(row.page).pathname) || "/";
                   } catch {
                     path = row.page;
                   }
                   return `<tr><td class="q" dir="ltr">${esc(path)}</td><td class="n">${row.position}</td><td class="n">${NUM.format(row.impressions)}</td><td class="n">${NUM.format(row.clicks)}</td></tr>`;
                 })
                 .join("")}</tbody>
             </table>`
          : ""
      }
      ${gsc.note ? `<p class="note" style="position:static;margin-top:6mm">${esc(gsc.note)}</p>` : ""}
      <p class="note" style="position:static;margin-top:6mm">المصدر: Search Console من حساب صاحب الموقع${gsc.property ? `، خاصية ${gsc.property}` : ""}${gsc.period ? `، من ${dayAr(gsc.period.start)} إلى ${dayAr(gsc.period.end)}` : ""}. قراءة مباشرة من جوجل، ومفيش أي تقديرات.</p>`;

  const findingsPages = chunk(findingBlocks, 203);

  let sectionNo = 0;
  const sec = (): string => String(++sectionNo).padStart(2, "0");
  const scoreNo = sec();
  const profileNo = profile ? sec() : null;
  const methodNo = sec();
  const findingsNo = sec();
  const gscNo = sec();
  const shotsNo = sec();
  const nextNo = sec();

  const bodies: { section: string; inner: string }[] = [
    { section: "النتيجة", inner: scorePage.replace("%SECNO%", scoreNo) },
    ...(profileNo
      ? [{ section: "الموقع نفسه", inner: `<h2 class="sect"><span class="secno">${profileNo}</span>الموقع نفسه</h2>${profile}` }]
      : []),
    { section: "الطريقة والنطاق", inner: `<h2 class="sect"><span class="secno">${methodNo}</span>الطريقة والنطاق</h2>${method}` },
    ...findingsPages.map((blocks, index) => ({
      section: "الملاحظات",
      inner:
        index === 0
          ? `<h2 class="sect"><span class="secno">${findingsNo}</span>الملاحظات</h2>${blocks.map((block) => block.html).join("")}`
          : `<h2 class="sect cont"><span class="secno">${findingsNo}</span>الملاحظات <span class="contword">تكملة</span></h2>${blocks
              .map((block) => block.html)
              .join("")}`,
    })),
    { section: "الترتيب في جوجل", inner: `<h2 class="sect"><span class="secno">${gscNo}</span>الترتيب في جوجل</h2>${gscPage}` },
    { section: "الشكل على الشاشات", inner: `<h2 class="sect"><span class="secno">${shotsNo}</span>الشكل على الشاشات</h2>${shotsPage}` },
    {
      section: "الخطوات الجاية",
      inner: `<h2 class="sect"><span class="secno">${nextNo}</span>الخطوات الجاية والتواصل</h2>${nextSteps}
        ${brand.notes?.trim() ? `<h3 class="sub">ملاحظات ${esc(brandName)}</h3><div class="notesblock">${esc(brand.notes.trim())}</div>` : ""}
        <div class="contact">${hasOwnBrand ? "" : "التقرير من أداة فحص الموقع في amrsalm.com/audit.<br>"}عمرو سالم · استوديو · <span dir="ltr">amrsalm.com</span></div>`,
    },
  ];

  const total = bodies.length + 1;
  const shells = bodies
    .map((body, index) => pageShell(body.inner, body.section, domain, index + 2, total))
    .join("");

  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>تدقيق موقع ${esc(domain)}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Kufi+Arabic:wght@700;900&family=Noto+Sans+Display:wght@600;900&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body { font-family: "Noto Sans Arabic", sans-serif; font-size: 9.5pt; line-height: 14pt; color: ${NAVY}; -webkit-print-color-adjust: exact; }
  .page { width: 210mm; height: 297mm; padding: 26mm 22mm 24mm; position: relative; background: #fff; break-after: page; overflow: hidden; }
  .page:last-child { break-after: auto; }
  h2.sect { font-family: "Noto Kufi Arabic", sans-serif; font-weight: 900; font-size: 20pt; line-height: 28pt; margin: 0 0 8mm; border-top: 0.75pt solid ${NAVY}; padding-top: 4mm; }
  .secno { display: block; font-family: "Noto Sans Display", sans-serif; font-weight: 600; font-size: 7pt; color: ${TEAL}; margin-bottom: 2mm; }
  .contword { font-family: "Noto Kufi Arabic", sans-serif; font-weight: 700; font-size: 9.5pt; color: ${TEAL}; }
  h3.sub { font-size: 12.5pt; line-height: 18pt; margin: 9mm 0 3mm; }
  h4 { font-size: 12.5pt; line-height: 18pt; margin: 0 0 2mm; }
  p { margin: 0 0 3mm; max-width: 166mm; }
  .num { font-family: "Noto Sans Display", sans-serif; font-weight: 600; font-variant-numeric: tabular-nums; }
  .teal { color: ${TEAL}; }
  .caption { font-size: 7.5pt; line-height: 11pt; color: ${TEAL}; }
  .label { font-family: "Noto Sans Arabic", sans-serif; font-weight: 700; font-size: 7.5pt; color: ${TEAL}; }
  .value { font-family: "Noto Sans Display", "Noto Sans Arabic", sans-serif; font-weight: 600; font-size: 9.5pt; font-variant-numeric: tabular-nums; text-align: right; }
  .value.small { font-family: "Noto Sans Arabic", sans-serif; font-size: 8pt; font-weight: 400; line-height: 11pt; max-width: 110mm; }
  .value .of { font-size: 7.5pt; color: ${TEAL}; }

  /* page furniture */
  .runhead { display: flex; justify-content: space-between; font-size: 7pt; }
  .runrule { border-top: 0.4pt solid rgba(16,60,95,0.2); margin: 4mm 0 0; }
  .content { position: relative; padding-top: 8mm; height: calc(297mm - 26mm - 24mm - 8mm); }
  .runfoot { position: absolute; bottom: 14mm; inset-inline: 22mm; display: flex; justify-content: space-between; font-size: 7pt; color: ${TEAL}; }
  .pageno { font-family: "Noto Sans Display", sans-serif; font-weight: 600; color: ${NAVY}; font-variant-numeric: tabular-nums; }

  /* cover */
  .cover { background: ${NAVY}; color: #fff; }
  .cover .mark { position: absolute; top: 26mm; right: 22mm; width: 44mm; height: 12mm; background: ${PALE}; color: ${NAVY}; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .markname { font-family: "Noto Kufi Arabic", sans-serif; font-weight: 900; font-size: 8.5pt; line-height: 1; }
  .marksub { display: block; font-family: "Noto Sans Display", sans-serif; font-size: 4.5pt; letter-spacing: 0.14em; line-height: 1; margin-top: 1.2mm; }
  .eyebrow { font-family: "Noto Sans Arabic", sans-serif; font-weight: 600; font-size: 8pt; color: ${MINT}; margin-top: 40mm; }
  .covertitle { font-family: "Noto Sans Display", sans-serif; font-weight: 900; font-size: 40pt; line-height: 1.05; color: #fff; margin: 4mm 0 3mm; white-space: nowrap; }
  .coversub { font-weight: 700; font-size: 12pt; line-height: 18pt; color: ${MINT}; }
  .scoreblock { position: absolute; top: 170mm; right: 22mm; left: 22mm; }
  .bignum { font-family: "Noto Sans Display", sans-serif; font-weight: 900; font-size: 84pt; line-height: 1; color: #fff; font-variant-numeric: tabular-nums; }
  .bignum.navy { color: ${NAVY}; }
  .of100 { font-family: "Noto Sans Display", sans-serif; font-size: 20pt; color: ${MINT}; margin-inline-start: 2mm; }
  .bignum.navy .of100 { color: ${TEAL}; }
  .bandword { font-size: 12.5pt; line-height: 18pt; color: ${MINT}; margin-top: 4mm; }
  .bandbig { font-size: 20pt; line-height: 28pt; color: ${NAVY}; }
  .segbar { display: flex; gap: 2mm; margin: 5mm 0 0; }
  .seg { display: block; width: 12mm; height: 4mm; }
  .cover .seg.on { background: ${MINT}; }
  .cover .seg.off { background: rgba(255,255,255,0.12); }
  .page:not(.cover) .seg.on { background: ${NAVY}; }
  .page:not(.cover) .seg.off { background: rgba(16,60,95,0.12); }
  .prepared { position: absolute; bottom: 44mm; right: 22mm; left: 22mm; }
  .preplabel { font-size: 7pt; color: ${TEAL}; border-top: 0.4pt solid ${MINT}; padding-top: 2mm; margin-bottom: 3mm; width: 60mm; }
  .preprow { display: flex; align-items: center; gap: 4mm; }
  .plate { background: ${PALE}; height: 12mm; display: flex; align-items: center; padding: 0 3mm; }
  .plate img { max-height: 10mm; max-width: 44mm; object-fit: contain; }
  .prepname { font-family: "Noto Kufi Arabic", sans-serif; font-weight: 900; font-size: 12pt; color: #fff; }
  .prepname.big { font-size: 20pt; }
  .coverfoot { position: absolute; bottom: 24mm; right: 22mm; left: 22mm; display: flex; justify-content: space-between; font-size: 7pt; color: ${MINT}; }

  /* findings grid: severity 1 column, body 4, one column left empty */
  .finding { display: grid; grid-template-columns: repeat(6, 22.67mm); column-gap: 6mm; padding: 4mm 0; }
  .finding.critical { border-top: 1pt solid ${NAVY}; }
  .sev { grid-column: 1; }
  .sevmark { display: block; width: 5mm; height: 5mm; margin-bottom: 1.5mm; }
  .sevmark.outline { border: 0.75pt solid ${NAVY}; }
  .sevword { font-family: "Noto Sans Arabic", sans-serif; font-weight: 700; font-size: 7pt; color: ${NAVY}; }
  .fbody { grid-column: 2 / span 4; }
  .fbody p { margin: 0 0 1.5mm; }
  .ctx { font-size: 7.5pt; color: ${TEAL}; }
  .fix { color: ${NAVY}; }
  .fixtag { font-weight: 700; color: ${TEAL}; }

  /* profile rows: label 1 column, value and evidence 4 columns */
  .profile { margin-top: 2mm; }
  .prow { display: grid; grid-template-columns: repeat(6, 22.67mm); column-gap: 6mm; padding: 7mm 0; border-bottom: 0.4pt solid rgba(68,141,130,0.4); }
  .pcell { grid-column: 1; }
  .pbody { grid-column: 2 / span 4; }
  .pval { font-size: 12.5pt; line-height: 18pt; font-weight: 700; color: ${NAVY}; }
  .pval.unknown { color: ${TEAL}; }
  .pev { font-size: 8pt; line-height: 12pt; color: ${NAVY}; margin: 1.5mm 0 0; }
  .gtable { width: 100%; border-collapse: collapse; font-size: 8.5pt; line-height: 12pt; }
  .gtable th { font-family: "Noto Sans Arabic", sans-serif; font-weight: 700; font-size: 7pt; color: ${TEAL}; text-align: right; padding: 2mm 0; border-bottom: 0.75pt solid ${NAVY}; }
  .gtable td { padding: 2.2mm 0; border-bottom: 0.4pt solid rgba(68,141,130,0.4); vertical-align: top; }
  .gtable .n { font-family: "Noto Sans Display", sans-serif; font-weight: 600; font-variant-numeric: tabular-nums; text-align: left; width: 22mm; }
  .gtable .q { padding-inline-end: 6mm; }
  .prow.compact { padding: 3.5mm 0; }
  .prow.compact .pval { font-size: 10pt; line-height: 14pt; }
  .profilehow { margin-top: 10mm; border-top: 0.4pt solid rgba(68,141,130,0.4); padding-top: 4mm; }
  .profilehow p { font-size: 8pt; line-height: 12pt; margin: 2mm 0 0; max-width: 140mm; }

  /* score page */
  .subline { font-size: 8pt; color: ${TEAL}; margin: -4mm 0 0; }
  .scorebody { display: flex; flex-direction: column; justify-content: center; height: calc(100% - 40mm); }
  .scorerow { display: flex; align-items: baseline; gap: 8mm; }
  .kvlist { margin-top: 6mm; max-width: 166mm; }
  .kvlist.wide { max-width: 116mm; }
  .kv { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; border-bottom: 0.4pt solid rgba(68,141,130,0.4); padding: 2.5mm 0; }
  .note { font-size: 8pt; line-height: 12pt; color: ${NAVY}; position: absolute; bottom: 0; right: 0; left: 0; max-width: 166mm; }

  /* screenshots */
  .shotsbed { display: flex; gap: 0; align-items: flex-start; justify-content: space-between; }
  .shotsbed figure { margin: 0; }
  .shotsbed .desktop { flex: 0 0 128mm; max-width: 128mm; }
  .shotsbed .phone { flex: 0 0 auto; }
  .bed { background: ${PALE}; padding: 6mm; }
  .bed img { display: block; width: 100%; height: auto; outline: 0.5pt solid ${NAVY}; outline-offset: 2mm; }
  .shotsbed .phone .bed img { height: 55mm; width: auto; }
  figcaption { margin-top: 3mm; font-size: 7.5pt; color: ${TEAL}; }
  .shotnote { margin-top: 10mm; max-width: 166mm; }

  /* next steps */
  .steps { list-style: none; padding: 0; margin: 0; }
  .steps li { display: grid; grid-template-columns: repeat(6, 22.67mm); column-gap: 6mm; padding: 3mm 0; border-bottom: 0.4pt solid rgba(68,141,130,0.4); }
  .stepnum { grid-column: 1; font-family: "Noto Sans Arabic", sans-serif; font-weight: 700; font-size: 7pt; color: ${TEAL}; }
  .steps li > div { grid-column: 2 / span 4; }
  .steps p { margin: 1mm 0 0; font-size: 8.5pt; line-height: 12pt; }
  .limits { list-style: none; margin: 0; padding: 0; font-size: 8.5pt; line-height: 12pt; }
  .limits li { position: relative; padding-inline-start: 6mm; margin-bottom: 1.5mm; }
  .limits li::before { content: ""; position: absolute; inset-inline-start: 0; top: 2.1mm; width: 2mm; height: 2mm; background: ${TEAL}; }
  .contact { margin-top: 8mm; border-top: 0.75pt solid ${NAVY}; padding-top: 4mm; font-size: 8.5pt; line-height: 12pt; }
  .notesblock { margin-top: 4mm; padding-top: 3mm; border-top: 0.4pt solid rgba(68,141,130,0.4); white-space: pre-wrap; font-size: 9pt; line-height: 14pt; }
</style></head>
<body>
  ${cover}
  ${shells}
</body></html>`;
}

function pageShell(inner: string, section: string, domain: string, pageNo: number, total: number): string {
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `<section class="page">
    <div class="runhead"><span class="teal">تدقيق موقع ${esc(domain)}</span><span class="teal">${esc(section)}</span></div>
    <div class="runrule"></div>
    <div class="content">${inner}</div>
    <div class="runfoot"><span class="pageno" dir="ltr">${pad(pageNo)} / ${pad(total)}</span><span class="teal" dir="ltr">amrsalm.com</span></div>
  </section>`;
}
