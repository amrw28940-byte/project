"use client";

import type { AuditReport } from "@/lib/audit/types";

/** Rough character fallback for the server render; the browser measures real pixels after mount. */
function fallbackTruncate(text: string | null, maxPx: number): string {
  if (!text) return "";
  const limit = Math.round(maxPx / 8);
  return text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
}

function measureTruncate(text: string, maxPx: number, font: string): string {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return fallbackTruncate(text, maxPx);
  context.font = font;
  if (context.measureText(text).width <= maxPx) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const slice = `${text.slice(0, mid).trimEnd()}…`;
    if (context.measureText(slice).width <= maxPx) low = mid;
    else high = mid - 1;
  }
  return `${text.slice(0, low).trimEnd()}…`;
}

/**
 * Google cuts by pixel width, not character count. The server renders a character-based
 * guess; once mounted, the node is rewritten with the real pixel measurement. The ref
 * callback writes the text directly so the measurement never triggers a React re-render.
 */
function FittedText({
  text,
  maxPx,
  font,
  className,
  placeholder,
}: {
  text: string | null;
  maxPx: number;
  font: string;
  className?: string;
  placeholder?: string;
}) {
  const fit = (node: HTMLDivElement | null) => {
    if (!node || !text) return;
    node.textContent = measureTruncate(text, maxPx, font);
  };
  return (
    <div ref={fit} className={className}>
      {text ? fallbackTruncate(text, maxPx) : (placeholder ?? "")}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white p-4">
      <div className="mb-2 text-[11px] font-semibold text-night-500">{title}</div>
      {children}
    </div>
  );
}

export default function PreviewSection({ report }: { report: AuditReport }) {
  const meta = report.meta;
  const siteName = (() => {
    try {
      return new URL(meta.url).hostname.replace(/^www\./, "");
    } catch {
      return report.host;
    }
  })();
  const path = (() => {
    try {
      return new URL(meta.canonical ?? meta.url).pathname.replace(/\/$/, "") || "/";
    } catch {
      return "/";
    }
  })();

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-white">شكل الصفحة قبل ما حد يدخلها</h3>
      <p className="mt-1 text-sm text-night-200">
        جوجل بيقطع العنوان والوصف بعرض البكسل مش بعدد الحروف، واللي تحت ده الطول الحقيقي اللي هيظهر.
      </p>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <Card title="نتيجة البحث على جوجل (كمبيوتر)">
          <div dir="rtl" className="space-y-0.5">
            <div className="flex items-center gap-2 text-[12px] text-night-700">
              <span className="grid size-5 place-items-center rounded-full bg-night-100 text-[9px] font-bold text-night-600">
                {siteName.slice(0, 1)}
              </span>
              <span className="truncate">{siteName}</span>
              <span className="truncate text-night-500" dir="ltr">
                {path}
              </span>
            </div>
            <FittedText
              text={meta.title}
              maxPx={600}
              font="400 20px Arial, sans-serif"
              className="text-[19px] leading-snug text-[#1a0dab]"
              placeholder="مفيش عنوان للصفحة"
            />
            <FittedText
              text={meta.description}
              maxPx={920}
              font="400 14px Arial, sans-serif"
              className="text-[13px] leading-relaxed text-[#4d5156]"
              placeholder="مفيش وصف، فجوجل هيختار جملة من الصفحة."
            />
          </div>
        </Card>

        <Card title="الرابط على واتساب وفيسبوك">
          {meta.ogImage ? (
            <div className="overflow-hidden rounded-xl border border-night-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/audit/image?url=${encodeURIComponent(meta.ogImage)}`}
                alt=""
                className="h-40 w-full object-cover"
              />
              <div className="space-y-0.5 p-3">
                <div className="text-[11px] uppercase tracking-wide text-night-500">{siteName}</div>
                <FittedText
                  text={meta.ogTitle ?? meta.title}
                  maxPx={560}
                  font="600 16px Arial, sans-serif"
                  className="text-[14px] font-semibold leading-snug text-night-900"
                />
                <FittedText
                  text={meta.ogDescription ?? meta.description}
                  maxPx={520}
                  font="400 14px Arial, sans-serif"
                  className="text-[12.5px] leading-snug text-night-600"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-night-200 p-4 text-[12.5px] leading-relaxed text-night-600">
              مفيش og:image، فالرابط هيظهر كنص بس من غير صورة. دي أول حاجة تخلي حد يدوس على الرابط.
            </div>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-night-950/50 p-4">
          <div className="text-[11px] text-night-200">لغة الصفحة</div>
          <div className="mt-1 text-sm font-semibold text-white" dir="ltr">
            {meta.lang ?? "مش معلنة"}
            {meta.dir ? ` · ${meta.dir}` : ""}
          </div>
          <div className="mt-1 text-[11px] text-night-300">
            {meta.lang ? "المتصفح والزاحف عارفين اللغة" : "من غير lang، الزاحف بيخمّن اللغة"}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-night-950/50 p-4">
          <div className="text-[11px] text-night-200">طول العنوان والوصف</div>
          <div className="mt-1 text-sm font-semibold text-white">
            {meta.title ? `${meta.title.length} حرف` : "مفيش عنوان"}
            <span className="text-night-300"> · </span>
            {meta.description ? `${meta.description.length} حرف` : "مفيش وصف"}
          </div>
          <div className="mt-1 text-[11px] text-night-300">الطول ده بالحروف؛ القطع الفعلي بالبكسل زي اللي فوق.</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-night-950/50 p-4">
          <div className="text-[11px] text-night-200">روابط الصفحة</div>
          <div className="mt-1 text-sm font-semibold text-white" dir="ltr">
            {meta.urlHasNonAscii ? "فيها حروف غير إنجليزية" : "إنجليزية بالكامل"}
          </div>
          <div className="mt-1 text-[11px] text-night-300">
            {meta.urlHasNonAscii ? "الرابط العربي بيتحوّل لرموز % ونسب المشاركة بتقل" : "أسهل في المشاركة والقراءة"}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-night-300">
        <span>خطوط على الصفحة: {meta.fontFiles}</span>
        <span>·</span>
        <span>صور من غير alt: {meta.imagesWithoutAlt}</span>
        <span>·</span>
        <span>صور مش WebP/AVIF: {meta.imagesNotModern}</span>
        {meta.twitterCard ? (
          <>
            <span>·</span>
            <span dir="ltr">twitter:{meta.twitterCard}</span>
          </>
        ) : null}
      </div>
    </div>
  );
}
