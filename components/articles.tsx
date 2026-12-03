import Link from "next/link";
import type { CSSProperties } from "react";
import type { Article } from "@/content/types";
import { cn, formatDate } from "@/lib/utils";
import { IllustrativeTag, Photo, Plate, SampleBadge } from "./ui";

/* Journal entries. Hook-free, so they render in server pages and in the client journal filter alike. */

/** Text-led journal entry with a small thumbnail: the editorial index row. */
export function ArticleRow({ article, className, style }: { article: Article; className?: string; style?: CSSProperties }) {
  return (
    <article className={cn("group border-t border-ink/12", className)} style={style}>
      <Link href={`/journal/${article.slug}`} className="grid grid-cols-[1fr_6rem] items-start gap-5 py-8 sm:grid-cols-[1fr_9rem] sm:gap-8">
        <div>
          <p className="eyebrow text-bronze">
            {article.category} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </p>
          <h3 className="display mt-3 text-title-xs leading-tight transition-colors group-hover:text-bronze">{article.title}</h3>
          <p className="mt-3 line-clamp-2 leading-relaxed text-stone">{article.excerpt}</p>
          {article.sample && <SampleBadge className="mt-4 text-stone">Demo article</SampleBadge>}
        </div>
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
            {article.cover ? (
              <Photo media={article.cover} fill sizes="(min-width: 1920px) 7.5vw, (min-width: 640px) 9rem, 6rem" className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105" />
            ) : (
              <Plate fill />
            )}
          </div>
          {/* Thumbnails are too small for the overlay tag; the disclosure sits beneath instead. */}
          {article.cover?.origin === "illustrative" && <p className="mt-2 text-[0.625rem] tracking-[0.16em] text-stone uppercase">Illustrative</p>}
        </div>
      </Link>
    </article>
  );
}

export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <article className={cn("group", className)}>
      <Link href={`/journal/${article.slug}`} className="block">
        {/* Capped at 480px (not rem, which scales on large screens) so Grandlia's 480px-wide originals are never upscaled. */}
        <div className="relative aspect-[4/5] max-w-[480px] overflow-hidden bg-charcoal">
          {article.cover ? (
            <>
              <Photo
                media={article.cover}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105"
              />
              <IllustrativeTag media={article.cover} />
            </>
          ) : (
            <Plate label={article.category} note="Imagery forthcoming" fill />
          )}
        </div>
        <p className="eyebrow mt-6 text-bronze">
          {article.category} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </p>
        <h3 className="display mt-3 text-title-xs leading-tight transition-colors group-hover:text-bronze">{article.title}</h3>
        <p className="mt-3 leading-relaxed text-stone">{article.excerpt}</p>
        {article.sample && <SampleBadge className="mt-5 text-stone">Demo article</SampleBadge>}
      </Link>
    </article>
  );
}
