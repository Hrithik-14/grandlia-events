import Link from "next/link";
import type { Article, ClientExperience, Partner } from "@/content/types";
import { media } from "@/content/media";
import { site, whatsappHref } from "@/content/site";
import { getTestimonials } from "@/lib/cms";
import { cn, formatDate } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, Phone, WhatsApp } from "./icons";
import { IllustrativeTag, Photo, Plate, Rosette, SampleBadge, SectionIntro } from "./ui";

export function EnquiryCta({
  title = "Let us begin your story.",
  text = "Tell us what you are celebrating. We will listen first, then imagine something unmistakably yours.",
  service,
}: {
  title?: string;
  text?: string;
  /** Preselects the occasion on the enquiry form. */
  service?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Photo media={media.ctaBackdrop} alt="" fill sizes="100vw" data-parallax className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,rgb(8_8_8/0.55),rgb(8_8_8/0.92))]" />
      </div>
      <div className="container-luxe section text-center">
        <Rosette data-reveal className="mx-auto size-11 text-gold" />
        <p className="eyebrow mt-8">Enquiries</p>
        <h2 data-reveal className="display mx-auto mt-6 max-w-4xl text-[clamp(2.75rem,6vw,5.75rem)]">
          {title}
        </h2>
        <p className="lead mx-auto mt-8 max-w-xl text-ivory/80">{text}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href={service ? `/enquire?service=${service}` : "/enquire"} className="btn btn-gold rounded-full">
            Plan Your Event <ArrowRight className="size-4" />
          </Link>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-sweep rounded-full">
            <WhatsApp className="size-4" /> WhatsApp
          </a>
          <a href={site.phones[0].href} className="btn btn-sweep rounded-full">
            <Phone className="size-4" /> {site.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}

export async function Testimonials() {
  const items = await getTestimonials();
  const [first, ...rest] = items;
  const demo = items.some((t) => t.demo);
  return (
    <section id="testimonials" className="section relative isolate scroll-mt-24 overflow-hidden bg-charcoal">
      <span aria-hidden className="absolute -top-24 left-[4vw] -z-10 font-serif text-[30rem] leading-none text-gold/[0.06] select-none">
        “
      </span>
      <div className="container-luxe">
        <SectionIntro
          eyebrow="In Their Words"
          title="What our clients remember."
          lead={demo ? "Sample reviews shown to demonstrate the design. Verified client testimonials will replace them, published with permission." : undefined}
        />
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure data-reveal className="lg:col-span-7">
            <blockquote className="font-serif text-[clamp(1.8rem,3.1vw,2.75rem)] leading-tight text-ivory/90 italic">“{first.quote}”</blockquote>
            <figcaption className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs tracking-[0.24em] uppercase">{first.name}</span>
              <span className="text-sm text-mist">{first.context}</span>
              {first.demo && <SampleBadge className="text-mist">Sample review</SampleBadge>}
            </figcaption>
          </figure>
          <div className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-5">
            {rest.map((t) => (
              <figure key={t.id} data-reveal className="py-8">
                <blockquote className="font-serif text-xl leading-snug text-ivory/85 italic">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-xs tracking-[0.24em] uppercase">{t.name}</span>
                  <span className="text-sm text-mist">{t.context}</span>
                  {t.demo && <SampleBadge className="text-mist">Sample review</SampleBadge>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const markStyles = [
  "font-serif text-2xl italic tracking-wide",
  "font-sans text-xs font-medium tracking-[0.3em] uppercase sm:tracking-[0.45em]",
  "font-serif text-base tracking-[0.12em] uppercase sm:text-xl sm:tracking-[0.3em]",
  "font-sans text-lg font-light tracking-[0.12em]",
];

/** Client logo, or a neutral plate until the brand supplies one. */
export function BrandMark({ client, className }: { client: ClientExperience; className?: string }) {
  if (client.logo) return <Photo media={client.logo} alt={`${client.brand} logo`} className={cn("h-10 w-auto object-contain", className)} />;
  return (
    <span className={cn("inline-flex h-10 items-center rounded-full border border-current/30 px-4 text-[0.625rem] font-medium tracking-[0.24em] uppercase", className)}>
      Brand logo
    </span>
  );
}

/**
 * Selected clients as an editorial index: on desktop the photograph of the hovered or focused entry
 * fades into one large frame (CSS only); on phones each entry carries its own photograph.
 */
export function ClientIndex({ items, labels }: { items: ClientExperience[]; labels: Record<string, string> }) {
  return (
    <div className="relative lg:grid lg:grid-cols-12 lg:gap-16">
      <ol className="border-t border-ink/12 lg:col-span-6 lg:col-start-7">
        {items.map((c, i) => {
          const body = (
            <>
              <span className="font-sans text-xs tracking-[0.2em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.6875rem] font-medium tracking-[0.22em] text-stone uppercase">
                  <BrandMark client={c} className="h-8 px-3 text-[0.5625rem]" />
                  {c.brand}
                </span>
                <span className="display mt-4 block text-[clamp(1.8rem,2.8vw,2.6rem)] transition-colors group-hover/row:text-bronze">{c.eventTitle}</span>
                <span className="mt-2 block text-sm text-stone">
                  {labels[c.service]} · {c.location}
                </span>
                {c.status === "sample" && <SampleBadge className="mt-4 text-stone">Sample · awaiting confirmation</SampleBadge>}
              </span>
              {c.portfolio && <ArrowUpRight className="mt-1 size-6 text-bronze transition-transform duration-500 group-hover/row:rotate-45" />}
            </>
          );
          const row = "grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-8 md:grid-cols-[3.5rem_1fr_auto]";
          return (
            <li key={c.id} className="group/row border-b border-ink/12">
              {c.cover && (
                <div
                  aria-hidden
                  className={cn(
                    "relative mt-8 aspect-[16/10] overflow-hidden lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:aspect-auto lg:w-[calc(50%-2rem)] lg:transition-opacity lg:duration-700 lg:ease-luxe",
                    // The first entry is the default picture; a hovered or focused entry fades in above it.
                    i === 0 ? "lg:opacity-100" : "lg:opacity-0",
                    "lg:group-focus-within/row:z-10 lg:group-focus-within/row:opacity-100 lg:group-hover/row:z-10 lg:group-hover/row:opacity-100",
                  )}
                >
                  <Photo media={c.cover} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
                  <IllustrativeTag media={c.cover} />
                </div>
              )}
              {c.portfolio ? (
                <Link href={`/portfolio/${c.portfolio}`} className={row}>
                  {body}
                </Link>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Logo wall. Sample entries render a typographic stand-in mark, clearly labelled, until real logos are approved. */
export function LogoSlots({ items, className }: { items: Partner[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 border-t border-l border-ink/12 sm:grid-cols-3", className)}>
      {items.map((p, i) => (
        <li
          key={p.id}
          className="group relative flex aspect-[3/2] items-center justify-center border-r border-b border-ink/12 p-3 transition-colors sm:p-6 duration-500 hover:bg-sand/60"
        >
          {p.logo ? (
            <Photo media={p.logo} className="max-h-12 w-auto object-contain opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
          ) : (
            <span className="flex max-w-full flex-col items-center gap-3 text-center text-stone transition-colors duration-500 group-hover:text-bronze">
              <span className={markStyles[i % markStyles.length]}>{p.name}</span>
              <span className="h-px w-8 bg-current opacity-50" />
            </span>
          )}
          {p.sample && (
            <span className="absolute top-3 right-3 text-[0.625rem] font-medium tracking-[0.2em] text-stone uppercase">Sample</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Text-led journal entry with a small thumbnail: the editorial index row. */
export function ArticleRow({ article, className }: { article: Article; className?: string }) {
  return (
    <article className={cn("group border-t border-ink/12", className)}>
      <Link href={`/journal/${article.slug}`} className="grid grid-cols-[1fr_6rem] items-start gap-5 py-8 sm:grid-cols-[1fr_9rem] sm:gap-8">
        <div>
          <p className="eyebrow text-bronze">
            {article.category} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </p>
          <h3 className="display mt-3 text-[clamp(1.6rem,2.3vw,2.2rem)] leading-tight transition-colors group-hover:text-bronze">{article.title}</h3>
          <p className="mt-3 line-clamp-2 leading-relaxed text-stone">{article.excerpt}</p>
          {article.sample && <SampleBadge className="mt-4 text-stone">Demo article</SampleBadge>}
        </div>
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
            {article.cover ? (
              <Photo media={article.cover} fill sizes="(min-width: 640px) 9rem, 6rem" className="object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105" />
            ) : (
              <Plate fill />
            )}
          </div>
          {/* Thumbnails are too small for the overlay tag; the disclosure sits beneath instead. */}
          {article.cover?.origin === "illustrative" && <p className="mt-2 text-[0.5625rem] tracking-[0.16em] text-stone uppercase">Illustrative</p>}
        </div>
      </Link>
    </article>
  );
}

export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <article className={cn("group", className)}>
      <Link href={`/journal/${article.slug}`} className="block">
        {/* Capped at 30rem so Grandlia's 480px-wide originals are never upscaled. */}
        <div className="relative aspect-[4/5] max-w-[30rem] overflow-hidden bg-charcoal">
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
        <h3 className="display mt-3 text-[clamp(1.75rem,2.4vw,2.2rem)] leading-tight transition-colors group-hover:text-bronze">{article.title}</h3>
        <p className="mt-3 leading-relaxed text-stone">{article.excerpt}</p>
        {article.sample && <SampleBadge className="mt-5 text-stone">Demo article</SampleBadge>}
      </Link>
    </article>
  );
}

const steps = [
  { title: "Discover", text: "A conversation about you: the occasion, the guests and the feeling you want to leave behind." },
  { title: "Design", text: "Concept, mood, palette and layout, presented as a complete vision you can see before it is built." },
  { title: "Plan", text: "Suppliers, timelines, budgets and contingencies, managed by one team with one point of contact." },
  { title: "Produce", text: "On the day we direct every cue, so you can simply be a guest at your own celebration." },
];

export function Process({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-px bg-ink/15 md:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((s, i) => (
        <li key={s.title} data-reveal className="bg-ivory p-8 md:p-10">
          <span className="font-sans text-xs tracking-[0.24em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="display mt-6 text-4xl">{s.title}</h3>
          <p className="mt-4 leading-relaxed text-stone">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
