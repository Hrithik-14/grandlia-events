import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/event-card";
import { Gallery } from "@/components/gallery";
import { EnquiryCta } from "@/components/sections";
import { Breadcrumbs, IllustrativeTag, Photo, Plate, SampleBadge } from "@/components/ui";
import { getEvent, getEvents, getServices } from "@/lib/cms";
import { cn, isLandscape, isLowRes, pageMeta } from "@/lib/utils";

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
  const more = [...others.filter((e) => e.group === event.group), ...others.filter((e) => e.group !== event.group)].slice(0, 2);
  const [lead, ...story] = event.story;
  // Small photographs (Grandlia's own are 480px wide) are framed in an arch rather than stretched full-bleed.
  const framed = !event.cover || isLowRes(event.cover);
  // A full-width picture break between story and gallery, only from photographs large enough to fill the screen.
  const band = event.gallery.find((m) => m !== event.cover && !isLowRes(m) && isLandscape(m));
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
              <p className="eyebrow mt-10 animate-rise">{labels[event.service]}</p>
              <h1 className="display mt-6 animate-rise text-[clamp(3rem,6.6vw,6.5rem)] [animation-delay:120ms]">{event.title}</h1>
              <p className="lead mt-8 max-w-2xl animate-rise text-ivory/75 [animation-delay:240ms]">{event.summary}</p>
              {provenance}
            </div>
            <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none">
              {event.cover ? (
                <ViewTransition name={`event-${event.slug}`} share="morph" default="none">
                  <div className="arch relative aspect-[3/4] overflow-hidden">
                    <Photo media={event.cover} fill preload quality={90} sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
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
                <Photo media={event.cover!} fill preload sizes="100vw" className="object-cover" />
              </div>
            </ViewTransition>
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/35" />
            <IllustrativeTag media={event.cover} className="top-28 right-5 bottom-auto left-auto md:right-8" />
            <div className="container-luxe w-full pt-40 pb-14">
              <Breadcrumbs items={crumbs} className="animate-fade" />
              <p className="eyebrow mt-10 animate-rise">{labels[event.service]}</p>
              <h1 className="display mt-6 max-w-5xl animate-rise text-[clamp(3rem,7.4vw,7.5rem)] [animation-delay:120ms]">{event.title}</h1>
              <p className="lead mt-6 max-w-2xl animate-rise text-ivory/80 [animation-delay:240ms]">{event.summary}</p>
              {provenance}
            </div>
          </div>
          <div className="pt-4 pb-16">{details}</div>
        </section>
      )}

      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <p className="eyebrow text-bronze lg:col-span-3">{event.sample ? "The Concept" : "The Story"}</p>
          <div className="lg:col-span-8">
            <p className="display text-[clamp(1.9rem,3.2vw,2.9rem)] leading-tight">{lead}</p>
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

      {band && (
        <figure className="relative isolate h-[62svh] min-h-[22rem] overflow-hidden bg-ink md:h-[78svh]">
          <Photo media={band} fill sizes="100vw" data-parallax className="object-cover" />
          <IllustrativeTag media={band} className="right-5 left-auto" />
        </figure>
      )}

      <section className={cn("bg-ivory pb-[clamp(5.5rem,11vw,10.5rem)] text-ink", band ? "pt-[clamp(5.5rem,11vw,10.5rem)]" : "pt-0")}>
        <div className="container-luxe">
          <h2 className="sr-only">Gallery</h2>
          {event.gallery.length > 0 ? (
            <div className={cn("mx-auto", framed ? "max-w-4xl" : "max-w-5xl")}>
              <Gallery images={event.gallery} title={event.title} />
            </div>
          ) : (
            <Plate label="Gallery" note="Photography for this celebration will be added" className="aspect-[16/9] md:aspect-[21/9]" />
          )}
        </div>
      </section>

      <section className="section bg-charcoal">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="display mt-5 text-[clamp(2.4rem,4.4vw,4rem)]">Related stories</h2>
            </div>
            <Link href="/portfolio" className="btn btn-sweep rounded-full">
              All Events
            </Link>
          </div>
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {more.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} label={labels[e.service]} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCta service={event.service} />
    </>
  );
}
