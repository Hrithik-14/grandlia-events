import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { ContactCta, Process } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, Rosette, SectionIntro } from "@/components/ui";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { contactHref } from "@/content/site";
import type { EventGroup, Service } from "@/content/types";
import { getServices } from "@/lib/cms";
import { cn, isLandscape, isLowRes, mediaWidth, pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Luxury and destination weddings, engagements, haldi and pre-wedding events, DJ nights, concerts and live entertainment, corporate events, product launches, birthdays and private celebrations by Grandlia Events.",
  path: "/services",
});

/** Every service offers both paths: its own page, and the contact form with the occasion preselected. */
function Links({ s, light, className = "mt-10" }: { s: Service; light?: boolean; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-4", className)}>
      <Link href={`/services/${s.slug}`} className={light ? "btn btn-gold" : "btn btn-ink"}>
        Discover<span className="sr-only"> {s.title}</span> <ArrowRight className="size-4" />
      </Link>
      <Link href={contactHref(s.slug)} className={cn("link-line link-cta", light ? "text-ivory" : "text-ink")}>
        Get in Touch<span className="sr-only"> about {s.title}</span>
      </Link>
    </div>
  );
}

function Highlights({ s, light }: { s: Service; light?: boolean }) {
  return (
    <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
      {s.highlights.map((h) => (
        <li key={h} className="flex items-start gap-3 border-t border-current/10 py-3.5 text-[0.95rem]">
          <Rosette className={cn("mt-1 size-4 shrink-0", light ? "text-gold" : "text-bronze")} />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Cover photograph, never shown wider than its native size. A small portrait original (Grandlia's own 480×640
 * photographs) sits matted on a tinted panel, so the frame keeps its proportions beside its neighbours at every
 * screen size; a small landscape frame is simply capped at its native width.
 */
function Cover({ s, sizes, className }: { s: Service; sizes: string; className?: string }) {
  const low = isLowRes(s.cover);
  const native = typeof s.cover.src === "object" ? s.cover.src : undefined;
  const photo = (
    <Photo
      media={s.cover}
      fill
      quality={s.cover.origin === "grandlia" ? 90 : undefined}
      sizes={low ? `${mediaWidth(s.cover)}px` : sizes}
      className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
    />
  );
  if (low && native && !isLandscape(s.cover))
    return (
      <div className={cn("relative flex items-center justify-center bg-ink/[0.06] p-4 md:p-6", className)}>
        <div className="relative h-full overflow-hidden" style={{ aspectRatio: `${native.width} / ${native.height}`, maxHeight: native.height }}>
          {photo}
        </div>
      </div>
    );
  return (
    <div className={cn("relative overflow-hidden bg-sand", low && "mx-auto w-full", className)} style={low ? { maxWidth: mediaWidth(s.cover) } : undefined}>
      {photo}
      <IllustrativeTag media={s.cover} />
    </div>
  );
}

/** One service told in full: its photograph beside the description and highlights. flip puts the photograph on the right. */
function ServiceRow({ s, flip }: { s: Service; flip?: boolean }) {
  return (
    <article id={s.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <Link href={`/services/${s.slug}`} tabIndex={-1} aria-hidden className={cn("group block lg:col-span-6 lg:row-start-1", flip && "lg:col-start-7")}>
        <Cover s={s} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]" />
      </Link>
      <div className={cn("lg:col-span-5 lg:row-start-1", flip ? "lg:col-start-1" : "lg:col-start-8")}>
        <h3 className="display text-title-lg">
          <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bronze">
            {s.title}
          </Link>
        </h3>
        <p className="mt-3 font-serif text-2xl text-bronze italic">{s.tagline}</p>
        <p className="mt-7 text-lg leading-relaxed text-stone">{s.description}</p>
        <Highlights s={s} />
        <Links s={s} />
      </div>
    </article>
  );
}

/** Compact entry: photograph, title, tagline (and optionally the description), links aligned to the card's foot. */
function ServiceCard({ s, description }: { s: Service; description?: boolean }) {
  return (
    <article id={s.slug} className="flex scroll-mt-28 flex-col">
      <Link href={`/services/${s.slug}`} tabIndex={-1} aria-hidden className="group block">
        <Cover s={s} sizes="(min-width: 1280px) 24vw, (min-width: 640px) 46vw, 100vw" className="aspect-[4/3] sm:aspect-[4/5]" />
      </Link>
      <h3 className="display mt-7 text-title-sm">
        <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bronze">
          {s.title}
        </Link>
      </h3>
      <p className="mt-2 font-serif text-xl text-bronze italic">{s.tagline}</p>
      {description && <p className="mt-4 leading-relaxed text-stone">{s.description}</p>}
      <Links s={s} className="mt-auto pt-7" />
    </article>
  );
}

function FamilyHeader({ index, group, count, light }: { index: number; group: (typeof eventGroups)[number]; count: number; light?: boolean }) {
  return (
    <header className={cn("grid gap-6 border-b pb-10 lg:grid-cols-12 lg:items-end", light ? "border-ivory/15" : "border-ink/12")}>
      <div className="lg:col-span-7">
        <p className={cn("eyebrow", !light && "text-bronze")}>
          {String(index + 1).padStart(2, "0")} · {count} {count === 1 ? "service" : "services"}
        </p>
        <h2 id={`${group.id}-title`} className="display mt-5 text-title-lg">
          {group.title}
        </h2>
      </div>
      <p className={cn("lead lg:col-span-5 lg:col-start-8", light ? "text-ivory/75" : "text-stone")}>{group.intro}</p>
    </header>
  );
}

/*
 * One composition per family, so the page never repeats a single card pattern twelve times:
 * feature = the lead service in full, the rest as cards · band = services side by side over one photograph ·
 * rows = alternating photograph-and-text rows · cards = a row of cards with descriptions.
 */
const familyLayout: Record<EventGroup, { layout: "feature" | "band" | "rows" | "cards"; tone: string }> = {
  weddings: { layout: "feature", tone: "bg-ivory text-ink" },
  entertainment: { layout: "band", tone: "bg-ink text-ivory" },
  corporate: { layout: "rows", tone: "bg-sand text-ink" },
  celebrations: { layout: "cards", tone: "bg-ivory text-ink" },
};

export default async function ServicesPage() {
  const services = await getServices();
  const families = eventGroups.map((g) => ({ group: g, items: services.filter((s) => s.group === g.id) })).filter((f) => f.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Services"
        crumbs={[{ href: "/services", label: "Services" }]}
        title={
          <>
            Every occasion, <em className="text-gold">its own world.</em>
          </>
        }
        intro="Weddings, live entertainment, brand experiences and private celebrations: each Grandlia experience is designed from a blank page and delivered by one dedicated team."
      >
        {/* The full range at a glance, by family; each entry jumps to its section below. */}
        <nav aria-label="Services" className="mt-14 grid gap-x-10 gap-y-8 border-t border-ivory/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {families.map(({ group, items }) => (
            <div key={group.id}>
              <a href={`#${group.id}`} className="eyebrow tap link-line">
                {group.label}
              </a>
              <ul className="mt-4 space-y-1">
                {items.map((s) => (
                  <li key={s.slug}>
                    <a href={`#${s.slug}`} className="link-line inline-block py-1 text-sm text-ivory/75 hover:text-gold-light">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </PageHero>

      {families.map(({ group, items }, i) => {
        const { layout, tone } = familyLayout[group.id];
        const header = <FamilyHeader index={i} group={group} count={items.length} light={layout === "band"} />;

        if (layout === "band")
          return (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className={cn("relative isolate scroll-mt-20 overflow-hidden", tone)}>
              <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
                <Photo media={media.entertainmentConcert} alt="" fill quality={60} sizes="100vw" data-parallax className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-b from-ink/90 via-ink/75 to-ink/90" />
              </div>
              <IllustrativeTag media={media.entertainmentConcert} className="top-5 right-5 bottom-auto left-auto" />
              <div className="container-luxe section">
                {header}
                <div className="mt-14 grid gap-16 md:grid-cols-2 lg:gap-24">
                  {items.map((s) => (
                    <article key={s.slug} id={s.slug} className="flex scroll-mt-28 flex-col">
                      <h3 className="display text-title-md">
                        <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold-light">
                          {s.title}
                        </Link>
                      </h3>
                      <p className="mt-3 font-serif text-2xl text-gold-light italic">{s.tagline}</p>
                      <p className="mt-6 leading-relaxed text-ivory/80">{s.description}</p>
                      <Highlights s={s} light />
                      <Links s={s} light className="mt-auto pt-10" />
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );

        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className={cn("section scroll-mt-20", tone)}>
            <div className="container-luxe">
              {header}
              {layout === "feature" && (
                <>
                  <div className="mt-16 md:mt-20">
                    <ServiceRow s={items[0]} />
                  </div>
                  <div className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-28 xl:grid-cols-4">
                    {items.slice(1).map((s) => (
                      <ServiceCard key={s.slug} s={s} />
                    ))}
                  </div>
                </>
              )}
              {layout === "rows" && (
                <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
                  {items.map((s, k) => (
                    <ServiceRow key={s.slug} s={s} flip={k % 2 === 1} />
                  ))}
                </div>
              )}
              {layout === "cards" && (
                <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-3">
                  {items.map((s) => (
                    <ServiceCard key={s.slug} s={s} description />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="section border-t border-ink/10 bg-ivory text-ink">
        <div className="container-luxe">
          <SectionIntro tone="light" eyebrow="How We Work" title="Four steps, one team." />
          <Process className="mt-16" />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
