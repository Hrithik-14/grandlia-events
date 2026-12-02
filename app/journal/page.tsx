import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { ArticleRow, EnquiryCta } from "@/components/sections";
import { PageHero, Photo, Plate, SampleBadge } from "@/components/ui";
import { getArticles } from "@/lib/cms";
import { formatDate, pageMeta, readingMinutes } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Journal",
  description: "Notes on celebration, design and hospitality from Grandlia Events: venues, weddings, unveilings and the details that make them memorable.",
  path: "/journal",
});

export default async function JournalPage() {
  const articles = await getArticles();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a !== featured);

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
                className="relative mx-auto block aspect-[4/5] w-full max-w-[30rem] overflow-hidden bg-charcoal lg:col-span-5"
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
                <h2 className="display mt-6 text-[clamp(2.6rem,4.8vw,4.6rem)]">
                  <Link href={`/journal/${featured.slug}`} className="transition-colors hover:text-bronze">
                    {featured.title}
                  </Link>
                </h2>
                <p className="lead mt-6 text-stone">{featured.excerpt}</p>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/journal/${featured.slug}`}
                    className="link-line inline-flex items-center gap-3 text-xs font-medium tracking-[0.24em] uppercase"
                  >
                    Read the story <ArrowRight className="size-4" />
                  </Link>
                  <span className="text-sm text-stone">{readingMinutes(featured)} min read</span>
                  {featured.sample && <SampleBadge className="text-stone" />}
                </div>
              </div>
            </article>
          )}

          {/* Editorial index: text-led rows in two columns rather than another card grid. */}
          <div className="mt-24 md:mt-32">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pb-6">
              <h2 className="display text-[clamp(2.2rem,3.6vw,3.4rem)]">Latest stories</h2>
              <p className="text-xs font-medium tracking-[0.22em] text-stone uppercase">{[...new Set(articles.map((a) => a.category))].join(" · ")}</p>
            </div>
            <div className="grid gap-x-16 md:grid-cols-2">
              {rest.map((a) => (
                <ArticleRow key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
