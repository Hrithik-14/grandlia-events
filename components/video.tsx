"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { videoEmbed } from "@/lib/video";
import { Close, Play } from "./icons";

type Film = { src: string; title: string; duration: string; poster: ReactNode };

/**
 * The film itself, mounted only once the visitor presses play, so it starts at once: a YouTube or Vimeo link plays in
 * the provider's player, a file in the native <video> (keyboard-accessible controls, focused for keyboard use).
 */
function Player({ src, title }: { src: string; title: string }) {
  const embed = videoEmbed(src);
  if (embed)
    return <iframe src={embed} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="absolute inset-0 size-full" />;
  return <video ref={(v) => v?.focus()} src={src} title={title} controls autoPlay playsInline className="absolute inset-0 size-full bg-ink object-contain" />;
}

/** The poster with its play control: the only part that loads with the page. */
function PosterButton({ title, duration, poster, onPlay, compact }: Omit<Film, "src"> & { onPlay: () => void; compact?: boolean }) {
  return (
    <button type="button" onClick={onPlay} className="group absolute inset-0 block size-full text-ivory" aria-label={`Play · ${duration} · film: ${title}`}>
      {poster}
      <span aria-hidden className="absolute inset-0 bg-ink/25 transition-colors duration-700 group-hover:bg-ink/10" />
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 bg-ink/40 backdrop-blur-sm transition duration-500 group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-ink",
          compact ? "size-16" : "size-20 md:size-24",
        )}
      >
        <Play className={cn("ml-1", compact ? "size-5" : "size-6 md:size-7")} />
      </span>
      <span aria-hidden className="absolute right-4 bottom-4 text-[0.625rem] font-medium tracking-[0.22em] uppercase">
        Play · {duration}
      </span>
    </button>
  );
}

/** Poster first, film on demand, in place (event pages). Fills a positioned 16:9 frame. */
export function VideoHighlight({ src, title, duration, poster }: Film) {
  const [playing, setPlaying] = useState(false);
  if (playing) return <Player src={src} title={title} />;
  return <PosterButton title={title} duration={duration} poster={poster} onPlay={() => setPlaying(true)} />;
}

/**
 * Poster card that plays its film in a full-screen viewer (testimonials): a native modal <dialog>, so focus moves into
 * it and Escape, the close button or a click outside the film closes it. Closing unmounts the player, which stops it.
 */
export function VideoCard({ src, title, duration, poster }: Film) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Route stays mounted but hidden on navigation (Activity): close the viewer when hidden.
  useLayoutEffect(() => {
    const d = dialog.current;
    return () => d?.close();
  }, []);

  return (
    <>
      <PosterButton
        title={title}
        duration={duration}
        poster={poster}
        compact
        onPlay={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      />
      <dialog ref={dialog} className="sheet" aria-label={`Film: ${title}`} onClose={() => setOpen(false)}>
        <div className="flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between gap-6 px-5 md:px-8">
            <p className="eyebrow truncate">{title}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close film"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold"
            >
              <Close className="size-5" />
            </button>
          </div>
          {/* The 16:9 frame is as large as the screen allows; the margin around it closes the viewer. */}
          <div className="flex flex-1 items-center justify-center px-4 pb-20 md:px-16" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
            <div className="relative aspect-video w-full max-w-[calc((100dvh-10rem)*16/9)] bg-charcoal">{open && <Player src={src} title={title} />}</div>
          </div>
        </div>
      </dialog>
    </>
  );
}
