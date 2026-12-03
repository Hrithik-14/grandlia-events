import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { ArrowRight, ArrowUpRight, Phone } from "@/components/icons";
import { ArticleCard, ArticleRow } from "@/components/articles";
import { ClientIndex, ContactCta, Testimonials } from "@/components/sections";
import { IllustrativeTag, Photo, Rosette, SectionIntro } from "@/components/ui";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { site } from "@/content/site";
import type { EventGroup, Media } from "@/content/types";
import { getArticles, getClientExperiences, getEvents, getServices } from "@/lib/cms";
import { cn, jsonLd, pageMeta } from "@/lib/utils";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Luxury Event Management, India & Worldwide",
    description: `${site.description} ${site.promise}`,
    path: "/",
  }),
  title: { absolute: "Grandlia Events · Extraordinary Events, Exceptional Experiences" },
};

// Wide, high-resolution frames only: the hero fills the viewport at every size.
const slides = [
  { media: media.weddingStageKerala, caption: "Wedding stages" },
  { media: media.destinationVines, caption: "Destination dinners" },
  { media: media.djBooth, caption: "Live entertainment" },
  { media: media.specialFireworks, caption: "Grand finales" },
];

// Mosaic, one tile per service family: a wide frame and a tall portrait (right), two smaller frames below.
// Rows have fixed heights on desktop so every edge aligns. Tiles open the family on the services page.
const showcase: { media: Media; title: string; group: EventGroup; className: string; small?: boolean }[] = [
  { media: media.weddingFloralArch, title: "Weddings & Rituals", group: "weddings", className: "col-span-2 aspect-[16/10] lg:col-span-7" },
  { media: media.entertainmentStageLights, title: "Live Entertainment", group: "entertainment", className: "col-span-2 aspect-[4/5] sm:aspect-[16/11] lg:col-span-5 lg:row-span-2" },
  { media: media.corporateGala, title: "Brand Evenings", group: "corporate", className: "aspect-[4/5] sm:aspect-[4/3] lg:col-span-4", small: true },
  { media: media.birthdayTable, title: "Private Milestones", group: "celebrations", className: "aspect-[4/5] sm:aspect-[4/3] lg:col-span-3", small: true },
];

const formats = ["DJ nights & music parties", "Malayalam music shows & concerts", "Artist & celebrity performances", "Stage, sound & light production"];

const settings = [
  { title: "Heritage palaces", text: "Courtyards, colonnades and centuries of grandeur as a backdrop." },
  { title: "Beaches & backwaters", text: "Ceremonies at the water's edge, timed to the light." },
  { title: "Estates & gardens", text: "Long tables under the trees, lanterns after dark." },
  { title: "Around the world", text: "Wherever you choose, the same standard travels with you." },
];

export default async function HomePage() {
  const [services, events, articles, clients] = await Promise.all([getServices(), getEvents(), getArticles(), getClientExperiences()]);
  const feature = events.find((e) => e.featured);
  const samples = events.filter((e) => !e.featured).slice(0, 2);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const family = Object.fromEntries(eventGroups.map((g) => [g.id, g.label]));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          logo: `${site.url}/icon.png`,
          description: site.description,
          telephone: site.phones[0].display,
          areaServed: ["India", "Worldwide"],
          sameAs: [site.instagram.url],
        })}
      />

      {/* 1 · Cinematic hero */}
      {/* At least one screen tall, growing when the copy needs more (short phones), so it never runs under the navigation. */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10">
          {slides.map((s, i) => (
            <div key={s.caption} className="hero-slide absolute inset-0" style={{ animationDelay: `${i * 7 - 2}s` }}>
              <Photo
                media={s.media}
                alt={i === 0 ? s.media.alt : ""}
                fill
                preload={i === 0}
                fetchPriority={i === 0 ? undefined : "low"}
                placeholder={i === 0 ? undefined : "empty"}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/55" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_100%,rgb(8_8_8/0.75),transparent_60%)]" />
        </div>

        <div className="container-luxe flex flex-1 flex-col justify-end pt-32 pb-24 md:pb-28">
          <p className="eyebrow animate-rise">{site.positioning}</p>
          <h1 className="display mt-6 text-hero leading-[0.86]">
            <span className="block animate-rise [animation-delay:150ms]">Extraordinary</span>
            <span className="block animate-rise pl-[10vw] [animation-delay:300ms]">Events.</span>
            <span className="gold-sheen mt-5 block animate-rise text-[clamp(1.7rem,3vw,3.2rem)] leading-tight italic [animation-delay:450ms]">Exceptional Experiences.</span>
          </h1>
          <p className="lead mt-8 max-w-xl animate-rise text-ivory/80 [animation-delay:520ms]">
            Luxury weddings, live entertainment, brand experiences and private celebrations, designed and produced by one team across India and worldwide.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-4 gap-y-3 [animation-delay:600ms]">
            <Link href="/contact" className="btn btn-gold">
              Discuss Your Event <ArrowRight className="size-4" />
            </Link>
            <Link href="/services" className="btn btn-sweep">
              Explore Experiences
            </Link>
            <a href={site.phones[0].href} className="link-line ml-2 inline-flex items-center gap-2 py-2 text-xs font-medium tracking-[0.2em] text-ivory/85 uppercase">
              <Phone className="size-4 text-gold" /> {site.phones[0].display}
            </a>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <div className="container-luxe flex items-center justify-between gap-6 border-t border-ivory/10 py-5">
            {/* From lg only: at tablet widths the four captions pushed the "Illustrative imagery" disclosure off-screen. */}
            <ol aria-hidden className="hidden gap-8 lg:flex">
              {slides.map((s, i) => (
                <li key={s.caption} className="hero-caption w-40 text-[0.625rem] tracking-[0.22em] uppercase" style={{ animationDelay: `${i * 7 - 2}s` }}>
                  <span className="mb-3 block h-px bg-ivory/15">
                    <span className="hero-progress block h-px origin-left bg-gold" style={{ animationDelay: `${i * 7 - 2}s` }} />
                  </span>
                  {s.caption}
                </li>
              ))}
            </ol>
            <p className="text-[0.625rem] tracking-[0.22em] text-ivory/50 uppercase">Illustrative imagery</p>
          </div>
        </div>
      </section>

      {/* 2 · Brand introduction (Grandlia's own photography) */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <p data-reveal className="display mx-auto max-w-5xl text-center text-title-md leading-[1.12]">
            We do not simply arrange events. We <em className="text-bronze">compose experiences</em>, where vision meets precision and every
            detail is designed to be <em className="text-bronze">felt</em>.
          </p>
          <div className="mt-24 grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Capped at the photo's native 480px width so it is never upscaled. */}
            <figure data-unveil className="mx-auto w-full max-w-[480px] lg:col-span-5">
              <div className="arch relative aspect-[3/4] overflow-hidden bg-sand">
                <Photo media={media.unveilingGuests} fill quality={90} sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 text-center text-xs tracking-[0.24em] text-stone uppercase">The Grandlia unveiling</figcaption>
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-bronze">The House of Grandlia</p>
              <h2 className="display mt-6 text-title-lg">Celebrations as beautiful as your dream.</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
                <p>Grandlia is an event house for weddings, live entertainment, brand experiences and private celebrations, in India and around the world.</p>
                <p>
                  We bring design, production and hospitality together under one dedicated team, so every guest feels expected, every moment
                  unfolds as intended, and you are free to be fully present.
                </p>
              </div>
              <Link href="/about" className="link-line link-cta mt-10">
                Discover our story <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Editorial event showcase */}
      <section className="section bg-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <SectionIntro eyebrow="A World of Occasions" title="Designed to be remembered." className="lg:col-span-7" />
            <p className="lead text-ivory/70 lg:col-span-4 lg:col-start-9">
              Wedding stages and concert nights, brand reveals and private milestones: four families of events, one standard of care.
            </p>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-12 lg:grid-rows-[repeat(2,clamp(15rem,24vw,22rem))]">
            {showcase.map((t) => (
              <li key={t.title} data-reveal className={cn("relative lg:aspect-auto", t.className)}>
                <Link href={`/services#${t.group}`} className="group absolute inset-0 block overflow-hidden">
                  <Photo
                    media={t.media}
                    fill
                    sizes={t.small ? "(min-width: 1024px) 30vw, 50vw" : "(min-width: 1024px) 55vw, 100vw"}
                    className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent" />
                  <IllustrativeTag media={t.media} className="top-3 right-3 bottom-auto left-auto" />
                  <span className={cn("absolute inset-x-0 bottom-0 flex items-end justify-between gap-3", t.small ? "p-4 md:p-6" : "p-5 md:p-7")}>
                    <span>
                      <span className={cn("eyebrow block", t.small && "max-sm:hidden")}>{family[t.group]}</span>
                      <span className={cn("display mt-2 block", t.small ? "text-title-xs" : "text-title-sm")}>{t.title}</span>
                    </span>
                    <ArrowUpRight className={cn("size-6 shrink-0 text-gold transition-transform duration-500 group-hover:rotate-45", t.small && "max-sm:hidden")} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · Wedding experiences: luxury and destination weddings over a full-bleed photograph */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Photo media={media.destinationSunset} alt="" fill sizes="100vw" data-parallax className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/55 to-ink/5" />
        </div>
        <IllustrativeTag media={media.destinationSunset} className="right-5 left-auto" />
        <div className="container-luxe section">
          <div className="max-w-2xl">
            <p className="eyebrow">Wedding Experiences</p>
            <h2 data-reveal className="display mt-6 text-title-xl">
              Weddings, wherever the story <em className="text-gold">is set.</em>
            </h2>
            <p className="lead mt-6 text-ivory/80">
              Luxury weddings at home and destination weddings abroad, with every ritual from the engagement to the haldi. A palace courtyard,
              a beach at golden hour, a garden strung with lanterns: we design around the place, then carry every detail there with you.
            </p>
          </div>
          <ul className="mt-16 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
            {settings.map((d) => (
              <li key={d.title} data-reveal className="bg-ink/70 p-7 backdrop-blur-sm">
                <Rosette className="size-6 text-gold" />
                <h3 className="display mt-5 text-3xl">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/services/luxury-weddings" className="btn btn-gold">
              Luxury Weddings <ArrowRight className="size-4" />
            </Link>
            <Link href="/services/destination-weddings" className="btn btn-sweep">
              Destination Weddings
            </Link>
          </div>
        </div>
      </section>

      {/* 5 · Entertainment & live experiences: an editorial split on sand, so it reads apart from the wedding band above */}
      <section className="section bg-sand text-ink">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-bronze">Entertainment &amp; Live Experiences</p>
            <h2 data-reveal className="display mt-6 text-title-lg">
              Nights built for <em className="text-bronze">the crowd.</em>
            </h2>
            <p className="lead mt-6 text-stone">
              DJ nights, music festivals, concerts and artist performances, produced with the same care as a ceremony: stage, sound,
              light and crowd flow designed as one show.
            </p>
            <ul className="mt-10 border-t border-ink/15">
              {formats.map((f) => (
                <li key={f} data-reveal className="flex items-center justify-between gap-6 border-b border-ink/15 py-4">
                  <span className="font-serif text-xl md:text-2xl">{f}</span>
                  <Rosette className="size-4 shrink-0 text-bronze" />
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/services/entertainment-events" className="btn btn-ink">
                Entertainment Events <ArrowRight className="size-4" />
              </Link>
              <Link href="/services/dj-nights" className="link-line link-cta">
                DJ Nights <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          {/* A tall frame with a smaller landscape set over its lower corner (beside it on phones). */}
          <div className="relative lg:col-span-6 lg:col-start-7 lg:pb-16">
            <figure data-unveil className="relative aspect-[4/5] overflow-hidden lg:ml-auto lg:w-[86%]">
              <Photo media={media.entertainmentCrowd} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
              <IllustrativeTag media={media.entertainmentCrowd} className="top-3 right-3 bottom-auto left-auto" />
            </figure>
            <figure data-reveal className="relative -mt-20 ml-auto aspect-[4/3] w-3/5 overflow-hidden border-6 border-sand sm:-mt-28 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:ml-0 lg:w-1/2">
              <Photo media={media.djDancefloor} fill sizes="(min-width: 1024px) 24vw, 60vw" className="object-cover" />
              <IllustrativeTag media={media.djDancefloor} />
            </figure>
          </div>
        </div>
      </section>

      {/* 6 · Previous events: Grandlia's own unveiling first, then two portfolio entries; captions kept minimal */}
      {feature && (
        <section className="section bg-charcoal">
          <div className="container-luxe">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionIntro eyebrow="Previous Events" title={feature.title} />
              <Link href="/portfolio" className="btn btn-sweep">
                View Portfolio
              </Link>
            </div>
            <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Four of twelve columns keeps Grandlia's 480px photograph at or below its native size. */}
              <figure className="mx-auto w-full max-w-[480px] lg:col-span-4">
                <Link href={`/portfolio/${feature.slug}`} data-unveil className="group relative block aspect-[3/4] overflow-hidden" aria-label={`View ${feature.title}`}>
                  <Photo
                    media={media.unveilingMoment}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
                  />
                </Link>
                <figcaption className="mt-4 text-[0.625rem] tracking-[0.22em] text-mist uppercase">Grandlia&rsquo;s own photography</figcaption>
              </figure>
              <div className="flex flex-col justify-between gap-12 lg:col-span-8">
                <div className="grid grid-cols-2 items-end gap-6 md:gap-10">
                  {/* px cap: on large screens the column outgrows the 480px original. */}
                  <div data-unveil className="relative aspect-[3/4] w-full max-w-[480px] overflow-hidden">
                    <Photo media={media.unveilingVenue} fill quality={90} sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" />
                  </div>
                  <p data-reveal className="font-serif text-title-xs leading-snug text-ivory/85 italic">
                    “One setting, one gesture, and nothing that did not need to be there.”
                  </p>
                </div>
                <div data-reveal>
                  <p className="lead max-w-2xl border-t border-ivory/10 pt-8 text-ivory/75">{feature.summary}</p>
                  <Link
                    href={`/portfolio/${feature.slug}`}
                    className="link-line link-cta mt-10 text-gold"
                  >
                    View the story <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
            <ul className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {samples.map((e) => (
                <li key={e.slug} data-reveal>
                  <EventCard event={e} label={labels[e.service]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 7 · Services overview: the four families as an aligned 2×2 index (imagery lives in the mosaic above) */}
      <section className="section bg-ink">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <SectionIntro
                eyebrow="Signature Services"
                title="One team for every occasion."
                lead="Twelve services in four families, each designed from a blank page, around you."
              />
              <Link href="/services" className="btn btn-sweep mt-10">
                Explore All Services
              </Link>
            </div>
          </div>
          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:col-span-8">
            {eventGroups.map((g) => (
              <div key={g.id} data-reveal>
                <h3 className="eyebrow flex items-baseline justify-between border-b border-gold/30 pb-4">
                  {g.label}
                  <span className="font-serif text-base tracking-normal text-mist normal-case italic">{services.filter((s) => s.group === g.id).length}</span>
                </h3>
                <ul>
                  {services
                    .filter((s) => s.group === g.id)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 border-b border-ivory/10 py-5">
                          <span className="transition-transform duration-700 ease-luxe group-hover:translate-x-2">
                            <span className="display block text-title-xs transition-colors group-hover:text-gold-light">{s.title}</span>
                            <span className="mt-1.5 block text-sm text-mist">{s.tagline}</span>
                          </span>
                          <ArrowUpRight className="size-5 shrink-0 text-gold transition-transform duration-500 group-hover:rotate-45" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7b · Grandlia Rentals: a small pointer to the separate rentals journey (opens in a new tab, like the navigation). */}
      <section aria-labelledby="rentals-promo" className="bg-ivory text-ink">
        <div className="container-luxe grid items-center gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-20">
          <div className="relative aspect-[3/2] overflow-hidden bg-sand md:col-span-5">
            <Photo media={media.privateCandelabra} fill sizes="(min-width: 1920px) 30vw, (min-width: 768px) 40vw, 100vw" className="object-cover" />
            <IllustrativeTag media={media.privateCandelabra} />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow text-bronze">{site.rentals.name}</p>
            <h2 id="rentals-promo" className="display mt-5 text-title-md">
              Every detail, <em className="text-bronze">beautifully arranged.</em>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-stone">
              {site.rentals.line} Stages, furniture, décor and lighting for your own celebration, chosen with the same eye.
            </p>
            <a href={site.rentals.url} target="_blank" rel="noopener noreferrer" className="btn btn-line-ink mt-8 rounded-full">
              Visit {site.rentals.name} <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8 · Selected clients: appears only once Grandlia confirms a real client (no dedicated page, no samples). */}
      {clients.length > 0 && (
        <section className="section bg-ivory text-ink">
          <div className="container-luxe">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <SectionIntro tone="light" eyebrow="Selected Clients & Brand Experiences" title="Brand moments, made to be remembered." className="lg:col-span-7" />
              <p className="text-lg leading-relaxed text-stone lg:col-span-4 lg:col-start-9">Companies and brands Grandlia has organised events for, published with each client&rsquo;s approval.</p>
            </div>
            <div className="mt-16">
              <ClientIndex items={clients} labels={labels} />
            </div>
          </div>
        </section>
      )}

      {/* 9 · Testimonials */}
      <Testimonials />

      {/* 10 · Journal */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionIntro tone="light" eyebrow="The Journal" title="Notes on celebration." />
            <Link href="/journal" className="btn btn-line-ink rounded-full">
              All Stories
            </Link>
          </div>
          {/* One lead story with its photograph, two more as an editorial index. */}
          <div className="mt-16 grid gap-12 md:grid-cols-12 lg:gap-16">
            {articles[0] && <ArticleCard article={articles[0]} className="md:col-span-5" />}
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              {articles.slice(1, 3).map((a) => (
                <ArticleRow key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11 · Contact */}
      <ContactCta />
    </>
  );
}
