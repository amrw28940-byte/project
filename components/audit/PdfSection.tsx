"use client";

import { useState } from "react";
import type { AuditReport } from "@/lib/audit/types";

export default function PdfSection({ report }: { report: AuditReport }) {
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function pickLogo(file: File | null) {
    setError(null);
    if (!file) {
      setLogo(null);
      setLogoName(null);
      return;
    }
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setError("اللوجو يكون PNG أو JPG أو WebP.");
      return;
    }
    if (file.size > 1_000_000) {
      setError("حجم اللوجو أكبر من 1 ميجا. صغّره وجرّب تاني.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogo(typeof reader.result === "string" ? reader.result : null);
      setLogoName(file.name);
    };
    reader.onerror = () => setError("مقدرناش نقرا الملف من جهازك.");
    reader.readAsDataURL(file);
  }

  async function download() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/audit/pdf", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ report, brand: { name, notes, logo } }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? "مقدرناش نجهّز الملف. جرّب تاني.");
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `audit-${report.host}-${new Date().toISOString().slice(0, 10)}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      setError("حصلت مشكلة في التنزيل. جرّب تاني.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-white">نزّل التقرير PDF</h3>
      <p className="mt-1 text-sm text-night-200">
        تقرير كامل بكل الأقسام والصور والكود، وبتوقيعك انت: اسم شركتك ولوجوها وملاحظاتك. لو مفيش حاجة من دي، الملف بينزل
        بتوقيع الأداة.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pdf-name" className="mb-1 block text-[11px] font-semibold text-night-100">
            اسم الشركة أو اسمك
          </label>
          <input
            id="pdf-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="مثال: استوديو النور للتصميم"
            maxLength={120}
            className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-night-300 focus:border-brand-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pdf-logo" className="mb-1 block text-[11px] font-semibold text-night-100">
            اللوجو (PNG أو JPG، أقل من 1 ميجا)
          </label>
          <div className="flex items-center gap-3">
            <input
              id="pdf-logo"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => void pickLogo(event.target.files?.[0] ?? null)}
              className="block w-full text-[12px] text-night-200 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-[12px] file:text-white"
            />
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- local data URL preview, never uploaded anywhere
              <img src={logo} alt={logoName ?? "اللوجو"} className="h-10 w-auto rounded border border-white/15 bg-white p-1" />
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="pdf-notes" className="mb-1 block text-[11px] font-semibold text-night-100">
          ملاحظاتك للعميل (اختياري)
        </label>
        <textarea
          id="pdf-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={3}
          maxLength={4000}
          placeholder="مثال: الأولويات اللي اقترحناها للشهر الجاي، والخطوة الجاية."
          className="w-full rounded-xl border border-white/15 bg-white/5 p-3 text-sm text-white placeholder:text-night-300 focus:border-brand-400 focus:outline-none"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void download()}
          disabled={busy}
          className="h-11 rounded-xl bg-brand-400 px-5 text-sm font-bold text-night-950 transition hover:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "بنجهّز الملف…" : "نزّل PDF"}
        </button>
        <span className="text-[11px] leading-relaxed text-night-300">
          اللوجو بيفضل في المتصفح، وبيتبعت مرة واحدة وقت التنزيل، ومش بنحفظه ولا بنسجله.
        </span>
      </div>

      {error ? (
        <p className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-[12.5px] text-rose-100">{error}</p>
      ) : null}
    </div>
  );
}
