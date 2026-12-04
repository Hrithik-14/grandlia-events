import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/event-card";
import { ArrowUpRight } from "@/components/icons";
import { Gallery } from "@/components/gallery";
import { VideoHighlight } from "@/components/video";
import { ContactCta } from "@/components/sections";
import { Breadcrumbs, IllustrativeTag, Photo, Plate, SampleBadge } from "@/components/ui";
import { portfolioCategories } from "@/content/services";
import { getEvent, getEvents, getServices } from "@/lib/cms";
import { cn, formatDuration, isLandscape, isLowRes, pageMeta } from "@/lib/utils";

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  // Sample entries stay out of search results until real content replaces them.
  return pageMeta({ title: event.title, description: event.summary, path: `/portfolio/${slug}`, noIndex: event.sample, ownImage: true });
}

export default async function EventPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const [event, events, services] = await Promise.all([getEvent(slug), getEvents(), getServices()]);
  if (!event) notFound();

  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const others = events.filter((e) => e.slug !== event.slug);
  // Related stories: same portfolio category first, then the same family, then the rest (stable sort keeps data order).
  const category = portfolioCategories.find((c) => c.services.includes(event.service));
  const rank = (e: (typeof events)[number]) => (category?.services.includes(e.service) ? 0 : e.group === event.group ? 1 : 2);
  const more = [...others].sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  const [lead, ...story] = event.story;
  const video = event.video;
  // Small photographs (Grandlia's own are 480px wide) and portrait ones are framed in an arch rather than stretched
  // full-bleed: a full-width hero crops a portrait frame to a thin band and enlarges it 2.5× on a 4K screen.
  const framed = !event.cover || isLowRes(event.cover) || !isLandscape(event.cover);
  // A full-width picture break between story and gallery, only from photographs large enough to fill the screen.
  const band = event.gallery.find((m) => m !== event.cover && !isLowRes(m) && isLandscape(m));
  // The gallery leaves out photographs already shown above (hero and band), so none appears twice on the page.
  const gallery = event.gallery.filter((m) => m !== event.cover && m !== band);
  const crumbs = [{ href: "/portfolio", label: "Portfolio" }, { href: `/portfolio/${event.slug}`, label: event.title }];

  const provenance = event.sample ? (
    <SampleBadge className="mt-8 text-ivory/70">Sample entry · illustrative imagery</SampleBadge>
  ) : event.cover?.origin === "grandlia" ? (
    <p className="mt-8 text-xs tracking-[0.2em] text-mist uppercase">Grandlia&rsquo;s own photography</p>
  ) : null;

  const details = (
    <div className="container-luxe">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ivory/10 pt-10 md:grid-cols-4">
        {[{ label: "Location", value: event.location }, ...event.details].slice(0, 4).map((d) => (
          <div key={d.label}>
            <dt className="eyebrow">{d.label}</dt>
            <dd className="mt-2 font-serif text-xl text-ivory/90">{d.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  return (
    <>
      {framed ? (
        <section className="relative isolate overflow-hidden bg-ink pt-36 pb-16 md:pt-44 md:pb-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_20%,rgb(198_166_107/0.14),transparent_70%)]" />
          <div className="container-luxe grid items-end gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs items={crumbs} className="animate-fade" />
              <p className="eyebrow mt-10 animate-rise">
                <Link href={`/services/${event.service}`} className="link-line hover:text-gold-light">
                  {labels[event.service]}
                </Link>
              </p>
              <h1 className="display mt-6 animate-rise text-display-2 [animation-delay:120ms]">{event.title}</h1>
              <p className="lead mt-8 max-w-2xl animate-rise text-ivory/75 [animation-delay:240ms]">{event.summary}</p>
              {provenance}
            </div>
            <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:mr-0 lg:max-w-[480px]">
              {event.cover ? (
                <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
                  <div className="arch relative aspect-[3/4] overflow-hidden">
                    {/* The frame stops at 480 CSS px (px, not rem), so 4K screens need no larger file; 90 only for Grandlia's small originals. */}
                    <Photo media={event.cover} fill preload quality={event.cover.origin === "grandlia" ? 90 : 75} sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" />
                    <IllustrativeTag media={event.cover} />
                  </div>
                </ViewTransition>
              ) : (
                <Plate className="arch aspect-[3/4]" />
              )}
            </div>
          </div>
          <div className="mt-16">{details}</div>
        </section>
      ) : (
        <section className="relative isolate overflow-hidden bg-ink">
          <div className="relative flex min-h-[82svh] items-end">
            <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
              <div className="absolute inset-0 -z-10">
                <Photo media={event.cover!} fill preload quality={60} sizes="100vw" className="object-cover" />
              </div>
            </ViewTransition>
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/35" />
            <IllustrativeTag media={event.cover} className="top-28 right-5 bottom-auto left-auto md:right-8" />
            <div className="container-luxe w-full pt-40 pb-14">
              <Breadcrumbs items={crumbs} className="animate-fade" />
              <p className="eyebrow mt-10 animate-rise">
                <Link href={`/services/${event.service}`} className="link-line hover:text-gold-light">
                  {labels[event.service]}
                </Link>
              </p>
              <h1 className="display mt-6 max-w-5xl animate-rise text-display-2 [animation-delay:120ms]">{event.title}</h1>
              <p className="lead mt-6 max-w-2xl animate-rise text-ivory/80 [animation-delay:240ms]">{event.summary}</p>
              {provenance}
            </div>
          </div>
          <div className="pt-4 pb-16">{details}</div>
        </section>
      )}

      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-bronze">{event.sample ? "The Concept" : "The Story"}</p>
            <Link href={`/services/${event.service}`} className="group mt-8 block max-w-xs border-t border-ink/15 pt-5">
              <span className="block text-[0.625rem] font-medium tracking-[0.24em] text-stone uppercase">Related service</span>
              <span className="mt-2 flex items-center justify-between gap-4 font-serif text-2xl transition-colors group-hover:text-bronze">
                {labels[event.service]}
                <ArrowUpRight className="size-5 shrink-0 text-bronze transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </Link>
          </div>
          <div className="lg:col-span-8">
            <p className="display text-title-sm leading-tight">{lead}</p>
            {story.length > 0 && (
              <div className={cn("mt-10 grid gap-6 text-lg leading-relaxed text-stone md:gap-10", story.length > 1 && "md:grid-cols-2")}>
                {story.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            {event.sample && (
              <aside className="mt-12 flex flex-col gap-4 border-l-2 border-bronze/50 bg-sand/50 px-6 py-5 sm:flex-row sm:items-start sm:gap-6">
                <SampleBadge className="shrink-0 text-bronze">About this entry</SampleBadge>
                <p className="text-sm leading-relaxed text-stone">
                  An illustrative sample created to demonstrate how Grandlia&rsquo;s portfolio stories are presented. The imagery is licensed
                  stock photography, not a Grandlia event; Grandlia&rsquo;s own photography, story and credits will replace it.
                </p>
              </aside>
            )}
          </div>
        </div>
      </section>

      {video && (
        <section aria-labelledby="film" className="section bg-ink">
          <div className="container-luxe">
            <div className="mx-auto max-w-5xl">
              <p className="eyebrow">Highlights</p>
              <h2 id="film" className="display mt-5 text-title-md">
                {video.title}
              </h2>
              {/* 16:9, capped at the film's native 1080px width so it is never upscaled. */}
              <figure className="mt-10 md:mt-12">
                <div className="relative aspect-video max-w-[1080px] overflow-hidden bg-charcoal">
                  <VideoHighlight
                    src={video.src}
                    title={video.title}
                    duration={formatDuration(video.duration)}
                    poster={<Photo media={video.poster} alt="" fill sizes="(min-width: 1920px) 54vw, (min-width: 1100px) 64rem, 100vw" className="object-cover" />}
                  />
                  <IllustrativeTag media={video.poster} className="top-4 bottom-auto left-4" />
                </div>
                {video.poster.credit && (
                  <figcaption className="mt-4 text-xs leading-relaxed text-mist">
                    Illustrative footage, not a Grandlia event · {video.poster.credit.creator} via {video.poster.credit.source} · {video.poster.credit.license}
                  </figcaption>
                )}
              </figure>
            </div>
          </div>
        </section>
      )}

      {band && (
        <figure className="relative isolate h-[62svh] min-h-[22rem] overflow-hidden bg-ink md:h-[78svh]">
          <Photo media={band} fill sizes="100vw" data-parallax className="object-cover" />
          <IllustrativeTag media={band} className="right-5 left-auto" />
        </figure>
      )}

      {(gallery.length > 0 || event.gallery.length === 0) && (
        <section className={cn("bg-ivory pb-[clamp(5.5rem,11vw,10.5rem)] text-ink", band || video ? "pt-[clamp(5.5rem,11vw,10.5rem)]" : "pt-0")}>
          <div className="container-luxe">
            <h2 className="sr-only">Gallery</h2>
            {/* Events with small originals (Grandlia's are 480px): a px cap keeps each of the two columns at or below that on
                large screens. Portrait stock covers are framed too, but their galleries are full-size and keep the wide layout. */}
            {gallery.length > 0 ? (
              <div className={cn("mx-auto", !event.cover || isLowRes(event.cover) ? "max-w-[896px]" : "max-w-5xl")}>
                <Gallery images={gallery} title={event.title} />
              </div>
            ) : (
              <Plate label="Gallery" note="Photography for this celebration will be added" className="aspect-[16/9] md:aspect-[21/9]" />
            )}
          </div>
        </section>
      )}

      <section className="section bg-charcoal">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="display mt-5 text-title-md">Related stories</h2>
            </div>
            <Link href="/portfolio" className="btn btn-sweep rounded-full">
              All Events
            </Link>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} label={labels[e.service]} variant="landscape" compact />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta service={event.service} />
    </>
  );
}
