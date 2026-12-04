import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Media } from "@/content/types";
import { site } from "@/content/site";
import { cn, jsonLd } from "@/lib/utils";
// Web copy of the supplied master, public/brand/grandlia-logo.jpg: cropped to the artwork, flat background keyed out.
import lockup from "@/public/brand/grandlia-logo-events.png";

/** The official Grandlia Events logo. Size it by height or width and leave the other `auto`, so the ratio is kept. */
export function Lockup({ alt = "Grandlia Events", ...props }: Omit<ImageProps, "src" | "alt"> & { alt?: string }) {
  return <Image src={lockup} alt={alt} quality={90} {...props} />;
}

/** next/image for a Media item; blur-up placeholder for local images, focal point from media.position. */
export function Photo({ media, alt, style, ...props }: Omit<ImageProps, "src" | "alt"> & { media: Media; alt?: string }) {
  const isStatic = typeof media.src === "object";
  const size = !props.fill && !isStatic ? { width: media.width, height: media.height } : {};
  return (
    <Image
      src={media.src}
      alt={alt ?? media.alt}
      placeholder={isStatic ? "blur" : "empty"}
      style={media.position ? { objectPosition: media.position, ...style } : style}
      {...size}
      {...props}
    />
  );
}

/** Ornament inspired by the rosette above the "i" in the Grandlia logo. */
export function Rosette({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="0.7" aria-hidden="true" className={className} {...props}>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="20" cy="11.5" rx="2.6" ry="7.5" transform={`rotate(${i * 30} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="2.4" />
    </svg>
  );
}

/** Designed stand-in where the client's photography is still to be supplied. */
export function Plate({ label, note = "Photography forthcoming", fill, className }: { label?: string; note?: string; fill?: boolean; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label ? `${label}: ${note}` : note}
      className={cn("plate grain isolate flex items-center justify-center overflow-hidden text-center", fill ? "absolute inset-0" : "relative", className)}
    >
      <div aria-hidden className="absolute inset-3 border border-gold/20" />
      <div className="px-6">
        <Rosette className="mx-auto size-9 text-gold/70" />
        {label && <p className="mt-5 font-serif text-2xl italic text-ivory/85">{label}</p>}
        <p className="mt-3 text-[0.625rem] font-medium uppercase tracking-[0.28em] text-mist">{note}</p>
      </div>
    </div>
  );
}

export function SampleBadge({ children = "Sample · for client review", className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center border border-current/35 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.22em]", className)}>
      {children}
    </span>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", light && "text-bronze")}>{eyebrow}</p>
      <h2 className="display mt-6 text-title-lg">{title}</h2>
      {lead && <p className={cn("lead mt-6", light ? "text-stone" : "text-ivory/70")}>{lead}</p>}
    </div>
  );
}

/** Dark editorial opening for inner pages. `brand` sets the logo beside the title (below it on narrow screens). */
export function PageHero({ eyebrow, title, intro, crumbs, brand, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; crumbs?: Crumb[]; brand?: boolean; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-40 pb-20 md:pt-52 md:pb-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_0%,rgb(198_166_107/0.15),transparent_70%)]" />
      <Rosette className={cn("absolute -right-16 -bottom-24 -z-10 size-[26rem] text-gold/10 md:right-[4vw]", brand && "lg:hidden")} />
      <div className={cn("container-luxe", brand && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12")}>
        <div className={cn(brand && "lg:col-span-8")}>
          {crumbs && <Breadcrumbs items={crumbs} className="mb-10 animate-fade" />}
          <p className="eyebrow animate-rise">{eyebrow}</p>
          <h1 className="display mt-6 max-w-5xl animate-rise text-display-2 [animation-delay:120ms]">{title}</h1>
          {intro && <p className="lead mt-8 max-w-2xl animate-rise text-ivory/75 [animation-delay:240ms]">{intro}</p>}
          {children}
        </div>
        {brand && (
          <div className="mt-14 animate-fade border-t border-gold/20 pt-10 lg:col-span-4 lg:mt-0 lg:border-0 lg:pt-0">
            <Lockup loading="eager" sizes="(min-width: 1920px) 19vw, (min-width: 1024px) 22rem, 15rem" className="h-auto w-60 lg:ml-auto lg:w-full lg:max-w-[22rem]" />
          </div>
        )}
      </div>
    </section>
  );
}

export type Crumb = { href: string; label: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. Home is added automatically. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.625rem] font-medium tracking-[0.24em] text-mist uppercase">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="h-px w-4 bg-gold/50" />}
            {i < all.length - 1 ? (
              <Link href={c.href} className="tap transition-colors hover:text-gold">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ivory/80">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href === "/" ? "" : c.href}` })),
        })}
      />
    </nav>
  );
}

/**
 * Subtle caption on licensed stock imagery so it is never mistaken for Grandlia's own work. Plain text, no badge;
 * the soft shadow keeps it readable on a bright photograph.
 */
export function IllustrativeTag({ media, className }: { media?: Media; className?: string }) {
  if (media?.origin !== "illustrative") return null;
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-3 left-3 z-10 text-[0.75rem] leading-none text-ivory/90 [text-shadow:0_1px_3px_rgb(0_0_0/0.85),0_0_10px_rgb(0_0_0/0.45)]",
        className,
      )}
    >
      Illustrative photograph
    </span>
  );
}
