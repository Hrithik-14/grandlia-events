import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { JournalIndex } from "@/components/journal-index";
import { ContactCta } from "@/components/sections";
import { PageHero, Photo, Plate, SampleBadge } from "@/components/ui";
import { getArticles } from "@/lib/cms";
import { formatDate, pageMeta, readingMinutes } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Journal",
  description: "Notes on celebration, design and hospitality from Grandlia Events: venues, weddings, celebrations and the details that make them memorable.",
  path: "/journal",
});

export default async function JournalPage() {
  const articles = await getArticles();
  const featured = articles.find((a) => a.featured) ?? articles[0];

  return (
    <>
      <PageHero
        eyebrow="The Journal"
        crumbs={[{ href: "/journal", label: "Journal" }]}
        title={
          <>
            Notes on <em className="text-gold">celebration.</em>
          </>
        }
        intro="Ideas, rituals and practical wisdom from behind the scenes of extraordinary events."
      />

      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          {featured && (
            <article className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Link
                href={`/journal/${featured.slug}`}
                tabIndex={-1}
                aria-hidden
                className="relative mx-auto block aspect-[4/5] w-full max-w-[480px] overflow-hidden bg-charcoal lg:col-span-5"
              >
                {featured.cover ? (
                  <Photo
                    media={featured.cover}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
                  />
                ) : (
                  <Plate label={featured.category} fill />
                )}
              </Link>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="eyebrow text-bronze">
                  Featured · {featured.category} · <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                </p>
                <h2 className="display mt-6 text-title-lg">
                  <Link href={`/journal/${featured.slug}`} className="transition-colors hover:text-bronze">
                    {featured.title}
                  </Link>
                </h2>
                <p className="lead mt-6 text-stone">{featured.excerpt}</p>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/journal/${featured.slug}`}
                    className="link-line link-cta"
                  >
                    Read the story <ArrowRight className="size-4" />
                  </Link>
                  <span className="text-sm text-stone">{readingMinutes(featured)} min read</span>
                  {featured.sample && <SampleBadge className="text-stone" />}
                </div>
              </div>
            </article>
          )}

          {/* Editorial index with category navigation: text-led rows rather than another card grid. */}
          <div className="mt-24 md:mt-32">
            <JournalIndex articles={articles} featuredSlug={featured?.slug} />
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
