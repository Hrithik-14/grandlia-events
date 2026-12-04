import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, WhatsApp } from "@/components/icons";
import { RentalEnquiryForm } from "@/components/rental-enquiry-form";
import { rentalsHello } from "@/components/rentals";
import { RentalsCatalogue } from "@/components/rentals-catalogue";
import { IllustrativeTag, Photo, Rosette } from "@/components/ui";
import { media } from "@/content/media";
import { site, whatsappHref } from "@/content/site";
import { getRentalCategories, getRentalItems } from "@/lib/cms";
import { metaDescription } from "@/lib/seo";
import logo from "@/public/brand/grandlia-logo-rentals.png";

const title = `${site.rentals.name} · Every Detail. Beautifully Arranged.`;
const description = metaDescription(
  "Event rentals from Grandlia: wedding stages, furniture, décor, backdrops and lighting for celebrations that deserve something exceptional.",
);

export async function generateMetadata(): Promise<Metadata> {
  const items = await getRentalItems();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/rentals" },
    openGraph: { title, description, url: "/rentals", siteName: site.rentals.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
    // Out of search results while the collection shows illustrative examples only (TODO(client): real inventory).
    ...(items.every((i) => i.sample) && { robots: { index: false, follow: true } }),
  };
}

const offers = [
  "Wedding and event furniture",
  "Stage structures and stage elements",
  "Wedding decoration items",
  "Event decoration materials",
  "Other event rental products",
];

const why = [
  { title: "Considered styling", text: "Pieces chosen for how they look together in a setting, not one at a time." },
  { title: "Curated collections", text: "Stages, furniture, décor and light, grouped into collections you can plan as one." },
  { title: "A cohesive look", text: "One palette and one point of view, from the entrance to the stage." },
  { title: "Weddings and celebrations", text: "Settings for weddings, engagements, birthdays, brand evenings and private celebrations." },
  { title: "One connected experience", text: "Rent individual pieces, or let Grandlia Events plan and produce the whole celebration." },
];

const next = [
  { title: "You share the details", text: "The date, the place and the pieces you have in mind." },
  { title: "We review", text: "The Grandlia team looks at your request and what can be arranged for the day." },
  { title: "We reply", text: "Personally, by phone or WhatsApp, with the next steps." },
];

export default async function RentalsPage() {
  const [categories, items] = await Promise.all([getRentalCategories(), getRentalItems()]);
  const hero = media.corporateBallroom;

  return (
    <>
      {/* 1 · Hero: at least one screen tall, growing when the copy needs more (short phones). */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10">
          <Photo media={hero} fill preload sizes="100vw" className="animate-settle object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/65" />
          <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_20%_100%,rgb(8_8_8/0.8),transparent_65%)]" />
        </div>
        <IllustrativeTag media={hero} className="top-28 right-5 bottom-auto left-auto md:top-32" />

        <div className="container-luxe flex flex-1 flex-col justify-end pt-36 pb-20 md:pb-24">
          <p className="eyebrow animate-rise">{site.rentals.venture}</p>
          <h1 className="display mt-6 max-w-5xl text-display-1 leading-[0.92]">
            <span className="block animate-rise [animation-delay:120ms]">Every Detail.</span>
            <span className="gold-sheen block animate-rise pb-[0.08em] italic [animation-delay:240ms]">Beautifully Arranged.</span>
          </h1>
          <p className="lead mt-8 max-w-xl animate-rise text-ivory/80 [animation-delay:360ms]">
            Discover considered event rentals, elegant settings and distinctive details for celebrations that deserve something exceptional.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:480ms]">
            <a href="#categories" className="btn btn-gold">
              Explore Rentals <ArrowRight className="size-4" />
            </a>
            <a href="#rental-request" className="btn btn-sweep">
              Request Rentals
            </a>
          </div>
          <p className="mt-14 flex animate-fade items-center gap-4 text-[0.625rem] tracking-[0.24em] text-ivory/65 uppercase [animation-delay:700ms]">
            <span aria-hidden className="h-px w-10 bg-gold/60" />
            {site.rentals.line}
          </p>
        </div>
      </section>

      {/* 2 · Brand introduction: the supplied Rentals logo as drawn (black, on ivory) and what the business rents. */}
      <section aria-labelledby="intro-title" className="section bg-ivory text-ink">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src={logo} alt={site.rentals.name} sizes="(min-width: 1920px) 30vw, (min-width: 1024px) 36vw, 90vw" className="h-auto w-full max-w-xl" />
            <p className="eyebrow mt-10 text-bronze">{site.rentals.venture}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="intro-title" className="display text-title-md">
              Rentals for weddings <em className="text-bronze">and events.</em>
            </h2>
            <p className="lead mt-6 max-w-xl text-stone">
              Grandlia Rentals is a business of its own under the Grandlia name, supplying the pieces a celebration is built from.
            </p>
            <ul className="mt-10">
              {offers.map((o) => (
                <li key={o} className="border-t border-ink/10 py-4 font-serif text-2xl">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 · Collections and the featured collection */}
      <RentalsCatalogue categories={categories} items={items} />

      {/* 4 · Why Grandlia Rentals */}
      <section id="why" aria-labelledby="why-title" className="section scroll-mt-16 bg-charcoal">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why {site.rentals.name}</p>
            <h2 id="why-title" className="display mt-6 text-title-lg">
              Part of something <em className="text-gold">larger.</em>
            </h2>
            <p className="lead mt-8 text-ivory/70">
              Grandlia Rentals grows out of Grandlia&rsquo;s event work: the same attention to how a setting looks and feels, offered
              piece by piece.
            </p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {why.map((w, i) => (
              <li key={w.title} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ivory/10 py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr]">
                <span className="font-serif text-2xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-title-xs">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Rental request */}
      <section id="rental-request" data-contact-zone aria-labelledby="rental-request-title" className="section scroll-mt-16 bg-ivory text-ink">
        <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-bronze">Your rental request</p>
            <h2 id="rental-request-title" className="display mt-6 text-title-lg">
              Tell us what <em className="text-bronze">you need.</em>
            </h2>
            <p className="lead mt-6 max-w-xl text-stone">Share the date, the place and the pieces you have in mind; we will take it from there.</p>
            <div className="mt-14">
              <RentalEnquiryForm categories={categories.map(({ slug, title }) => ({ slug, title }))} />
            </div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32">
              <h3 className="eyebrow text-bronze">What happens next</h3>
              <ol className="mt-8 space-y-8">
                {next.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/10 pt-6">
                    <span className="font-serif text-2xl text-bronze italic">{i + 1}</span>
                    <div>
                      <h4 className="display text-3xl">{s.title}</h4>
                      <p className="mt-2 leading-relaxed text-stone">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-14 bg-ink p-8 text-ivory">
                <p className="eyebrow">Prefer to talk?</p>
                <ul className="mt-6 space-y-4">
                  {site.phones.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} className="inline-flex items-center gap-3 font-serif text-2xl hover:text-gold">
                        <Phone className="size-5 text-gold" /> {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={whatsappHref(rentalsHello)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8">
                  <WhatsApp className="size-4" /> WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 6 · Back to Grandlia Events, for the whole celebration */}
      <section aria-labelledby="events-title" className="relative isolate overflow-hidden bg-ink">
        <Rosette className="absolute -bottom-28 -left-20 -z-10 size-[24rem] text-gold/8" />
        <div className="container-luxe flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <div>
            <p className="eyebrow">Grandlia Events</p>
            <h2 id="events-title" className="display mt-4 text-title-md">
              Planning the entire <em className="text-gold">celebration?</em>
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-mist">{site.description}</p>
          </div>
          <Link href="/" className="btn btn-sweep shrink-0 rounded-full">
            Explore Grandlia Events <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
