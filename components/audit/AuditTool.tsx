"use client";

import { useCallback, useEffect, useState } from "react";
import type { AuditReport } from "@/lib/audit/types";
import ReportView from "./ReportView";

const PILLARS = [
  {
    title: "السيو",
    body: "العنوان والوصف، العناوين، الروابط، خريطة الموقع، وأي حاجة بتمنع جوجل يفهم صفحتك.",
  },
  {
    title: "السرعة",
    body: "وقت رد السيرفر، حجم الصفحة، السكربتات اللي بتوقف العرض، وصور مش محسّنة.",
  },
  {
    title: "جاهزية الذكاء الاصطناعي",
    body: "هل المحتوى موجود في HTML، البيانات المنظمة، التواريخ والكاتب، ملف llms.txt، والزواحف المسموح لها.",
  },
];

const STEPS = [
  "بنجيب الصفحة الرئيسية",
  "بنقرا العناوين والأكواد والصور",
  "بنفحص robots وخريطة الموقع وملف llms.txt",
  "بنفحص أهم الصفحات وبنرتّب التقرير",
];

export default function AuditTool({
  initialReport = null,
  contactHref = "/contact",
  locale = "ar",
}: {
  initialReport?: AuditReport | null;
  contactHref?: string;
  locale?: string;
}) {
  const [url, setUrl] = useState("");
  const [report, setReport] = useState<AuditReport | null>(initialReport);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const runAudit = useCallback(async (target: string) => {
    const clean = target.trim();
    if (!clean) {
      setError("اكتب رابط الموقع الأول، زي example.com");
      return;
    }
    setUrl(clean);
    setLoading(true);
    setError(null);
    setReport(null);
    setStep(0);
    const timer = setInterval(() => setStep((current) => (current + 1) % STEPS.length), 1600);
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: clean, locale }),
      });
      const data: unknown = await response.json();
      const failure = data as { error?: string };
      if (!response.ok || typeof failure?.error === "string") {
        setError(failure?.error || "حصلت مشكلة في الفحص. جرّب تاني بعد شوية.");
      } else {
        setReport(data as AuditReport);
      }
    } catch {
      setError("معرفناش نكمّل الفحص. اتأكد إن الرابط صح وإن النت شغال، وجرّب تاني.");
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  }, [locale]);

  // Lets a link like /ar/audit?url=example.com open straight on the report.
  useEffect(() => {
    if (initialReport) return;
    const preset = new URLSearchParams(window.location.search).get("url");
    if (!preset) return;
    const id = setTimeout(() => void runAudit(preset), 0);
    return () => clearTimeout(id);
  }, [initialReport, runAudit]);

  function run(event: React.FormEvent) {
    event.preventDefault();
    void runAudit(url);
  }

  return (
    <div className="bg-night-950">
      <section className="relative overflow-hidden border-b border-white/8">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
        <div className="relative mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold text-brand-200">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            أداة مجانية · من غير تسجيل
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.25] text-white text-balance sm:text-4xl lg:text-[2.9rem]">
            اعرف موقعك فيه إيه، قبل ما حد تاني يقوله لك
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-night-100 sm:text-lg">
            اكتب رابط موقعك، وهنفحص الصفحة الرئيسية وأهم خمس صفحات، ونرجّع لك تقرير بالعربي: السيو، السرعة، وجاهزيتك
            لمحركات البحث وللذكاء الاصطناعي. بالتفصيل اللي يفيدك، ومن غير كلام تقني فاضي.
          </p>

          <form onSubmit={run} className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="audit-url">
              رابط الموقع
            </label>
            <input
              id="audit-url"
              name="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="example.com"
              dir="ltr"
              autoComplete="url"
              inputMode="url"
              className="h-14 flex-1 rounded-2xl border border-white/15 bg-white/5 px-4 text-left text-base text-white placeholder:text-night-300 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
            />
            <button
              type="submit"
              disabled={loading}
              className="h-14 shrink-0 rounded-2xl bg-brand-400 px-7 text-base font-bold text-night-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "بنفحص…" : "افحص الموقع"}
            </button>
          </form>
          <p className="mt-3 text-xs text-night-300">
            الفحص بيقرا الصفحات زي ما الزاحف بيقراها، ومن غير ما نحفظ بياناتك.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  <span className="text-sm font-semibold text-white">{pillar.title}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-night-200">{pillar.body}</p>
              </li>
            ))}
          </ul>

          {loading ? (
            <div className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-400" />
                <span className="text-sm font-semibold text-white">{STEPS[step]}</span>
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-brand-400 transition-all duration-1000"
                  style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-night-300">الفحص بياخد من 5 لـ 20 ثانية حسب سرعة الموقع.</p>
            </div>
          ) : null}

          {error ? (
            <div className="mt-6 max-w-2xl rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm leading-relaxed text-rose-100">
              {error}
            </div>
          ) : null}
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 pb-20 sm:px-6">
        {report ? <ReportView report={report} /> : null}

        {report ? (
          <div className="mt-8 rounded-[2rem] border border-brand-400/25 bg-brand-400/[0.06] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white">عايز نصلّح الحاجات دي مع بعض؟</h3>
            <p className="mt-2 text-sm leading-relaxed text-night-100">
              التقرير بيقولك المشكلة فين. لو عايز حد ينفّذ، أنا بشتغل على السيو وسرعة المواقع وجاهزيتها للذكاء الاصطناعي.
            </p>
            <a
              href={contactHref}
              className="mt-4 inline-flex h-12 items-center rounded-xl bg-brand-400 px-6 text-sm font-bold text-night-950 transition hover:bg-brand-300"
            >
              كلّمني
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
