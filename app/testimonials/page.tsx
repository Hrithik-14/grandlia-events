import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, WhatsApp } from "@/components/icons";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { ContactCta } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, SampleBadge } from "@/components/ui";
import { VideoHighlight } from "@/components/video";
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

function Attribution({ t, light }: { t: Testimonial; light?: boolean }) {
  return (
    <figcaption className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
      {t.photo ? (
        <Photo media={t.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
      ) : (
        <span aria-hidden className={cn("h-px w-10", light ? "bg-bronze" : "bg-gold")} />
      )}
      <span className="text-xs font-medium tracking-[0.24em] uppercase">{t.name}</span>
      <span className={cn("text-sm", light ? "text-stone" : "text-mist")}>
        {t.context}
        {t.event && ` · ${t.event}`}
      </span>
      {t.demo && <SampleBadge className={light ? "text-stone" : "text-mist"}>{t.video ? "Layout preview · not a testimonial" : "Sample review"}</SampleBadge>}
    </figcaption>
  );
}

export default async function TestimonialsPage() {
  const [items, brands, events, services] = await Promise.all([getTestimonials(), getClientBrands(), getEvents(), getServices()]);
  const videos = items.filter((t) => t.video);
  const [lead, ...written] = items.filter((t) => !t.video);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const samples = [lead, ...written].some((t) => t?.demo);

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

      {/* 1 · Client brands: verified only (getClientBrands); the section is absent until the first brand is confirmed. */}
      {brands.length > 0 && (
        <section aria-labelledby="brands-title" className="section bg-ivory text-ink">
          <div className="container-luxe">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow text-bronze">Clients</p>
                <h2 id="brands-title" className="display mt-6 text-title-lg">
                  Brands we have celebrated with.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-stone lg:col-span-4 lg:col-start-9">Companies and brands Grandlia has organised events for, shown with each brand&rsquo;s approval.</p>
            </div>
            {brands.some((b) => b.status === "sample") && (
              <PreviewNote light>Sample entries, shown only in development. On the live site this section stays hidden until Grandlia confirms a client and the brand approves publication.</PreviewNote>
            )}
            {/* Hairline grid: equal tiles, logos at one height in monochrome, full colour on hover. */}
            <ul className="mt-14 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-4">
              {brands.map((b) => (
                <li key={b.id} className="group flex min-h-40 flex-col items-center justify-center gap-4 bg-ivory px-5 py-8 text-center md:min-h-48">
                  {b.logo ? (
                    <>
                      <Photo
                        media={b.logo}
                        alt={`${b.brand} logo`}
                        sizes="12rem"
                        className="h-12 w-auto max-w-[75%] object-contain opacity-70 grayscale transition duration-700 group-hover:opacity-100 group-hover:grayscale-0 md:h-14"
                      />
                      <span className="text-[0.6875rem] font-medium tracking-[0.2em] text-stone uppercase">{b.brand}</span>
                    </>
                  ) : (
                    // No logo supplied yet: the brand's name set in type, never a placeholder box.
                    <span className="font-serif text-2xl leading-tight md:text-3xl">{b.brand}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 2 · Video testimonials: poster first, the film downloads only when the visitor presses play (native controls). */}
      {videos.length > 0 && (
        <section aria-labelledby="films-title" className="section bg-ink">
          <div className="container-luxe">
            <p className="eyebrow">Video Testimonials</p>
            <h2 id="films-title" className="display mt-6 text-title-lg">
              In their own voice.
            </h2>
            {videos.some((t) => t.demo) && (
              <PreviewNote>Layout preview with illustrative footage, shown only in development. No client film exists yet; this section appears on the live site once a client approves one.</PreviewNote>
            )}
            {/* One film spans a comfortable width; two or more sit side by side. */}
            <ul className={cn("mt-14 grid gap-x-8 gap-y-16", videos.length > 1 ? "md:grid-cols-2" : "max-w-4xl")}>
              {videos.map((t) => (
                <li key={t.id}>
                  <figure>
                    <div className="relative aspect-video overflow-hidden bg-charcoal">
                      <VideoHighlight
                        src={t.video!.src}
                        title={t.video!.title}
                        duration={formatDuration(t.video!.duration)}
                        poster={<Photo media={t.video!.poster} alt="" fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />}
                      />
                      <IllustrativeTag media={t.video!.poster} className="top-4 bottom-auto left-4" />
                    </div>
                    <blockquote className="mt-7 font-serif text-title-xs leading-snug text-ivory/90 italic">{t.quote}</blockquote>
                    <Attribution t={t} />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 3 · Written reviews: one lead quotation, the rest as an editorial two-column index */}
      {lead && (
        <section aria-labelledby="reviews-title" className="section bg-ivory text-ink">
          <div className="container-luxe">
            <p className="eyebrow text-bronze">Written Reviews</p>
            <h2 id="reviews-title" className="display mt-6 text-title-lg">
              What our clients remember.
            </h2>
            {samples && (
              <p className="mt-8 max-w-2xl border-l-2 border-bronze/50 pl-5 text-sm leading-relaxed text-stone">
                The reviews below are samples written to demonstrate this page. They are not real client testimonials and will be replaced by verified reviews before
                launch.
              </p>
            )}
            <figure data-reveal className="relative mt-16 border-t border-ink/12 pt-14 md:mt-20">
              <span aria-hidden className="absolute top-2 -left-1 font-serif text-[7rem] leading-none text-bronze/20 select-none md:text-[9rem]">
                &ldquo;
              </span>
              <blockquote className="relative max-w-5xl font-serif text-title-md leading-[1.2] italic">&ldquo;{lead.quote}&rdquo;</blockquote>
              <Attribution t={lead} light />
            </figure>
            {written.length > 0 && (
              <div className="mt-16 grid gap-x-16 gap-y-14 border-t border-ink/12 pt-14 md:grid-cols-2">
                {written.map((t) => (
                  <figure key={t.id} data-reveal>
                    <blockquote className="font-serif text-title-xs leading-snug italic">&ldquo;{t.quote}&rdquo;</blockquote>
                    <Attribution t={t} light />
                  </figure>
                ))}
              </div>
            )}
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
            <PortfolioGrid events={events} categories={portfolioCategories} labels={labels} layout="grid" />
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
