import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/event-card";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { ContactCta } from "@/components/sections";
import { Breadcrumbs, IllustrativeTag, Photo, Rosette } from "@/components/ui";
import { eventGroups } from "@/content/services";
import type { Service } from "@/content/types";
import { contactHref, site } from "@/content/site";
import { getEvents, getService, getServices } from "@/lib/cms";
import { cn, isLowRes, jsonLd, pageMeta } from "@/lib/utils";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  return pageMeta({ title: service.title, description: `${service.tagline} ${service.description}`, path: `/services/${slug}`, ownImage: true });
}

type Props = { s: Service; count: string };

const roman = ["I", "II", "III"];
const crumbs = (s: Service) => [
  { href: "/services", label: "Services" },
  { href: `/services/${s.slug}`, label: s.title },
];

function DiscussButton({ s, className }: { s: Service; className?: string }) {
  return (
    <Link href={contactHref(s.slug)} className={cn("btn btn-gold rounded-full", className)}>
      Discuss Your Event <ArrowRight className="size-4" />
    </Link>
  );
}

/* ── Four openings, chosen per service in content/services.ts ─────────────── */

/** Full-bleed photograph, title anchored bottom-left. Needs a wide, high-resolution cover. */
function CinematicHero({ s, count }: Props) {
  return (
    <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <Photo media={s.cover} fill preload sizes="100vw" className="animate-settle object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-ink/30" />
      </div>
      <IllustrativeTag media={s.cover} className="top-28 right-5 bottom-auto left-auto md:right-8" />
      <div className="container-luxe w-full pt-40 pb-16 md:pb-24">
        <Breadcrumbs items={crumbs(s)} className="animate-fade" />
        <p className="eyebrow mt-10 animate-rise">{count}</p>
        <h1 className="display mt-5 max-w-5xl animate-rise text-display-1 [animation-delay:120ms]">{s.title}</h1>
        <div className="mt-6 flex animate-rise flex-wrap items-center gap-x-10 gap-y-6 [animation-delay:240ms]">
          <p className="font-serif text-title-xs text-gold-light italic">{s.tagline}</p>
          <DiscussButton s={s} />
        </div>
      </div>
    </section>
  );
}

/** Text on the left, a full-height photograph bleeding off the right edge. Suits portrait covers. */
function SplitHero({ s, count }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink lg:min-h-svh">
      <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
        <Photo media={s.cover} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="animate-settle object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent lg:bg-linear-to-r lg:from-ink/50 lg:via-transparent" />
        <IllustrativeTag media={s.cover} className="top-auto right-4 bottom-4 left-auto lg:top-28 lg:right-6 lg:bottom-auto" />
      </div>
      <div className="container-luxe lg:flex lg:min-h-svh lg:items-end">
        <div className="pt-10 pb-16 lg:w-1/2 lg:pt-44 lg:pr-16 lg:pb-24">
          <Breadcrumbs items={crumbs(s)} className="animate-fade" />
          <p className="eyebrow mt-10 animate-rise">{count}</p>
          {/* Half-width column: the statement size keeps long single words ("Entertainment") inside it at every width. */}
          <h1 className="display mt-5 animate-rise text-title-xl [animation-delay:120ms]">{s.title}</h1>
          <p className="mt-6 animate-rise font-serif text-title-xs text-gold-light italic [animation-delay:240ms]">{s.tagline}</p>
          <p className="lead mt-6 max-w-lg animate-rise text-ivory/70 [animation-delay:320ms]">{s.idealFor}</p>
          <DiscussButton s={s} className="mt-10 animate-rise [animation-delay:400ms]" />
        </div>
      </div>
    </section>
  );
}

/** Centred composition: the photograph in the brand's arch, the title rising over its base. */
function ArchHero({ s, count }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-20 text-center md:pt-40 md:pb-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_50%_38%,rgb(198_166_107/0.16),transparent_70%)]" />
      <div className="container-luxe">
        <Breadcrumbs items={crumbs(s)} className="animate-fade [&_ol]:justify-center" />
        {/* px, not rem, for a small original (Grandlia's own 480px photographs): rem grows on large screens. */}
        <div className={cn("relative mx-auto mt-12 w-full max-w-[19rem] animate-fade sm:max-w-sm", isLowRes(s.cover) ? "lg:max-w-[400px]" : "lg:max-w-[25rem]")}>
          <span aria-hidden className="arch absolute -inset-3 border border-gold/30 md:-inset-4" />
          <div className="arch relative aspect-[3/4] overflow-hidden">
            <Photo media={s.cover} fill preload quality={90} sizes="(min-width: 1920px) 21vw, (min-width: 1024px) 25rem, 80vw" className="animate-settle object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink from-10% via-ink/40 via-35% to-transparent to-65%" />
          </div>
        </div>
        <div className="relative -mt-20 md:-mt-28">
          <p className="eyebrow animate-rise">{count}</p>
          <h1 className="display mx-auto mt-5 max-w-5xl animate-rise text-display-1 [animation-delay:120ms]">{s.title}</h1>
          <p className="mt-6 animate-rise font-serif text-title-xs text-gold-light italic [animation-delay:240ms]">{s.tagline}</p>
          <DiscussButton s={s} className="mt-10 animate-rise [animation-delay:320ms]" />
          <p className="mt-8 text-[0.625rem] tracking-[0.22em] text-ivory/50 uppercase">
            {s.cover.origin === "illustrative" ? "Illustrative imagery" : "Grandlia’s own photography"}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Type-led: an oversized title, then a full-width panoramic band. Needs a wide cover. */
function EditorialHero({ s, count }: Props) {
  return (
    <section className="bg-ink pt-36 md:pt-44">
      <div className="container-luxe">
        <Breadcrumbs items={crumbs(s)} className="animate-fade" />
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="display animate-rise text-display-1 leading-[0.88] lg:col-span-8">{s.title}</h1>
          <div className="animate-rise [animation-delay:200ms] lg:col-span-4 lg:pb-3">
            <p className="eyebrow">{count}</p>
            <p className="mt-4 font-serif text-title-xs leading-snug text-gold-light italic">{s.tagline}</p>
            <Link href={contactHref(s.slug)} className="link-line link-cta mt-6">
              Discuss Your Event <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
      <div className="relative mt-14 aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:mt-20 lg:aspect-[21/9]">
        <Photo media={s.cover} fill preload sizes="100vw" className="animate-settle object-cover" />
        <IllustrativeTag media={s.cover} className="right-5 left-auto" />
      </div>
    </section>
  );
}

/* ── Four ways to tell the signature moments ──────────────────────────────── */

const MomentsTitle = ({ light, center }: { light?: boolean; center?: boolean }) => (
  <div className={cn(center && "text-center")}>
    <p className={cn("eyebrow", light && "text-bronze")}>Signature Moments</p>
    <h2 className="display mt-6 text-title-md">How it comes to life.</h2>
  </div>
);

/** Two staggered frames beside a numbered list, on ink. */
function PairMoments({ s }: { s: Service }) {
  return (
    <section className="section bg-ink">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
        <div className="grid grid-cols-2 items-start gap-4 md:gap-6 lg:col-span-7">
          {s.gallery.slice(0, 2).map((m, i) => (
            <figure key={m.file ?? i} data-unveil className={cn("relative aspect-[3/4] overflow-hidden", i === 1 && "mt-16 md:mt-28")}>
              <Photo media={m} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
              <IllustrativeTag media={m} />
            </figure>
          ))}
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <MomentsTitle />
          <ol className="mt-12 space-y-10">
            {s.moments.map((mo, i) => (
              <li key={mo.title} data-reveal className="grid grid-cols-[3rem_1fr] border-t border-gold/20 pt-6">
                <span className="font-serif text-3xl text-gold italic">{roman[i]}</span>
                <div>
                  <h3 className="display text-3xl">{mo.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{mo.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Three illustrated cards, the middle one dropped for rhythm. */
function TriptychMoments({ s }: { s: Service }) {
  return (
    <section className="section bg-ink">
      <div className="container-luxe">
        <MomentsTitle />
        <ol className="mt-16 grid gap-14 md:grid-cols-3 md:gap-6 lg:gap-10">
          {s.moments.map((mo, i) => {
            const m = s.gallery[i] ?? s.cover;
            return (
              <li key={mo.title} data-reveal className={cn(i === 1 && "md:mt-20")}>
                <figure className="relative aspect-[3/4] overflow-hidden">
                  <Photo media={m} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  <IllustrativeTag media={m} />
                </figure>
                <p className="mt-7 font-serif text-2xl text-gold italic">{roman[i]}</p>
                <h3 className="display mt-2 text-3xl md:text-4xl">{mo.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{mo.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Alternating arch-framed rows on sand, closing on a centred final moment. */
function RowMoments({ s }: { s: Service }) {
  const [first, second, last] = s.moments;
  const rows = [first, second].filter(Boolean);
  return (
    <section className="section bg-sand text-ink">
      <div className="container-luxe">
        <MomentsTitle light center />
        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {rows.map((mo, i) => {
            const m = s.gallery[i];
            return (
              <div key={mo.title} className="grid items-center gap-10 md:grid-cols-12">
                {m && (
                  <figure
                    data-unveil
                    className={cn(
                      "arch relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden md:col-span-5 md:row-start-1 lg:col-span-4",
                      isLowRes(m) ? "md:max-w-[480px]" : "md:max-w-none",
                      i === 0 ? "lg:col-start-2" : "md:col-start-8 lg:col-start-8",
                    )}
                  >
                    <Photo media={m} fill sizes="(min-width: 768px) 33vw, 90vw" className="object-cover" />
                    <IllustrativeTag media={m} />
                  </figure>
                )}
                <div data-reveal className={cn("md:col-span-6 md:row-start-1", i === 0 ? "md:col-start-7" : "md:col-start-1 lg:col-start-2")}>
                  <span className="font-serif text-3xl text-bronze italic">{roman[i]}</span>
                  <h3 className="display mt-3 text-title-md">{mo.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-stone">{mo.text}</p>
                </div>
              </div>
            );
          })}
          {last && (
            <div data-reveal className="mx-auto max-w-2xl border-t border-ink/15 pt-14 text-center">
              <Rosette className="mx-auto size-9 text-bronze" />
              <p className="mt-6 font-serif text-3xl text-bronze italic">III</p>
              <h3 className="display mt-3 text-title-md">{last.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-stone">{last.text}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** A sticky photograph beside oversized numerals. */
function EditorialMoments({ s }: { s: Service }) {
  const [m, second] = s.gallery;
  return (
    <section className="section bg-ink">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          {m && (
            <figure data-unveil className="relative aspect-[4/5] overflow-hidden lg:sticky lg:top-32">
              <Photo media={m} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
              <IllustrativeTag media={m} />
            </figure>
          )}
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <MomentsTitle />
          <ol className="mt-12">
            {s.moments.map((mo, i) => (
              <li key={mo.title} data-reveal className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-ivory/10 py-10 md:grid-cols-[6.5rem_1fr]">
                <span className="display text-6xl text-gold/80 md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-3xl md:text-4xl">{mo.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{mo.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {second && (
            <figure data-unveil className="relative mt-4 aspect-[16/10] overflow-hidden">
              <Photo media={second} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              <IllustrativeTag media={second} />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

const layouts = {
  cinematic: [CinematicHero, PairMoments],
  split: [SplitHero, TriptychMoments],
  arch: [ArchHero, RowMoments],
  editorial: [EditorialHero, EditorialMoments],
} as const;

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [services, events] = await Promise.all([getServices(), getEvents()]);
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  if (!service) notFound();

  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  // Same service first, then same family, then anything, so there are always two stories.
  const related = [
    ...events.filter((e) => e.service === slug),
    ...events.filter((e) => e.service !== slug && e.group === service.group),
    ...events.filter((e) => e.group !== service.group),
  ].slice(0, 2);
  const siblings = services.filter((s) => s.group === service.group && s.slug !== slug);
  const family = eventGroups.find((g) => g.id === service.group)?.label ?? "";
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];
  const count = `Service ${String(index + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
  const [Hero, Moments] = layouts[service.layout];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          serviceType: service.title,
          areaServed: ["India", "Worldwide"],
          provider: { "@type": "Organization", name: site.name, url: site.url },
          url: `${site.url}/services/${slug}`,
        })}
      />

      <Hero s={service} count={count} />

      {/* Introduction */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Rosette data-reveal className="size-9 text-bronze" />
            <p data-reveal className="display mt-8 text-title-md leading-tight">
              {service.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <h2 className="eyebrow text-bronze">What we take care of</h2>
            <ul className="mt-6 border-t border-ink/10">
              {service.highlights.map((h) => (
                <li key={h} data-reveal className="flex items-start gap-3 border-b border-ink/10 py-4">
                  <Rosette className="mt-1 size-4 shrink-0 text-bronze" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-stone">
              <span className="eyebrow mr-3 text-bronze">Ideal for</span>
              {service.idealFor}
            </p>
          </div>
        </div>
      </section>

      <Moments s={service} />

      {/* Related work */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bronze">From the Portfolio</p>
              <h2 className="display mt-5 text-title-md">Related stories</h2>
            </div>
            <Link href="/portfolio" className="btn btn-line-ink rounded-full">
              View Portfolio
            </Link>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} label={labels[e.service]} tone="light" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related services: the rest of this family, as a typographic row (the page is already rich in imagery) */}
      {siblings.length > 0 && (
        <section aria-labelledby="related-services" className="border-t border-ink/10 bg-ivory py-16 text-ink md:py-20">
          <div className="container-luxe grid gap-6 lg:grid-cols-12 lg:items-baseline">
            <h2 id="related-services" className="eyebrow text-bronze lg:col-span-3">
              More in {family}
            </h2>
            <ul className="flex flex-wrap gap-x-10 gap-y-3 lg:col-span-9">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="tap group inline-flex items-baseline gap-3">
                    <span className="display text-title-xs transition-colors group-hover:text-bronze">{s.title}</span>
                    <ArrowUpRight className="size-4 text-bronze transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Previous / next service */}
      <nav aria-label="More services" className="grid border-t border-ink/10 bg-ivory text-ink md:grid-cols-2">
        {[
          { s: prev, label: "Previous service" },
          { s: next, label: "Next service" },
        ].map(({ s, label }, i) => (
          <Link
            key={label}
            href={`/services/${s.slug}`}
            className={cn("group relative isolate flex min-h-64 flex-col justify-end overflow-hidden p-8 md:p-12", i === 1 && "md:items-end md:text-right")}
          >
            {/* Hover backdrop at half the screen width: only from photographs large enough to fill it. */}
            {!isLowRes(s.cover) && (
              <Photo
                media={s.cover}
                alt=""
                fill
                sizes="50vw"
                placeholder="empty"
                className="-z-10 object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            )}
            <span aria-hidden className="absolute inset-0 -z-10 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/55 group-focus-visible:bg-ink/55" />
            <span className="eyebrow text-bronze transition-colors group-hover:text-gold group-focus-visible:text-gold">{label}</span>
            <span className="display mt-3 text-title-md transition-colors group-hover:text-ivory group-focus-visible:text-ivory">
              {s.title}
            </span>
          </Link>
        ))}
      </nav>

      <ContactCta title="Your occasion, imagined with Grandlia." service={slug} />
    </>
  );
}
