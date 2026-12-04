import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, WhatsApp } from "@/components/icons";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { BrandShowcase, ContactCta } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, SampleBadge } from "@/components/ui";
import { VideoCard } from "@/components/video";
import { portfolioCategories } from "@/content/services";
import { whatsappHref } from "@/content/site";
import type { Testimonial } from "@/content/types";
import { getClientBrands, getEvents, getServices, getTestimonials } from "@/lib/cms";
import { cn, formatDuration, pageMeta } from "@/lib/utils";

export async function generateMetadata() {
  const [items, brands] = await Promise.all([getTestimonials(), getClientBrands()]);
  // Name only the sections the page actually shows (brands and films appear once verified ones exist).
  const shown = [brands.length > 0 && "Client brands", items.some((t) => t.video) && "video testimonials", "written reviews"].filter(Boolean).join(", ");
  return pageMeta({
    title: "Testimonials",
    description: `${shown.charAt(0).toUpperCase() + shown.slice(1)} from people who celebrated with Grandlia Events, with the events behind them.`,
    path: "/testimonials",
    // Only sample reviews so far: keep the page out of search results until verified testimonials are published.
    noIndex: items.every((t) => t.demo),
  });
}

/** Development-only notice above a section that shows sample entries in place of verified content. */
function PreviewNote({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cn("mt-8 max-w-2xl border-l-2 pl-5 text-sm leading-relaxed", light ? "border-bronze/50 text-stone" : "border-gold/50 text-mist")}>
      <span className="font-medium tracking-[0.18em] uppercase">Internal preview · </span>
      {children}
    </p>
  );
}

/** Name and designation (once confirmed), event category and brand or event, and the sample label where it applies. */
function Attribution({ t, light }: { t: Testimonial; light?: boolean }) {
  return (
    <figcaption className={cn("flex items-center gap-4 border-t pt-6", light ? "border-ink/10" : "border-ivory/10")}>
      {t.photo && <Photo media={t.photo} alt="" width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" />}
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-[0.24em] uppercase">
          {t.name}
          {t.role && <span className={cn("font-normal tracking-normal normal-case", light ? "text-stone" : "text-mist")}>, {t.role}</span>}
        </p>
        <p className={cn("mt-1.5 text-sm", light ? "text-stone" : "text-mist")}>
          {t.context}
          {t.event && ` · ${t.event}`}
        </p>
        {t.demo && <SampleBadge className={cn("mt-3", light ? "text-stone" : "text-mist")}>{t.video ? "Layout preview · not a testimonial" : "Sample review"}</SampleBadge>}
      </div>
    </figcaption>
  );
}

export default async function TestimonialsPage() {
  const [items, brands, events, services] = await Promise.all([getTestimonials(), getClientBrands(), getEvents(), getServices()]);
  const videos = items.filter((t) => t.video);
  const written = items.filter((t) => !t.video);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        crumbs={[{ href: "/testimonials", label: "Testimonials" }]}
        title={
          <>
            In their <em className="text-gold">words.</em>
          </>
        }
        intro="Our clients' words, and the events behind them. Every testimonial is published only with the client's permission."
      />

      {/* 1 · Client brands: verified only in production (getClientBrands); the section is absent until the first brand is confirmed. */}
      {brands.length > 0 && (
        <section aria-labelledby="brands-title" className="section bg-ivory text-ink">
          <div className="container-luxe">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow text-bronze">Clients &amp; Brand Experiences</p>
                <h2 id="brands-title" className="display mt-6 text-title-lg">
                  Brands we have celebrated with.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-stone lg:col-span-4 lg:col-start-9">
                Grandlia creates and manages events for brands, businesses and organisations: openings and launches, conferences, galas
                and celebrations. Each is shown with the brand&rsquo;s approval.
              </p>
            </div>
            {brands.some((b) => b.status === "sample") && (
              <PreviewNote light>
                Shown only in development. The brand names are placeholders for reviewing the layout: Grandlia has not confirmed events with
                these brands, and the events, categories and photographs are samples. On the live site this section stays hidden until
                Grandlia confirms a client and the brand approves publication.
              </PreviewNote>
            )}
            <div className="mt-14 md:mt-16">
              <BrandShowcase items={brands} labels={labels} />
            </div>
          </div>
        </section>
      )}

      {/* 2 · Video testimonials: poster cards; a film plays in a full-screen viewer and downloads only when played. */}
      {videos.length > 0 && (
        <section aria-labelledby="films-title" className="section bg-ink">
          <div className="container-luxe">
            <p className="eyebrow">Video Testimonials</p>
            <h2 id="films-title" className="display mt-6 text-title-lg">
              In their own voice.
            </h2>
            {videos.some((t) => t.demo) && (
              <PreviewNote>
                Layout previews with illustrative footage, shown only in development. No client film exists yet; the name, designation and
                brand are field labels. A film appears on the live site once its client approves it.
              </PreviewNote>
            )}
            {/* One film spans a comfortable width; two sit side by side; three or more form a row of three. */}
            <ul className={cn("mt-14 grid gap-x-8 gap-y-14", videos.length === 1 ? "max-w-4xl" : videos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3")}>
              {videos.map((t) => (
                <li key={t.id}>
                  <figure className="flex h-full flex-col">
                    <div className="relative aspect-video overflow-hidden bg-charcoal">
                      <VideoCard
                        src={t.video!.src}
                        title={t.video!.title}
                        duration={formatDuration(t.video!.duration)}
                        poster={
                          <Photo
                            media={t.video!.poster}
                            alt=""
                            fill
                            sizes="(min-width: 1920px) 25vw, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                            className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-[1.04]"
                          />
                        }
                      />
                      <IllustrativeTag media={t.video!.poster} className="top-3 bottom-auto left-3" />
                    </div>
                    <blockquote className="mt-7 mb-8 flex-1 font-serif text-xl leading-snug text-ivory/90 italic">{t.quote}</blockquote>
                    <Attribution t={t} />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 3 · Written reviews: editorial cards of equal height */}
      {written.length > 0 && (
        <section aria-labelledby="reviews-title" className="section bg-ivory text-ink">
          <div className="container-luxe">
            <p className="eyebrow text-bronze">Written Reviews</p>
            <h2 id="reviews-title" className="display mt-6 text-title-lg">
              What our clients remember.
            </h2>
            {written.some((t) => t.demo) && (
              <p className="mt-8 max-w-2xl border-l-2 border-bronze/50 pl-5 text-sm leading-relaxed text-stone">
                The reviews below are samples written to demonstrate this page. They are not real client testimonials and will be replaced by verified reviews before
                launch.
              </p>
            )}
            <ul className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {written.map((t) => (
                <li key={t.id} data-reveal>
                  <figure className="flex h-full flex-col bg-sand/55 p-8 md:p-10">
                    <span aria-hidden className="font-serif text-7xl leading-[0.6] text-bronze/45 select-none">
                      &ldquo;
                    </span>
                    <blockquote className="mt-6 mb-10 flex-1 font-serif text-title-xs leading-snug italic">{t.quote}</blockquote>
                    <Attribution t={t} light />
                  </figure>
                </li>
              ))}
            </ul>
            {/* Invite genuine feedback rather than inventing it. */}
            <div className="mt-20 flex flex-col gap-6 border-t border-ink/12 pt-10 md:flex-row md:items-center md:justify-between">
              <p className="font-serif text-2xl leading-snug md:text-3xl">
                Celebrated with Grandlia? <em className="text-bronze">We would be honoured to hear how it felt.</em>
              </p>
              <a
                href={whatsappHref("Hello Grandlia, I would like to share feedback about my event.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line-ink shrink-0 self-start md:self-auto"
              >
                <WhatsApp className="size-4" /> Share your experience
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 4 · Previous events: the portfolio's own data and filter, as an even grid */}
      <section aria-labelledby="events-title" className="section bg-sand text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="eyebrow text-bronze">Previous Events</p>
              <h2 id="events-title" className="display mt-6 text-title-lg">
                The celebrations behind the words.
              </h2>
            </div>
            <Link href="/portfolio" className="btn btn-line-ink">
              Full Portfolio <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-14">
            <PortfolioGrid events={events} categories={portfolioCategories} labels={labels} />
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
