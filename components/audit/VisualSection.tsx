"use client";

import { useState } from "react";
import type { AuditReport } from "@/lib/audit/types";

type FrameState = "loading" | "ready" | "error";

function Frame({
  url,
  size,
  label,
  aspect,
  maxWidth,
}: {
  url: string;
  size: "phone" | "desktop";
  label: string;
  aspect: string;
  maxWidth: string;
}) {
  const [state, setState] = useState<FrameState>("loading");
  const src = `/api/audit/screenshot?size=${size}&url=${encodeURIComponent(url)}`;

  return (
    <figure className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-2">
        <figcaption className="text-[11px] font-semibold text-night-100">{label}</figcaption>
        <span className="text-[10.5px] text-night-300" dir="ltr">
          {size === "phone" ? "390×844" : "1280×800"}
        </span>
      </div>
      <div
        className={`relative overflow-hidden rounded-xl border border-white/10 bg-night-950 ${maxWidth}`}
        style={{ aspectRatio: aspect }}
      >
        {state === "loading" ? (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/[0.06] to-white/[0.02]" />
        ) : null}
        {state === "error" ? (
          <div className="absolute inset-0 grid place-items-center p-4 text-center text-[11.5px] leading-relaxed text-night-200">
            مقدرناش نرسم الصفحة دي في المتصفح. جرّب تفتحها بنفسك على المقاس ده.
          </div>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- per-request render, must not be cached or proxied by next/image */}
        <img
          src={src}
          alt={`${label} — ${url}`}
          className={`h-full w-full object-cover object-top transition-opacity ${state === "ready" ? "opacity-100" : "opacity-0"}`}
          loading="lazy"
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
        />
      </div>
    </figure>
  );
}

export default function VisualSection({ report }: { report: AuditReport }) {
  const auditedUrl = report.meta.url;
  const rootUrl = (() => {
    try {
      return `${new URL(auditedUrl).origin}/`;
    } catch {
      return auditedUrl;
    }
  })();
  const isDeepPage = (() => {
    try {
      return new URL(auditedUrl).pathname.replace(/\/+$/, "") !== "";
    } catch {
      return false;
    }
  })();

  const [showRoot, setShowRoot] = useState(false);
  const url = showRoot ? rootUrl : auditedUrl;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-white">شكل الموقع على الموبايل والكمبيوتر</h3>
          <p className="mt-1 text-sm text-night-200">
            رسم حقيقي للصفحة دلوقتي في متصفح، مش صورة محفوظة. الصور بتتعمل وقت الفحص وبتفضل في التقرير بس.
          </p>
        </div>
        {isDeepPage ? (
          <div className="flex rounded-full border border-white/10 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setShowRoot(false)}
              className={`rounded-full px-3 py-1 transition ${showRoot ? "text-night-200" : "bg-white/10 text-white"}`}
            >
              الصفحة اللي فحصناها
            </button>
            <button
              type="button"
              onClick={() => setShowRoot(true)}
              className={`rounded-full px-3 py-1 transition ${showRoot ? "bg-white/10 text-white" : "text-night-200"}`}
            >
              الصفحة الرئيسية
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start">
        <Frame url={url} size="phone" label="موبايل" aspect="390 / 844" maxWidth="w-full sm:w-[240px]" />
        <div className="min-w-0 flex-1">
          <Frame url={url} size="desktop" label="كمبيوتر" aspect="1280 / 800" maxWidth="w-full" />
        </div>
      </div>

      <p className="mt-3 truncate text-[11px] text-night-300" dir="ltr">
        {url}
      </p>
    </div>
  );
}
