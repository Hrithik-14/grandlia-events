import Link from "next/link";
import type { ClientExperience } from "@/content/types";
import { media } from "@/content/media";
import { contactHref, site, whatsappHref } from "@/content/site";
import { getTestimonials } from "@/lib/cms";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, Phone, WhatsApp } from "./icons";
import { IllustrativeTag, Photo, Rosette, SampleBadge, SectionIntro } from "./ui";

export function ContactCta({
  title = "Let us begin your story.",
  text = "Tell us what you are celebrating. We will listen first, then imagine something unmistakably yours.",
  service,
}: {
  title?: string;
  text?: string;
  /** Preselects the occasion on the contact form. */
  service?: string;
}) {
  return (
    <section data-contact-zone className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Photo media={media.ctaBackdrop} alt="" fill quality={60} sizes="100vw" data-parallax className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,rgb(8_8_8/0.55),rgb(8_8_8/0.92))]" />
      </div>
      <div className="container-luxe section text-center">
        <Rosette data-reveal className="mx-auto size-11 text-gold" />
        <p className="eyebrow mt-8">Let&rsquo;s Create Something Extraordinary</p>
        <h2 data-reveal className="display mx-auto mt-6 max-w-4xl text-title-xl">
          {title}
        </h2>
        <p className="lead mx-auto mt-8 max-w-xl text-ivory/80">{text}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href={contactHref(service)} className="btn btn-gold rounded-full">
            Discuss Your Event <ArrowRight className="size-4" />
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
  const items = (await getTestimonials()).filter((t) => !t.video);
  const [first, ...rest] = items;
  if (!first) return null;
  const demo = items.some((t) => t.demo);
  return (
    <section id="testimonials" className="section relative isolate scroll-mt-24 overflow-hidden bg-charcoal">
      <span aria-hidden className="absolute -top-24 left-[4vw] -z-10 font-serif text-[30rem] leading-none text-gold/[0.06] select-none">
        “
      </span>
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionIntro
            eyebrow="In Their Words"
            title="What our clients remember."
            lead={demo ? "Sample reviews shown to demonstrate the design. Verified client testimonials will replace them, published with permission." : undefined}
          />
          <Link href="/testimonials" className="btn btn-sweep rounded-full">
            All Testimonials
          </Link>
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure data-reveal className="lg:col-span-7">
            <blockquote className="font-serif text-title-sm leading-tight text-ivory/90 italic">“{first.quote}”</blockquote>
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
                <span className="display mt-4 block text-title-sm transition-colors group-hover/row:text-bronze">{c.eventTitle}</span>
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
