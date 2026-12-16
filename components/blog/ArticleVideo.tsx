"use client";

import { useState } from "react";

type Props = { id: string; title: string };

/**
 * Vertical (9:16) YouTube embed for a blog article.
 * Nothing is requested from YouTube until the reader presses play, and the
 * player itself is the nocookie domain, so no cookies are set before playback.
 */
export default function ArticleVideo({ id, title }: Props) {
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <figure className="my-10 flex flex-col items-center">
      <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] overflow-hidden rounded-2xl border-4 border-emerald-500 bg-slate-950 shadow-xl">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={title}
            className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-slate-900"
          >
            {!thumbFailed && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                onError={() => setThumbFailed(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
              />
            )}
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-slate-950 shadow-lg transition group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-7 w-7 translate-x-[1px]" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
