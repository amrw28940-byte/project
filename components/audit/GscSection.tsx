"use client";

import { useEffect, useState } from "react";
import type { GscData } from "@/lib/audit/gsc";

type State =
  | { kind: "loading" }
  | { kind: "off"; configured: boolean; reason?: string }
  | { kind: "on"; data: GscData; error?: string | null };

const arNum = (value: number): string => value.toLocaleString("en-US");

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

const dayAr = (iso: string): string => {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.getUTCDate()} ${MONTHS_AR[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

/**
 * Search Console, read only, from the visitor's own account. The connection lives in their
 * browser cookie, and every number here is Google's own row, never an estimate.
 */
export default function GscSection({ host }: { host: string }) {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    let alive = true;
    fetch(`/api/audit/gsc/data?host=${encodeURIComponent(host)}`, { cache: "no-store" })
      .then((response) => response.json())
      .then((body) => {
        if (!alive) return;
        if (body?.connected && body.data) {
          setState({ kind: "on", data: body.data as GscData, error: body.error ?? null });
        } else {
          setState({ kind: "off", configured: Boolean(body?.configured), reason: body?.reason });
        }
      })
      .catch(() => {
        if (alive) setState({ kind: "off", configured: true, reason: "مقدرناش نسأل السيرفر عن الربط دلوقتي." });
      });
    return () => {
      alive = false;
    };
  }, [host]);

  const disconnect = async () => {
    await fetch("/api/audit/gsc/data", { method: "DELETE" }).catch(() => undefined);
    setState({ kind: "off", configured: true });
  };

  const connectHref = "/api/audit/gsc/start";

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-white">الترتيب في جوجل</h3>
          <p className="mt-1 text-sm text-night-200">
            من حسابك إنت في Search Console: الصفحات دي بتظهر على أي كلمات، وفي أي ترتيب، وبتاخد كام ظهور وكام ضغطة. أرقام جوجل نفسها، مش تقديرات.
          </p>
        </div>
        {state.kind === "on" ? (
          <button onClick={disconnect} className="rounded-full border border-white/15 px-4 py-2 text-xs text-night-100 hover:border-white/30">
            افصل الحساب
          </button>
        ) : null}
      </div>

      {state.kind === "loading" ? <p className="mt-6 text-sm text-night-300">بنسأل جوجل…</p> : null}

      {state.kind === "off" ? (
        <div className="mt-6 rounded-2xl border border-white/8 bg-night-950/40 p-5">
          <p className="text-sm leading-relaxed text-night-100">
            لسه مش مربوط. لما تربط حسابك، القسم ده هيوريك:
          </p>
          <ul className="mt-3 space-y-1.5 text-[13px] text-night-200">
            <li>– أعلى الكلمات اللي موقعك بيظهر عليها، وترتيبك في كل واحدة.</li>
            <li>– أهم الصفحات عندك وترتيبها ومتوسط ظهورها.</li>
            <li>– كلمات ترتيبك فيها بين 11 و20: بتظهر للناس بس لسه مش بتاخد نقرات.</li>
          </ul>
          {state.configured ? (
            <a
              href={connectHref}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 text-sm font-bold text-night-950 hover:bg-brand-300"
            >
              اربط Search Console
            </a>
          ) : (
            <p className="mt-4 text-[13px] text-amber-200">الربط مش متاح دلوقتي. جرّب تاني بعد شوية.</p>
          )}
          {state.configured ? (
            <p className="mt-3 text-[12px] leading-relaxed text-night-300">
              الربط للقراءة فقط، ومابنخزّنش حاجة على السيرفر: الصلاحية بتفضل في المتصفح بتاعك، وتقدر تفصلها في أي وقت من هنا.
            </p>
          ) : null}
        </div>
      ) : null}

      {state.kind === "on" ? (
        <div className="mt-6 space-y-6">
          {state.data.status === "no_data" ? (
            <p className="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-4 text-[13px] leading-relaxed text-amber-100">
              {state.data.note ?? "مفيش عند جوجل بيانات للموقع في الفترة دي."}
            </p>
          ) : null}

          {state.data.totals ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <Metric label="النقرات" value={arNum(state.data.totals.clicks)} hint={trend(state.data)} />
              <Metric label="الظهور" value={arNum(state.data.totals.impressions)} hint={null} />
              <Metric label="متوسط الترتيب" value={String(Math.round(state.data.totals.position * 10) / 10)} hint={null} />
            </div>
          ) : null}

          {state.data.queries.length ? (
            <div>
              <h4 className="text-sm font-bold text-white">أعلى الكلمات</h4>
              <div className="mt-2 overflow-hidden rounded-2xl border border-white/8">
                <table className="w-full text-right text-[13px]">
                  <thead className="bg-white/[0.04] text-[11px] text-night-300">
                    <tr>
                      <th className="p-2.5 font-normal">الكلمة</th>
                      <th className="p-2.5 font-normal">الترتيب</th>
                      <th className="p-2.5 font-normal">ظهور</th>
                      <th className="p-2.5 font-normal">نقرات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.data.queries.slice(0, 6).map((row) => (
                      <tr key={row.query} className="border-t border-white/8">
                        <td className="p-2.5 text-night-50">{row.query}</td>
                        <td className="p-2.5 text-night-100">{row.position}</td>
                        <td className="p-2.5 text-night-100">{arNum(row.impressions)}</td>
                        <td className="p-2.5 text-night-100">{arNum(row.clicks)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {state.data.striking.length ? (
            <div>
              <h4 className="text-sm font-bold text-white">قريب من الصفحة الأولى</h4>
              <p className="mt-1 text-[12px] text-night-300">كلمات ترتيبك فيها بين 11 و20: بتظهر للناس بس لسه مش بتاخد نقرات.</p>
              <ul className="mt-2 space-y-1.5 text-[13px] text-night-100">
                {state.data.striking.map((row) => (
                  <li key={`${row.query}-${row.page}`} className="flex flex-wrap items-center gap-2">
                    <span>{row.query}</span>
                    <span className="text-[11px] text-night-300">ترتيب {row.position}</span>
                    <span className="text-[11px] text-night-300">· {arNum(row.impressions)} ظهور</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {state.data.pages.length ? (
            <div>
              <h4 className="text-sm font-bold text-white">أهم الصفحات</h4>
              <ul className="mt-2 space-y-1.5 text-[13px]">
                {state.data.pages.slice(0, 5).map((row) => (
                  <li key={row.page} className="flex flex-wrap items-center gap-2">
                    <span className="break-all text-night-50" dir="ltr">
                      {shortPath(row.page)}
                    </span>
                    <span className="text-[11px] text-night-300">ترتيب {row.position}</span>
                    <span className="text-[11px] text-night-300">· {arNum(row.impressions)} ظهور</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="text-[11px] text-night-300">
            المصدر: Search Console، خاصية {state.data.property ?? "—"}
            {state.data.period ? ` · من ${dayAr(state.data.period.start)} إلى ${dayAr(state.data.period.end)}` : ""}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function trend(data: GscData): string | null {
  if (!data.totals || !data.previous) return null;
  const before = data.previous.clicks;
  const now = data.totals.clicks;
  if (!before && !now) return null;
  if (!before) return "مفيش فترة قبلها للمقارنة";
  const delta = Math.round(((now - before) / before) * 100);
  return delta === 0 ? "زي الفترة اللي قبلها" : `${delta > 0 ? "+" : ""}${delta}% عن الفترة اللي قبلها`;
}

function shortPath(url: string): string {
  try {
    const parsed = new URL(url);
    return decodeURIComponent(parsed.pathname) || "/";
  } catch {
    return url;
  }
}

function Metric({ label, value, hint }: { label: string; value: string; hint: string | null }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-night-950/40 p-4">
      <div className="text-[11px] text-night-300">{label}</div>
      <div className="mt-1 text-2xl font-bold text-white">{value}</div>
      {hint ? <div className="mt-1 text-[11px] text-night-300">{hint}</div> : null}
    </div>
  );
}
