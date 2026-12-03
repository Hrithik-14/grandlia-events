"use client";

import { useState, type ReactNode } from "react";
import { Play } from "./icons";

/**
 * Poster first, film on demand: nothing but the (server-rendered) poster image loads with the page.
 * Pressing play mounts the <video>, which then streams with native, keyboard-accessible controls.
 */
export function VideoHighlight({ src, title, duration, poster }: { src: string; title: string; duration: string; poster: ReactNode }) {
  const [playing, setPlaying] = useState(false);

  if (playing)
    return (
      // The visitor asked for playback, so it starts at once; focus moves to the player for keyboard control.
      <video ref={(v) => v?.focus()} src={src} title={title} controls autoPlay playsInline className="absolute inset-0 size-full bg-ink object-contain" />
    );

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block size-full text-ivory" aria-label={`Play · ${duration} · film: ${title}`}>
      {poster}
      <span aria-hidden className="absolute inset-0 bg-ink/25 transition-colors duration-700 group-hover:bg-ink/10" />
      <span
        aria-hidden
        className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 bg-ink/40 backdrop-blur-sm transition duration-500 group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-ink md:size-24"
      >
        <Play className="ml-1 size-6 md:size-7" />
      </span>
      <span aria-hidden className="absolute right-4 bottom-4 text-[0.625rem] font-medium tracking-[0.22em] uppercase">
        Play · {duration}
      </span>
    </button>
  );
}
