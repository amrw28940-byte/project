import type { AuditReport, CategoryScore, Issue } from "@/lib/audit/types";
import VitalsSection from "./VitalsSection";
import VisualSection from "./VisualSection";
import PreviewSection from "./PreviewSection";
import CodeSection from "./CodeSection";
import PdfSection from "./PdfSection";
import ProfileSection from "./ProfileSection";
import GscSection from "./GscSection";

const CATEGORY_META: Record<"seo" | "speed" | "ai", { title: string; short: string; hint: string }> = {
  seo: { title: "السيو", short: "سيو", hint: "هل جوجل يفهم صفحتك ويظهرها للناس اللي بتدور عليها" },
  speed: { title: "السرعة", short: "سرعة", hint: "قد إيه الصفحة بتوصل للزائر بسرعة على الموبايل" },
  ai: { title: "جاهزية الذكاء الاصطناعي", short: "ذكاء اصطناعي", hint: "هل الموديلات والزواحف بيقدروا يقراوا محتواك ويقتبسوه" },
};

function count(value: number, forms: { one: string; two: string; few: string; many: string }): string {
  if (value === 1) return forms.one;
  if (value === 2) return forms.two;
  if (value >= 3 && value <= 10) return `${value} ${forms.few}`;
  return `${value} ${forms.many}`;
}

function tone(score: number | null): { text: string; ring: string; bar: string; label: string; hex: string } {
  if (score === null) return { text: "text-night-200", ring: "border-white/15", bar: "bg-white/20", label: "مش مقاس", hex: "#a9bfdb" };
  if (score >= 85) return { text: "text-brand-300", ring: "border-brand-400/60", bar: "bg-brand-400", label: "كويس", hex: "#34d399" };
  if (score >= 65) return { text: "text-amber-300", ring: "border-amber-300/50", bar: "bg-amber-300", label: "محتاج شغل", hex: "#fcd34d" };
  return { text: "text-rose-300", ring: "border-rose-400/50", bar: "bg-rose-400", label: "ضعيف", hex: "#fb7185" };
}

const STATUS_META = {
  pass: { label: "تمام", chip: "bg-brand-400/15 text-brand-200 border-brand-400/30", dot: "bg-brand-400", mark: "✓" },
  warn: { label: "يتحسّن", chip: "bg-amber-300/10 text-amber-200 border-amber-300/30", dot: "bg-amber-300", mark: "!" },
  fail: { label: "مشكلة", chip: "bg-rose-500/10 text-rose-200 border-rose-400/30", dot: "bg-rose-400", mark: "×" },
  skip: { label: "مقدرناش نفحص", chip: "bg-white/5 text-night-200 border-white/15", dot: "bg-night-300", mark: "–" },
} as const;

export function StatusChip({ status }: { status: Issue["status"] }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.chip}`}>
      <span aria-hidden>{meta.mark}</span>
      {meta.label}
    </span>
  );
}

export function ScoreRing({ score, size = 140 }: { score: number | null; size?: number }) {
  const t = tone(score);
  const value = score ?? 0;
  const inner = size - 20;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(var(--ring-color) ${value * 3.6}deg, rgba(255,255,255,0.10) 0deg)`,
          // @ts-expect-error custom property
          "--ring-color": t.hex,
        }}
      />
      <div
        className="absolute grid place-items-center rounded-full bg-night-950"
        style={{ inset: 10, width: inner, height: inner }}
      >
        <div className="text-center">
          <div className={`text-[2.6rem] font-bold leading-none ${t.text}`}>{score === null ? "—" : score}</div>
          <div className="mt-1 text-[11px] text-night-200">من 100</div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ id, score }: { id: "seo" | "speed" | "ai"; score: CategoryScore }) {
  const meta = CATEGORY_META[id];
  const t = tone(score.score);
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">{meta.title}</div>
          <div className="mt-1 text-xs leading-relaxed text-night-200">{meta.hint}</div>
        </div>
        <div className={`text-2xl font-bold ${t.text}`}>{score.score === null ? "—" : score.score}</div>
      </div>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${t.bar}`} style={{ width: `${score.score ?? 0}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-night-200">
        <span>{score.pass} تمام</span>
        <span>{score.warn} يتحسّن</span>
        <span>{score.fail} مشكلة</span>
        {score.skip ? <span>{score.skip} مش مقاس</span> : null}
      </div>
    </div>
  );
}

function IssueRow({ issue }: { issue: Issue }) {
  return (
    <li className="rounded-2xl border border-white/8 bg-night-950/40 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <StatusChip status={issue.status} />
        <span className="text-sm font-semibold text-white">{issue.title}</span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-night-100">{issue.detail}</p>
      {issue.fix ? (
        <p className="mt-2 text-[13px] leading-relaxed text-night-200">
          <span className="font-semibold text-brand-300">إزاي تصلحه: </span>
          {issue.fix}
        </p>
      ) : null}
      {issue.source ? <p className="mt-2 text-[11px] text-night-300">المصدر: {issue.source}</p> : null}
    </li>
  );
}

function groupIssues(issues: Issue[]) {
  return (["fail", "warn", "pass", "skip"] as const)
    .map((status) => ({ status, items: issues.filter((issue) => issue.status === status) }))
    .filter((group) => group.items.length > 0);
}

export default function ReportView({ report }: { report: AuditReport }) {
  const t = tone(report.scores.overall);
  const fetched = new Date(report.fetchedAt);
  const time = fetched.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const date = fetched.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section className="mt-10 space-y-8" aria-live="polite">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <ScoreRing score={report.scores.overall} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-brand-300">تقرير فحص</div>
            <h2 className="mt-1 truncate text-2xl font-bold text-white" dir="ltr">
              {report.host}
              {report.auditedPrefix ?? ""}
            </h2>
            <p className={`mt-2 text-lg font-semibold leading-relaxed ${t.text}`}>{report.headline}</p>
            <p className="mt-2 text-xs text-night-200">
              اتفحص في {date} الساعة {time} · استغرقت {Math.round(report.durationMs / 100) / 10} ثانية · {count(report.pages.length, { one: "صفحة واحدة", two: "صفحتين", few: "صفحات", many: "صفحة" })}
            </p>
          </div>
        </div>

        {report.scores.overall === null ? null : (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <CategoryCard id="seo" score={report.scores.seo} />
            <CategoryCard id="speed" score={report.scores.speed} />
            <CategoryCard id="ai" score={report.scores.ai} />
          </div>
        )}
      </div>

      <ProfileSection profile={report.profile} />

      <GscSection host={report.host} />

      <VisualSection report={report} />

      {report.scores.overall !== null && report.priorities.length ? (
        <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white">ابدأ من هنا</h3>
          <p className="mt-1 text-sm text-night-200">أهم {report.priorities.length} حاجات، مرتبة بالأثر.</p>
          <ol className="mt-5 space-y-4">
            {report.priorities.map((item, index) => (
              <li key={`${item.title}-${index}`} className="flex gap-4 rounded-2xl border border-white/8 bg-night-950/40 p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-400/15 text-sm font-bold text-brand-300">
                  {index + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-white">{item.title}</span>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-night-200">{CATEGORY_META[item.category].short}</span>
                    <span className="rounded-full border border-brand-400/25 bg-brand-400/10 px-2 py-0.5 text-[11px] text-brand-200">{item.scope}</span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-night-100">{item.detail}</p>
                  {item.fix ? <p className="mt-1 text-[13px] leading-relaxed text-night-200">إزاي تصلحه: {item.fix}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <VitalsSection report={report} />

      <PreviewSection report={report} />

      <div className="space-y-5">
        <h3 className="text-xl font-bold text-white">الصفحات اللي فحصناها</h3>
        {report.pages.map((page) => (
          <details key={page.finalUrl} className="group rounded-[1.6rem] border border-white/10 bg-white/[0.03]" open={page === report.pages[0]}>
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 p-5">
              <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-night-200" dir="ltr">
                {page.label}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white" dir="ltr">
                {page.finalUrl}
              </span>
              <span className="text-[11px] text-night-200">
                {count(page.issues.filter((i) => i.status === "fail").length, { one: "مشكلة واحدة", two: "مشكلتين", few: "مشاكل", many: "مشكلة" })}
                {" · "}
                {count(page.issues.filter((i) => i.status === "warn").length, { one: "ملاحظة واحدة", two: "ملاحظتين", few: "ملاحظات", many: "ملاحظة" })}
              </span>
              <span className="text-[11px] text-night-300">
                {page.ttfbMs ? `${(page.ttfbMs / 1000).toFixed(2)} ث` : ""}
              </span>
            </summary>
            <div className="space-y-5 border-t border-white/8 p-5">
              {page.notes.map((note) => (
                <p key={note} className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-3 text-[12px] text-amber-100">
                  {note}
                </p>
              ))}
              {groupIssues(page.issues).map((group) =>
                group.status === "pass" ? (
                  <details key={group.status} className="rounded-xl border border-white/8 bg-white/[0.02]">
                    <summary className="cursor-pointer list-none p-3 text-xs font-semibold text-night-100">
                      {count(group.items.length, { one: "حاجة واحدة تمام", two: "حاجتين تمام", few: "حاجات تمام", many: "حاجة تمام" })}
                    </summary>
                    <ul className="space-y-3 p-3 pt-0">
                      {group.items.map((issue) => (
                        <IssueRow key={`${page.finalUrl}-${issue.id}`} issue={issue} />
                      ))}
                    </ul>
                  </details>
                ) : (
                <div key={group.status}>
                  <div className="mb-2 flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${STATUS_META[group.status].dot}`} />
                    <span className="text-xs font-semibold text-night-100">{STATUS_META[group.status].label}</span>
                    <span className="text-[11px] text-night-300">({group.items.length})</span>
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((issue) => (
                      <IssueRow key={`${page.finalUrl}-${issue.id}`} issue={issue} />
                    ))}
                  </ul>
                </div>
                )
              )}
            </div>
          </details>
        ))}
      </div>

      <CodeSection report={report} />

      <PdfSection report={report} />

      <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
        <h3 className="text-xl font-bold text-white">فحص الموقع ككل</h3>
        <p className="mt-1 text-sm text-night-200">حاجات بتتفحص مرة واحدة: robots، خريطة الموقع، ملف llms.txt، والضغط.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {report.siteIssues.map((issue) => (
            <IssueRow key={`site-${issue.id}`} issue={issue} />
          ))}
        </ul>
      </div>

      {report.limits.length ? (
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <h3 className="text-lg font-bold text-white">اللي مقدرناش نفحصه</h3>
          <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-night-200">
            {report.limits.map((limit) => (
              <li key={limit} className="flex gap-2">
                <span aria-hidden className="text-night-400">–</span>
                <span>{limit}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
