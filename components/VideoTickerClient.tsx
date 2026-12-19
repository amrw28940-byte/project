"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { YouTubeVideo } from "@/lib/youtube";

type Props = {
  videos: YouTubeVideo[];
  labels: { title: string; close: string; all: string };
  playlistUrl: string;
};

export default function VideoTickerClient({ videos, labels, playlistUrl }: Props) {
  const [active, setActive] = useState<YouTubeVideo | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  const moving = videos.length >= 4;
  const base = moving ? Array.from({ length: Math.ceil(8 / videos.length) }, () => videos).flat() : videos;

  const card = (v: YouTubeVideo, i: number, hidden: boolean) => (
    <li key={`${v.id}-${i}-${hidden ? "b" : "a"}`} aria-hidden={hidden || undefined} className="w-60 shrink-0">
      <button
        type="button"
        tabIndex={hidden ? -1 : undefined}
        onClick={() => setActive(v)}
        className="group block w-full text-start"
      >
        <span className="relative block aspect-video overflow-hidden rounded-xl border border-white/[0.08] bg-night-900">
          <Image
            src={v.thumbnail}
            alt={v.title}
            width={480}
            height={360}
            unoptimized
            className="size-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 grid place-items-center bg-night-950/30 transition group-hover:bg-night-950/10">
            <span className="grid size-11 place-items-center rounded-full bg-red-600 text-white shadow-lg transition group-hover:scale-110">
              <Play aria-hidden className="size-5 translate-x-px fill-current" />
            </span>
          </span>
        </span>
        <span dir="auto" className="mt-2 line-clamp-2 block text-sm leading-6 text-white/75 group-hover:text-white">
          {v.title}
        </span>
      </button>
    </li>
  );

  return (
    <section aria-labelledby="video-ticker-title" className="border-y border-white/[0.06] bg-night-950 py-10 text-white">
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <h2 id="video-ticker-title" className="flex items-center gap-2 text-lg font-semibold">
          <span aria-hidden className="size-2 animate-pulse rounded-full bg-red-500" />
          {labels.title}
        </h2>
        <a href={playlistUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-sm text-brand-300 hover:text-brand-200">
          {labels.all} ↗
        </a>
      </div>
      {moving ? (
        <div className="mask-fade-x overflow-hidden" dir="ltr">
          <ul
            className="marquee-track flex w-max animate-marquee gap-5 pe-5"
            style={{ animationDuration: `${base.length * 6}s` }}
          >
            {base.map((v, i) => card(v, i, false))}
            {base.map((v, i) => card(v, i, true))}
          </ul>
        </div>
      ) : (
        <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-5 px-5 sm:px-8">{videos.map((v, i) => card(v, i, false))}</ul>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
        className="m-auto w-[min(92vw,960px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {active ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label={labels.close}
              className="absolute -top-12 end-0 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X aria-hidden className="size-5" />
            </button>
            <div className={active.short ? "mx-auto aspect-[9/16] h-[min(80vh,720px)]" : "aspect-video w-full"}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full rounded-xl"
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
