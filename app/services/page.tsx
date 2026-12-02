import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { EnquiryCta, Process } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, Rosette, SectionIntro } from "@/components/ui";
import type { Service } from "@/content/types";
import { getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Luxury and destination weddings, engagements, haldi and pre-wedding events, birthdays, private celebrations, corporate events, launches, entertainment and DJ nights by Grandlia Events.",
  path: "/services",
});

const num = (i: number, total: number) => `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

function Links({ s, light }: { s: Service; light?: boolean }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-6">
      <Link href={`/services/${s.slug}`} className={light ? "btn btn-gold rounded-full" : "btn btn-ink rounded-full"}>
        Discover <ArrowRight className="size-4" />
      </Link>
      <Link
        href={`/enquire?service=${s.slug}`}
        className={`link-line text-xs font-medium tracking-[0.24em] uppercase ${light ? "text-ivory" : "text-ink"}`}
      >
        Enquire
      </Link>
    </div>
  );
}

function Highlights({ s }: { s: Service }) {
  return (
    <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
      {s.highlights.map((h) => (
        <li key={h} className="flex items-start gap-3 border-t border-current/10 py-3.5 text-[0.95rem]">
          <Rosette className="mt-1 size-4 shrink-0 text-bronze" />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

/** Four editorial layouts, rotated so no two neighbouring services look alike. */
function ServiceBlock({ s, i, total }: { s: Service; i: number; total: number }) {
  const heading = (
    <>
      <span className="font-sans text-xs tracking-[0.24em] text-bronze">{num(i, total)}</span>
      <h2 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.4rem)]">
        <Link href={`/services/${s.slug}`} className="transition-colors hover:text-bronze">
          {s.title}
        </Link>
      </h2>
      <p className="mt-3 font-serif text-2xl text-bronze italic">{s.tagline}</p>
    </>
  );

  switch (i % 4) {
    case 0: // split
      return (
        <article id={s.slug} className="container-luxe grid scroll-mt-28 items-center gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <figure data-unveil className="relative aspect-[4/5] overflow-hidden lg:col-span-6">
            <Photo media={s.cover} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <IllustrativeTag media={s.cover} />
          </figure>
          <div className="lg:col-span-5 lg:col-start-8">
            {heading}
            <p className="mt-8 text-lg leading-relaxed text-stone">{s.description}</p>
            <Highlights s={s} />
            <Links s={s} />
          </div>
        </article>
      );
    case 1: // overlap
      return (
        <article id={s.slug} className="container-luxe relative scroll-mt-28 py-20 md:py-28">
          <figure data-unveil className="relative aspect-[4/3] overflow-hidden lg:ml-auto lg:w-[66%] lg:aspect-[16/10]">
            <Photo media={s.cover} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <IllustrativeTag media={s.cover} className="right-3 left-auto" />
          </figure>
          <div data-reveal className="relative -mt-16 bg-ivory p-8 shadow-[0_30px_80px_-40px_rgb(8_8_8/0.35)] md:mx-8 md:p-12 lg:absolute lg:top-1/2 lg:left-[max(1.25rem,4.5vw)] lg:mx-0 lg:mt-0 lg:w-[44%] lg:-translate-y-1/2">
            {heading}
            <p className="mt-6 leading-relaxed text-stone">{s.description}</p>
            <Links s={s} />
          </div>
        </article>
      );
    case 2: // full-bleed band
      return (
        <article id={s.slug} className="relative isolate flex min-h-[78svh] scroll-mt-28 items-end overflow-hidden bg-ink text-ivory">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Photo media={s.cover} fill sizes="100vw" data-parallax className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/10" />
          </div>
          <IllustrativeTag media={s.cover} className="top-5 right-5 bottom-auto left-auto" />
          <div className="container-luxe grid w-full gap-10 py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-sans text-xs tracking-[0.24em] text-gold">{num(i, total)}</span>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.4vw,5.2rem)]">
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold-light">
                  {s.title}
                </Link>
              </h2>
              <p className="mt-3 font-serif text-2xl text-gold-light italic">{s.tagline}</p>
            </div>
            <div className="self-end lg:col-span-5 lg:col-start-8">
              <p className="leading-relaxed text-ivory/80">{s.description}</p>
              <Links s={s} light />
            </div>
          </div>
        </article>
      );
    default: // diptych
      return (
        <article id={s.slug} className="container-luxe scroll-mt-28 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            {heading}
            <p className="mt-8 text-lg leading-relaxed text-stone">{s.description}</p>
          </div>
          <div className="mt-14 grid grid-cols-2 items-start gap-4 md:gap-8">
            {[s.cover, s.gallery[0]].filter(Boolean).map((m, k) => (
              <figure key={k} data-unveil className={`relative aspect-[4/5] overflow-hidden ${k === 1 ? "mt-12 md:mt-24" : ""}`}>
                <Photo media={m} fill sizes="(min-width: 768px) 45vw, 50vw" className="object-cover" />
                <IllustrativeTag media={m} />
              </figure>
            ))}
          </div>
          <div className="flex justify-center">
            <Links s={s} />
          </div>
        </article>
      );
  }
}

export default async function ServicesPage() {
  const services = await getServices();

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
        intro="From intimate dinners to multi-day weddings and brand launches, each Grandlia experience is designed from a blank page and delivered by one dedicated team."
      >
        <nav aria-label="Services" className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-ivory/10 pt-8">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="link-line text-xs tracking-[0.18em] text-ivory/70 uppercase hover:text-gold">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="bg-ivory text-ink">
        {services.map((s, i) => (
          <ServiceBlock key={s.slug} s={s} i={i} total={services.length} />
        ))}
      </section>

      <section className="section border-t border-ink/10 bg-ivory text-ink">
        <div className="container-luxe">
          <SectionIntro tone="light" eyebrow="How We Work" title="Four steps, one team." />
          <Process className="mt-16" />
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
