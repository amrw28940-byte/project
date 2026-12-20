import type { AuditReport, Vitals } from "@/lib/audit/types";

type Verdict = { label: string; tone: "good" | "mid" | "bad" | "none" };

const VERDICT_STYLE: Record<Verdict["tone"], string> = {
  good: "border-brand-400/30 bg-brand-400/10 text-brand-200",
  mid: "border-amber-300/30 bg-amber-300/10 text-amber-200",
  bad: "border-rose-400/30 bg-rose-500/10 text-rose-200",
  none: "border-white/15 bg-white/5 text-night-200",
};

function verdict(kind: "lcp" | "inp" | "cls" | "tbt", value: number | null): Verdict {
  if (value === null) return { label: "مفيش قياس", tone: "none" };
  const table = {
    lcp: [2500, 4000],
    inp: [200, 500],
    cls: [0.1, 0.25],
    tbt: [200, 600],
  }[kind];
  if (value <= table[0]) return { label: "كويس", tone: "good" };
  if (value <= table[1]) return { label: "محتاج تحسين", tone: "mid" };
  return { label: "ضعيف", tone: "bad" };
}

function formatMs(value: number | null): string {
  if (value === null) return "—";
  return value >= 1000 ? `${(value / 1000).toFixed(2)} ث` : `${Math.round(value)} م.ث`;
}

function Metric({ label, hint, value, verdictLabel, tone }: { label: string; hint: string; value: string; verdictLabel: string; tone: Verdict["tone"] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-night-950/50 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-night-200">{label}</span>
        <span className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${VERDICT_STYLE[tone]}`}>{verdictLabel}</span>
      </div>
      <div className="mt-2 text-2xl font-bold text-white">{value}</div>
      <div className="mt-1 text-[11px] leading-relaxed text-night-300">{hint}</div>
    </div>
  );
}

function EmptyState({ reason }: { reason: string | null }) {
  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
      <p className="text-[13px] leading-relaxed text-night-100">{reason ?? "مفيش بيانات كفاية."}</p>
      <p className="mt-2 text-[12px] leading-relaxed text-night-200">
        اللي بيتقاس هنا: LCP (سرعة ظهور أكبر عنصر)، INP (سرعة استجابة الصفحة للضغط)، CLS (اهتزاز التصميم). الأرقام دي
        بتيجي من Google مش من عندنا، وبنعرضها زي ما هي أو بنقول إنها مش موجودة.
      </p>
    </div>
  );
}

export default function VitalsSection({ report }: { report: AuditReport }) {
  const vitals: Vitals = report.vitals;
  const field = vitals.field;
  const lab = vitals.lab;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold text-white">سرعة الموقع عند الزوار الحقيقيين</h3>
          <p className="mt-1 text-sm text-night-200">Core Web Vitals من بيانات Google، مش من سيرفر الفحص.</p>
        </div>
        {field?.period.start && field.period.end ? (
          <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-night-200" dir="ltr">
            {field.period.start} → {field.period.end}
          </span>
        ) : null}
      </div>

      {field ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Metric
            label="LCP · أكبر عنصر"
            hint="الحد الكويس 2.5 ثانية أو أقل"
            value={formatMs(field.lcpMs)}
            verdictLabel={verdict("lcp", field.lcpMs).label}
            tone={verdict("lcp", field.lcpMs).tone}
          />
          <Metric
            label="INP · استجابة الصفحة"
            hint="الحد الكويس 200 مللي ثانية أو أقل"
            value={formatMs(field.inpMs)}
            verdictLabel={verdict("inp", field.inpMs).label}
            tone={verdict("inp", field.inpMs).tone}
          />
          <Metric
            label="CLS · اهتزاز التصميم"
            hint="الحد الكويس 0.1 أو أقل"
            value={field.cls === null ? "—" : field.cls.toFixed(3)}
            verdictLabel={verdict("cls", field.cls).label}
            tone={verdict("cls", field.cls).tone}
          />
        </div>
      ) : (
        <EmptyState reason={vitals.reason} />
      )}

      {lab ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-night-950/40 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[12px] text-night-200">تشغيل معمل PageSpeed للموبايل</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-night-100">
              نتيجة {lab.performance} من 100
            </span>
            <span className="text-[11px] text-night-300" dir="ltr">
              LCP {formatMs(lab.lcpMs)} · TBT {formatMs(lab.tbtMs)} · CLS {lab.cls.toFixed(3)}
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-night-300">
            ده تشغيل واحد من سيرفر Google، مش متوسط زوار، فخده كمؤشر على مشاكل تقنية مش كحكم نهائي.
          </p>
        </div>
      ) : null}

      {vitals.status === "ok" && !lab ? (
        <p className="mt-3 text-[11px] text-night-300">تشغيل المعمل مش متاح في الفحص ده، والأرقام اللي فوق من زوار حقيقيين.</p>
      ) : null}
    </div>
  );
}
