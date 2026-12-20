"use client";

import { useState } from "react";
import type { AuditReport } from "@/lib/audit/types";

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-night-100 transition hover:border-brand-400/40 hover:text-white"
    >
      {copied ? "اتنسخ" : "انسخ"}
    </button>
  );
}

export default function CodeSection({ report }: { report: AuditReport }) {
  const snippets = report.snippets;
  if (!snippets.length) return null;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-white">كود جاهز تنسخه</h3>
      <p className="mt-1 text-sm text-night-200">
        مبني من بيانات صفحاتك اللي فحصناها. راجع الأسماء والتواريخ قبل ما تنشره، وبعدين حطه في الصفحة أو الموقع.
      </p>

      <div className="mt-5 space-y-4">
        {snippets.map((snippet) => (
          <details key={snippet.id} className="rounded-2xl border border-white/10 bg-night-950/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4">
              <span className="text-sm font-semibold text-white">{snippet.label}</span>
              <span className="flex items-center gap-2">
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10.5px] text-night-300" dir="ltr">
                  {snippet.language}
                </span>
                <span className="text-[11px] text-night-300">افتح</span>
              </span>
            </summary>
            <div className="border-t border-white/8 p-4">
              <div className="mb-2 flex justify-end">
                <CopyButton code={snippet.code} />
              </div>
              <pre
                dir="ltr"
                className="max-h-72 overflow-auto rounded-xl bg-night-950 p-3 text-left text-[11.5px] leading-relaxed text-night-100"
              >
                <code>{snippet.code}</code>
              </pre>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
