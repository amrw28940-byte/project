"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & { src: string };

/**
 * فيديو خفيف: ما بيتحمّلش غير لما يقرب من الشاشة، وما بيشتغلش تلقائياً
 * لو الزائر مفعّل "تقليل الحركة" أو "توفير البيانات".
 */
export default function LazyVideo({ src, autoPlay, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || saveData) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!el.src) el.src = src;
            if (autoPlay) el.play().catch(() => {});
          } else if (el.src) {
            el.pause();
          }
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, autoPlay]);

  return <video ref={ref} muted loop playsInline preload="none" {...rest} />;
}
