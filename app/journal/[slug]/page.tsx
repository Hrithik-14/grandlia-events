import { notFound } from "next/navigation";
import { ArticleCard, EnquiryCta } from "@/components/sections";
import { Breadcrumbs, IllustrativeTag, Photo, Plate, Rosette, SampleBadge } from "@/components/ui";
import { site } from "@/content/site";
import { getArticle, getArticles } from "@/lib/cms";
import { cn, formatDate, isLandscape, isLowRes, jsonLd, pageMeta, readingMinutes } from "@/lib/utils";

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  const meta = pageMeta({ title: article.title, description: article.excerpt, path: `/journal/${slug}`, noIndex: article.sample, ownImage: true });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: article.publishedAt, authors: [article.author] } };
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const [article, articles] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();

  // Same category first, then the most recent.
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);
  // Cover shown at its natural shape and never above its native resolution.
  const cover = article.cover;
  const shape = !cover ? null : isLowRes(cover) ? "framed" : isLandscape(cover) ? "wide" : "portrait";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.png` } },
          mainEntityOfPage: `${site.url}/journal/${article.slug}`,
        })}
      />

      <article>
        <div aria-hidden className="read-progress" />
        <header className="relative isolate overflow-hidden bg-ink pt-36 pb-20 md:pt-44">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(198_166_107/0.14),transparent_70%)]" />
          <div className="container-luxe text-center">
            <Breadcrumbs
              items={[{ href: "/journal", label: "Journal" }, { href: `/journal/${article.slug}`, label: article.title }]}
              className="flex justify-center"
            />
            <p className="eyebrow mt-10 animate-rise">{article.category}</p>
            <h1 className="display mx-auto mt-6 max-w-5xl animate-rise text-[clamp(2.8rem,6.4vw,6.2rem)] [animation-delay:120ms]">
              {article.title}
            </h1>
            <p className="mt-8 animate-rise text-sm tracking-[0.12em] text-mist uppercase [animation-delay:240ms]">
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> · {readingMinutes(article)} min read ·{" "}
              {article.author}
            </p>
            {article.sample && <SampleBadge className="mt-6 text-mist">Demo article · for client review</SampleBadge>}
          </div>
        </header>

        <div className="bg-ivory text-ink">
          <div className="container-luxe">
            <div className="pt-16 md:pt-20">
              {cover ? (
                <figure
                  className={cn(
                    "relative mx-auto overflow-hidden",
                    shape === "wide" && "aspect-[4/3] max-w-6xl md:aspect-[16/9]",
                    shape === "portrait" && "aspect-[4/5] max-w-2xl",
                    shape === "framed" && "aspect-[4/5] max-w-[30rem] md:aspect-[3/4]",
                  )}
                >
                  <Photo
                    media={cover}
                    fill
                    preload
                    quality={shape === "framed" ? 90 : undefined}
                    sizes={shape === "wide" ? "(min-width: 1200px) 72rem, 100vw" : shape === "portrait" ? "(min-width: 672px) 42rem, 100vw" : "30rem"}
                    className="object-cover"
                  />
                  <IllustrativeTag media={cover} />
                </figure>
              ) : (
                <Plate label={article.category} note="Imagery forthcoming" className="mx-auto aspect-[16/10] max-w-2xl" />
              )}
            </div>

            <div className="prose-luxe mx-auto max-w-2xl py-16 md:py-24">
              {article.body.map((block, i) =>
                block.type === "h2" ? (
                  <h2 key={i}>{block.text}</h2>
                ) : block.type === "quote" ? (
                  <blockquote key={i}>{block.text}</blockquote>
                ) : (
                  <p key={i}>{block.text}</p>
                ),
              )}
              <Rosette className="mx-auto mt-16 size-8 text-bronze" />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-ink/10 bg-ivory text-ink">
          <div className="container-luxe">
            <p className="eyebrow text-bronze">{related[0].category === article.category ? `More in ${article.category}` : "From the journal"}</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,4.4vw,4rem)]">Continue reading</h2>
            <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquiryCta />
    </>
  );
}
