"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Close, Expand } from "./icons";
import { IllustrativeTag, Photo } from "./ui";

/** Image grid with a full-screen lightbox (native <dialog> + scroll-snap swipe). */
export function Gallery({ images, title }: { images: Media[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  // Route stays mounted but hidden on navigation (Activity): close the lightbox when hidden.
  useLayoutEffect(() => {
    const d = dialog.current;
    return () => d?.close();
  }, []);

  const open = (i: number) => {
    dialog.current?.showModal();
    track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "instant" });
    setCurrent(i);
  };
  const step = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth, behavior: "smooth" });
  const navButton = "absolute top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 pb-0 md:gap-6 md:pb-24">
        {images.map((m, i) => (
          <li key={i} className={cn(i % 2 === 1 && "translate-y-8 md:translate-y-24")}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Open ${m.origin === "illustrative" ? "illustrative " : ""}image ${i + 1} of ${images.length}: ${m.alt}`}
              className="group relative block aspect-[3/4] w-full overflow-hidden bg-charcoal"
            >
              <Photo
                media={m}
                fill
                quality={m.origin === "grandlia" ? 90 : undefined}
                sizes="(min-width: 1920px) 27vw, (min-width: 1024px) 30rem, 50vw"
                className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
              />
              <IllustrativeTag media={m} />
              <span className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-ink/60 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="sheet"
        aria-label={`${title}: photo gallery`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <ul
          ref={track}
          onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none]"
        >
          {images.map((m, i) => (
            <li
              key={i}
              aria-hidden={i !== current}
              className="relative h-full w-full shrink-0 snap-center"
              onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
            >
              <div className="pointer-events-none absolute inset-x-4 top-20 bottom-24 flex items-center justify-center md:inset-x-28">
                {/* Never larger than the photograph itself: Grandlia's 480×640 originals stay at native size. */}
                <div
                  className="pointer-events-auto relative h-full w-full"
                  style={typeof m.src === "object" ? { maxWidth: m.src.width, maxHeight: m.src.height } : { maxWidth: m.width, maxHeight: m.height }}
                >
                  <Photo media={m} fill quality={90} sizes="100vw" placeholder="empty" className="object-contain" />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="absolute inset-x-0 top-0 flex h-20 items-center justify-between px-5 md:px-8">
          <p className="eyebrow" aria-live="polite">
            {current + 1} / {images.length}
          </p>
          {/* Filmstrip: jump straight to any frame (tablet and up; phones swipe). */}
          <ul className="hidden items-center gap-2 md:flex">
            {images.map((m, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" })}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === current ? "true" : undefined}
                  className="relative block h-12 w-9 overflow-hidden opacity-45 ring-gold ring-offset-2 ring-offset-ink transition hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-1"
                >
                  <Photo media={m} alt="" fill sizes="36px" placeholder="empty" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close gallery"
            className="flex size-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold"
          >
            <Close className="size-5" />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-24 flex-col items-center justify-center gap-1 px-6 text-center">
          <p className="text-sm text-ivory/80">{images[current]?.alt}</p>
          <p className="text-[0.625rem] tracking-[0.2em] text-mist uppercase">
            {images[current]?.origin === "illustrative"
              ? `Illustrative image · ${images[current]?.credit?.creator ?? "Unknown"} via ${images[current]?.credit?.source} · ${images[current]?.credit?.license}`
              : "Grandlia's own photography"}
          </p>
        </div>
        <button type="button" onClick={() => step(-1)} disabled={current === 0} aria-label="Previous image" className={cn(navButton, "left-6")}>
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={current === images.length - 1} aria-label="Next image" className={cn(navButton, "right-6")}>
          <ChevronRight className="size-5" />
        </button>
      </dialog>
    </>
  );
}
