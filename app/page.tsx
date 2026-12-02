import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { ArticleCard, ArticleRow, ClientIndex, EnquiryCta, Testimonials } from "@/components/sections";
import { IllustrativeTag, Photo, Rosette, SectionIntro } from "@/components/ui";
import { media } from "@/content/media";
import { site } from "@/content/site";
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
  { media: media.engagementFloralWall, caption: "Evening receptions" },
  { media: media.specialFireworks, caption: "Grand finales" },
];

// Mosaic: a tall portrait beside a wide frame over two smaller ones. Rows have fixed heights on desktop so every edge aligns.
const showcase = [
  { media: media.specialLightTunnel, title: "Grand Arrivals", service: "special-experiences", className: "col-span-2 aspect-[4/5] sm:aspect-[16/11] lg:col-span-5 lg:row-span-2" },
  { media: media.haldiCanopy, title: "Colour & Ritual", service: "haldi-celebrations", className: "col-span-2 aspect-[16/10] lg:col-span-7" },
  { media: media.weddingFloralArch, title: "Floral Architecture", service: "luxury-weddings", className: "aspect-[4/5] sm:aspect-[4/3] lg:col-span-4", small: true },
  { media: media.corporateBallroom, title: "Brand Evenings", service: "corporate-events", className: "aspect-[4/5] sm:aspect-[4/3] lg:col-span-3", small: true },
];

const settings = [
  { title: "Heritage palaces", text: "Courtyards, colonnades and centuries of grandeur as a backdrop." },
  { title: "Beaches & backwaters", text: "Ceremonies at the water's edge, timed to the light." },
  { title: "Estates & gardens", text: "Long tables under the trees, lanterns after dark." },
  { title: "Around the world", text: "Wherever you choose, the same standard travels with you." },
];

const reasons = [
  { title: "One team, start to finish", text: "Design, production and hospitality under one accountable team: one conversation, one vision, no hand-offs to strangers." },
  { title: "Design with a point of view", text: "Every concept begins with your story, never a catalogue, so the result feels unmistakably yours." },
  { title: "Precision you never see", text: "Timelines, suppliers and contingencies are managed quietly in the background, so the day simply flows." },
  { title: "Discretion, always", text: "Many of our clients value privacy as much as beauty. Discretion is simply part of how we work." },
];

export default async function HomePage() {
  const [services, events, articles, clients] = await Promise.all([getServices(), getEvents(), getArticles(), getClientExperiences()]);
  const feature = events.find((e) => e.featured);
  const samples = events.filter((e) => !e.featured).slice(0, 2);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));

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
      <section className="relative isolate h-svh min-h-[40rem] overflow-hidden bg-ink">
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

        <div className="container-luxe flex h-full flex-col justify-end pb-24 md:pb-28">
          <p className="eyebrow animate-rise">{site.positioning}</p>
          <h1 className="display mt-6 text-[clamp(3.3rem,9.6vw,10.5rem)] leading-[0.86]">
            <span className="block animate-rise [animation-delay:150ms]">Extraordinary</span>
            <span className="block animate-rise pl-[10vw] [animation-delay:300ms]">Events.</span>
            <span className="gold-sheen mt-5 block animate-rise text-[clamp(1.7rem,3vw,3.2rem)] leading-tight italic [animation-delay:450ms]">Exceptional Experiences.</span>
          </h1>
          <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:600ms]">
            <Link href="/enquire" className="btn btn-gold rounded-full">
              Plan Your Event <ArrowRight className="size-4" />
            </Link>
            <Link href="/portfolio" className="btn btn-sweep rounded-full">
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0">
          <div className="container-luxe flex items-center justify-between gap-6 border-t border-ivory/10 py-5">
            <ol aria-hidden className="hidden gap-8 md:flex">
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
          <p data-reveal className="display mx-auto max-w-5xl text-center text-[clamp(2rem,4.3vw,4rem)] leading-[1.12]">
            We do not simply arrange events. We <em className="text-bronze">compose experiences</em>, where vision meets precision and every
            detail is designed to be <em className="text-bronze">felt</em>.
          </p>
          <div className="mt-24 grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Capped at the photo's native 480px width so it is never upscaled. */}
            <figure data-unveil className="mx-auto w-full max-w-[30rem] lg:col-span-5">
              <div className="arch relative aspect-[3/4] overflow-hidden bg-sand">
                <Photo media={media.unveilingGuests} fill quality={90} sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 text-center text-xs tracking-[0.24em] text-stone uppercase">The Grandlia unveiling</figcaption>
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-bronze">The House of Grandlia</p>
              <h2 className="display mt-6 text-[clamp(2.6rem,5vw,4.75rem)]">Celebrations as beautiful as your dream.</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
                <p>Grandlia is an event house for weddings, private celebrations and brand experiences, in India and around the world.</p>
                <p>
                  We bring design, production and hospitality together under one dedicated team, so every guest feels expected, every moment
                  unfolds as intended, and you are free to be fully present.
                </p>
              </div>
              <ul className="mt-10 grid grid-cols-3 divide-x divide-ink/15 border-y border-ink/15 text-center">
                {["Weddings", "Celebrations", "Brand Experiences"].map((x) => (
                  <li key={x} className="px-2 py-5 font-serif text-lg italic md:text-xl">
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="link-line mt-10 inline-flex items-center gap-3 text-xs font-medium tracking-[0.24em] uppercase">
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
              From floral architecture to nights that end in confetti, every Grandlia occasion is composed around a few unforgettable moments.
            </p>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-12 lg:grid-rows-[repeat(2,clamp(15rem,24vw,22rem))]">
            {showcase.map((t) => (
              <li key={t.title} data-reveal className={cn("relative lg:aspect-auto", t.className)}>
                <Link href={`/services/${t.service}`} className="group absolute inset-0 block overflow-hidden">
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
                      <span className={cn("eyebrow block", t.small && "max-sm:hidden")}>{labels[t.service]}</span>
                      <span className={cn("display mt-2 block", t.small ? "text-[clamp(1.4rem,2.1vw,2.1rem)]" : "text-[clamp(1.7rem,2.6vw,2.6rem)]")}>{t.title}</span>
                    </span>
                    <ArrowUpRight className={cn("size-6 shrink-0 text-gold transition-transform duration-500 group-hover:rotate-45", t.small && "max-sm:hidden")} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · Signature services: index with hover previews */}
      <section className="section bg-ink pt-0">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <SectionIntro
                eyebrow="Signature Services"
                title="Every occasion, its own world."
                lead="Whatever you are celebrating, it is designed from a blank page, around you."
              />
              <Link href="/services" className="btn btn-sweep mt-10 rounded-full">
                All Services
              </Link>
            </div>
          </div>
          <ol className="border-t border-ivory/10 lg:col-span-7 lg:col-start-6">
            {services.map((s, i) => (
              <li key={s.slug} data-reveal className="relative">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-ivory/10 py-6 md:grid-cols-[4rem_1fr_auto] md:py-7"
                >
                  <span className="font-sans text-xs tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative z-10 transition-transform duration-700 ease-luxe group-hover:translate-x-3">
                    <span className="display block text-[clamp(1.8rem,3vw,2.75rem)] transition-colors group-hover:text-gold-light">{s.title}</span>
                    <span className="mt-1 block text-sm text-mist md:text-base">{s.tagline}</span>
                  </span>
                  <span className="pointer-events-none absolute top-1/2 right-16 hidden aspect-[4/5] w-44 -translate-y-1/2 scale-90 overflow-hidden opacity-0 transition duration-700 ease-luxe group-hover:scale-100 group-hover:opacity-100 lg:block">
                    <Photo media={s.cover} alt="" fill sizes="11rem" placeholder="empty" className="object-cover" />
                  </span>
                  <ArrowUpRight className="size-6 text-gold transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Destination experiences */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <Photo media={media.destinationSunset} alt="" fill sizes="100vw" data-parallax className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/55 to-ink/5" />
        </div>
        <IllustrativeTag media={media.destinationSunset} className="right-5 left-auto" />
        <div className="container-luxe section">
          <div className="max-w-2xl">
            <p className="eyebrow">Destination Experiences</p>
            <h2 data-reveal className="display mt-6 text-[clamp(2.8rem,6vw,5.75rem)]">
              Wherever the story <em className="text-gold">is set.</em>
            </h2>
            <p className="lead mt-6 text-ivory/80">
              A palace courtyard, a beach at golden hour, a garden strung with lanterns. We design around the place, then carry every
              detail there with you.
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
          <Link href="/services/destination-weddings" className="btn btn-gold mt-12 rounded-full">
            Destination Weddings <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* 6 · Featured portfolio */}
      {feature && (
        <section className="section bg-charcoal">
          <div className="container-luxe">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionIntro eyebrow="Featured Work" title={feature.title} />
              <Link href="/portfolio" className="btn btn-sweep rounded-full">
                View Portfolio
              </Link>
            </div>
            <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Four of twelve columns keeps Grandlia's 480px photograph at or below its native size. */}
              <figure className="mx-auto w-full max-w-[30rem] lg:col-span-4">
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
                  <div data-unveil className="relative aspect-[3/4] overflow-hidden">
                    <Photo media={media.unveilingDrape} fill quality={90} sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" />
                  </div>
                  <p data-reveal className="font-serif text-[clamp(1.35rem,2.4vw,2.1rem)] leading-snug text-ivory/85 italic">
                    “One setting, one gesture, and nothing that did not need to be there.”
                  </p>
                </div>
                <div data-reveal>
                  <p className="lead max-w-2xl text-ivory/75">{feature.summary}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/10 pt-8">
                    {feature.details.map((d) => (
                      <div key={d.label}>
                        <dt className="eyebrow">{d.label}</dt>
                        <dd className="mt-1 font-serif text-xl text-ivory/90">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={`/portfolio/${feature.slug}`}
                    className="link-line mt-10 inline-flex items-center gap-3 text-xs font-medium tracking-[0.24em] text-gold uppercase"
                  >
                    View the story <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
            <ul className="mt-20 grid gap-6 md:grid-cols-2">
              {samples.map((e) => (
                <li key={e.slug} data-reveal>
                  <EventCard event={e} label={labels[e.service]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 7 · Selected clients & brand experiences */}
      {clients.length > 0 && (
        <section className="section bg-ivory text-ink">
          <div className="container-luxe">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <SectionIntro tone="light" eyebrow="Selected Clients & Brand Experiences" title="Brand moments, made to be remembered." className="lg:col-span-7" />
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-lg leading-relaxed text-stone">
                  Companies and brands Grandlia has organised events for, published once each client confirms.
                  {clients.some((c) => c.status === "sample") && " The entries shown are samples; no real brand is implied."}
                </p>
                <Link href="/clients" className="link-line mt-6 inline-flex items-center gap-3 text-xs font-medium tracking-[0.24em] uppercase">
                  All client experiences <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <div className="mt-16">
              <ClientIndex items={clients} labels={labels} />
            </div>
          </div>
        </section>
      )}

      {/* 8 · Brand philosophy */}
      <section className="section bg-ink">
        <div className="container-luxe">
          <SectionIntro
            align="center"
            eyebrow="Our Philosophy"
            title="The days that matter most deserve a team that treats them that way."
            className="max-w-4xl"
          />
          <ul className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal className="grid grid-cols-[3.5rem_1fr] border-t border-gold/25 pt-8">
                <span className="display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-3xl">{r.title}</h3>
                  <p className="mt-4 leading-relaxed text-mist">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-20 text-center font-serif text-2xl text-ivory/80 italic md:text-3xl">At home in India, ready for the world.</p>
        </div>
      </section>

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

      {/* 11 · Enquiry */}
      <EnquiryCta />
    </>
  );
}
