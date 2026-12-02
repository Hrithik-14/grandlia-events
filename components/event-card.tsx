import Link from "next/link";
import { ViewTransition } from "react";
import type { PortfolioEvent } from "@/content/types";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight } from "./icons";
import { IllustrativeTag, Photo, Plate, SampleBadge } from "./ui";

/* No hooks here, so these render both in the client filter grid and in server pages. */

/** Card image shares a view-transition name with the event page hero, so it morphs on navigation. */
export function EventCard({ event, label, wide, className }: { event: PortfolioEvent; label: string; wide?: boolean; className?: string }) {
  return (
    <Link
      href={`/portfolio/${event.slug}`}
      className={cn("group relative block overflow-hidden bg-charcoal text-ivory", wide ? "aspect-[4/5] md:aspect-[16/8]" : "aspect-[4/5]", className)}
    >
      {event.cover ? (
        <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
          <Photo
            media={event.cover}
            fill
            sizes={wide ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
            className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
          />
        </ViewTransition>
      ) : (
        <Plate fill className="pb-[55%]" />
      )}
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/45 via-35% to-transparent to-70%" />
      <span aria-hidden className="absolute inset-5 border border-gold/0 transition-all duration-700 ease-luxe group-hover:inset-3 group-hover:border-gold/45" />
      <span
        aria-hidden
        className="absolute top-6 right-6 flex size-12 items-center justify-center rounded-full border border-ivory/30 backdrop-blur-sm transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
      >
        <ArrowUpRight className="size-5" />
      </span>
      <IllustrativeTag media={event.cover} className="top-6 bottom-auto left-6" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="eyebrow">{label}</p>
        <h3 className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)] leading-tight">{event.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/75 md:translate-y-2 md:opacity-0 md:transition md:duration-700 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          {event.summary}
        </p>
        {event.sample && <SampleBadge className="mt-4 text-mist">Sample entry</SampleBadge>}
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
        className="group relative mx-auto block aspect-[4/5] w-full max-w-[30rem] overflow-hidden md:col-span-5 lg:col-span-4"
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
        <h3 className="display mt-5 text-[clamp(2.4rem,4.4vw,4.25rem)]">{event.title}</h3>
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
          className="link-line mt-6 inline-flex w-fit items-center gap-3 text-xs font-medium tracking-[0.24em] text-gold uppercase"
        >
          View the story <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
