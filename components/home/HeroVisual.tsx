"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  /** صور المشاريع المستخدمة كـ textures في المشهد ثلاثي الأبعاد */
  textures: string[];
  /** 3 مشاريع للتكوين الثابت (موبايل / reduced motion / قبل تحميل المشهد) */
  stills: { src: string; alt: string }[];
};

function canRun3D() {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(min-width: 1024px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

export default function HeroVisual({ textures, stills }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!canRun3D()) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;

    // نستنى لحد ما المتصفح يفضى بعد التحميل علشان المشهد ما ينافسش الـ LCP
    const idle =
      window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200) as unknown as number);
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(
      () => {
        import("./hero-scene").then(({ createHeroScene }) => {
          if (cancelled || !canvasRef.current) return;
          dispose = createHeroScene({
            canvas: canvasRef.current,
            textures,
            onReady: () => !cancelled && setReady(true),
          });
        });
      },
      { timeout: 2500 }
    );

    return () => {
      cancelled = true;
      cancelIdle(handle);
      dispose?.();
    };
  }, [textures]);

  return (
    <div className="relative h-full w-full">
      {/* التكوين الثابت — HTML عادي بيتعرض فوراً */}
      <div
        aria-hidden={ready}
        className={`absolute inset-0 grid place-items-center transition-opacity duration-1000 [perspective:1400px] ${
          ready ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div aria-hidden className="absolute size-[70%] bg-[radial-gradient(closest-side,rgb(52_211_153/0.2),transparent)]" />
        <div aria-hidden className="absolute aspect-square w-[78%] rounded-full border border-brand-400/20" />
        <div aria-hidden className="absolute aspect-square w-[58%] rounded-full border border-white/[0.06]" />
        <div className="relative grid place-items-center [transform-style:preserve-3d]">
          {stills.map((s, i) => {
            const pos = [
              "translate-x-[62%] rotate-y-[-28deg] scale-[0.86] opacity-80",
              "z-10 shadow-[0_30px_80px_-20px_rgb(52_211_153/0.45)]",
              "-translate-x-[62%] rotate-y-[28deg] scale-[0.86] opacity-80",
            ][i];
            return (
              <div
                key={s.src}
                className={`col-start-1 row-start-1 w-[150px] overflow-hidden rounded-2xl border border-brand-400/40 bg-night-900 sm:w-[190px] lg:w-[220px] ${pos}`}
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={640}
                  height={857}
                  sizes="(min-width: 1024px) 220px, 190px"
                  loading={i === 1 ? "eager" : "lazy"}
                  className="h-auto w-full"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* المشهد ثلاثي الأبعاد — ديسكتوب فقط */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`absolute inset-0 hidden size-full transition-opacity duration-1000 lg:block ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
