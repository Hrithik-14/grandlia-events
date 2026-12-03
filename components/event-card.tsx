import Link from "next/link";
import { ViewTransition } from "react";
import type { PortfolioEvent } from "@/content/types";
import { cn, formatDuration, isLandscape, isLowRes, mediaWidth } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, Play } from "./icons";
import { IllustrativeTag, Photo, Plate, SampleBadge } from "./ui";

/* No hooks here, so these render both in the client filter grid and in server pages. */

const frames = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/5] sm:aspect-[4/3]",
  wide: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/8]",
};

/**
 * Editorial event entry: the photograph stands alone, the caption sits beneath it.
 * The image shares a view-transition name with the event page hero, so it morphs on navigation.
 */
export function EventCard({
  event,
  label,
  variant = "portrait",
  tone = "dark",
  compact,
  className,
}: {
  event: PortfolioEvent;
  label: string;
  variant?: keyof typeof frames;
  /** Background the card sits on: "light" for ivory/sand sections. */
  tone?: "dark" | "light";
  /** Grid use: no summary, a "View event" cue instead. */
  compact?: boolean;
  className?: string;
}) {
  const light = tone === "light";
  const wide = variant === "wide" && !compact;
  // A small portrait original (Grandlia's own 480×640 photographs) sits matted at no more than its native size
  // instead of being cropped and stretched to fill a landscape frame.
  const matted = event.cover && isLowRes(event.cover) && !isLandscape(event.cover);
  const native = event.cover && typeof event.cover.src === "object" ? event.cover.src : undefined;
  return (
    <Link href={`/portfolio/${event.slug}`} className={cn("group block", className)}>
      {/* A matted photograph sits on a tinted panel so the frame still reads as one with its neighbours. */}
      <div className={cn("relative overflow-hidden", matted ? (light ? "bg-ink/[0.07]" : "bg-charcoal") : light ? "bg-sand" : "bg-charcoal", frames[variant])}>
        {event.cover && matted ? (
          <div className="absolute inset-0 flex items-center justify-center p-4 md:p-5">
            <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
              <div
                className="relative h-full overflow-hidden"
                style={native ? { aspectRatio: `${native.width} / ${native.height}`, maxHeight: native.height } : { aspectRatio: "3 / 4" }}
              >
                <Photo media={event.cover} fill quality={90} sizes={`${mediaWidth(event.cover)}px`} className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-[1.04]" />
              </div>
            </ViewTransition>
          </div>
        ) : event.cover ? (
          <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
            <Photo
              media={event.cover}
              fill
              sizes={wide ? "(min-width: 1920px) 72vw, (min-width: 1440px) 86rem, 94vw" : compact ? "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" : "(min-width: 768px) 46vw, 100vw"}
              className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-[1.04]"
            />
          </ViewTransition>
        ) : (
          <Plate fill />
        )}
        <IllustrativeTag media={event.cover} className="top-4 bottom-auto left-4" />
      </div>
      <div className={cn("mt-6 gap-x-8", wide && "md:grid md:grid-cols-12")}>
        <div className={cn("flex items-start justify-between gap-6", wide && "md:col-span-6")}>
          <div>
            <p className={cn("eyebrow", light && "text-bronze")}>
              {label}
              <span className={light ? "text-stone" : "text-mist"}> · {event.location}</span>
            </p>
            <h3 className={cn("display mt-3 text-title-sm leading-tight transition-colors duration-500", light ? "group-hover:text-bronze" : "group-hover:text-gold-light")}>
              {event.title}
            </h3>
          </div>
          <ArrowUpRight className={cn("mt-1 size-6 shrink-0 transition-transform duration-500 group-hover:rotate-45", light ? "text-bronze" : "text-gold", wide && "md:hidden", compact && "hidden")} />
        </div>
        <div className={cn(wide && "md:col-span-5 md:col-start-8")}>
          {!compact && <p className={cn("mt-3 max-w-xl leading-relaxed", wide && "md:mt-0", light ? "text-stone" : "text-mist")}>{event.summary}</p>}
          {(event.video || event.sample) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {event.video && (
                <span className={cn("inline-flex items-center gap-2 text-[0.625rem] font-medium tracking-[0.22em] uppercase", light ? "text-bronze" : "text-gold")}>
                  <Play className="size-3" /> Film · {formatDuration(event.video.duration)}
                </span>
              )}
              {event.sample && <SampleBadge className={light ? "text-stone" : "text-mist"}>Sample entry</SampleBadge>}
            </div>
          )}
          {compact && (
            <span className={cn("link-cta mt-5", light ? "text-ink" : "text-ivory")}>
              View event <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/** Wide split presentation for a featured event with real photography. */
export function EventFeature({ event, label }: { event: PortfolioEvent; label: string }) {
  return (
    <article className="grid overflow-hidden bg-ink text-ivory md:grid-cols-12">
      {/* Narrow column: Grandlia's own photographs are 480px wide and are never shown larger than that. */}
      <Link
        href={`/portfolio/${event.slug}`}
        className="group relative mx-auto block aspect-[4/5] w-full max-w-[480px] overflow-hidden md:col-span-5 lg:col-span-4"
        tabIndex={-1}
        aria-hidden
      >
        {event.cover && (
          <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
            <Photo
              media={event.cover}
              fill
              quality={90}
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
              className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
            />
          </ViewTransition>
        )}
      </Link>
      <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-12 lg:col-span-8 lg:p-16">
        <p className="eyebrow">Featured · {label}</p>
        <h3 className="display mt-5 text-title-md">{event.title}</h3>
        <p className="lead mt-6 max-w-xl text-ivory/75">{event.summary}</p>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/10 pt-8">
          {event.details.map((d) => (
            <div key={d.label}>
              <dt className="eyebrow">{d.label}</dt>
              <dd className="mt-1 font-serif text-xl text-ivory/90">{d.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-xs tracking-[0.2em] text-mist uppercase">Grandlia&rsquo;s own photography</p>
        <Link
          href={`/portfolio/${event.slug}`}
          className="link-line link-cta mt-6 w-fit text-gold"
        >
          View the story <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
