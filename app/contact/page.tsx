import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Instagram, Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { PageHero, Photo, Plate, SampleBadge } from "@/components/ui";
import { media } from "@/content/media";
import { site, whatsappHref } from "@/content/site";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Contact",
  description: `Call, WhatsApp or message Grandlia Events. ${site.phones.map((p) => p.display).join(" · ")}. Serving ${site.serviceArea}.`,
  path: "/contact",
});

function Card({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li data-reveal className="bg-ivory p-8 md:p-10">
      <span className="flex size-12 items-center justify-center rounded-full border border-bronze/30 text-bronze">{icon}</span>
      <h2 className="eyebrow mt-8 text-bronze">{label}</h2>
      <div className="mt-4 font-serif text-2xl leading-snug md:text-[1.7rem]">{children}</div>
    </li>
  );
}

export default function ContactPage() {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumbs={[{ href: "/contact", label: "Contact" }]}
        title={
          <>
            We would love to <em className="text-gold">hear from you.</em>
          </>
        }
        intro="Planning something extraordinary, or simply exploring ideas? Reach the Grandlia team directly."
      >
        <div className="mt-12 flex flex-wrap gap-4">
          <a href={whatsappHref()} {...external} className="btn btn-gold">
            <WhatsApp className="size-4" /> Chat on WhatsApp
          </a>
          <Link href="/enquire" className="btn btn-line">
            Send an Enquiry <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <ul className="grid gap-px bg-ink/12 md:grid-cols-2 lg:grid-cols-3">
            <Card icon={<Phone className="size-5" />} label="Call">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="link-line block w-fit">
                  {p.display}
                </a>
              ))}
            </Card>
            <Card icon={<WhatsApp className="size-5" />} label="WhatsApp">
              <a href={whatsappHref()} {...external} className="link-line">
                Message us on WhatsApp
              </a>
            </Card>
            <Card icon={<Instagram className="size-5" />} label="Instagram">
              <a href={site.instagram.url} {...external} className="link-line">
                {site.instagram.handle}
              </a>
            </Card>
            <Card icon={<Mail className="size-5" />} label="Email">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link-line">
                  {site.email}
                </a>
              ) : (
                <>
                  <span className="text-stone">Email address coming soon</span>
                  <SampleBadge className="mt-4 font-sans text-bronze">To be confirmed</SampleBadge>
                </>
              )}
            </Card>
            <Card icon={<MapPin className="size-5" />} label="Studio">
              {site.location}
              <span className="mt-2 block font-sans text-base text-stone">Serving clients across India and worldwide.</span>
            </Card>
            <Card icon={<ArrowRight className="size-5" />} label="Plan an event">
              <Link href="/enquire" className="link-line">
                Start your enquiry
              </Link>
            </Card>
          </ul>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-bronze">On Instagram</p>
                  <h2 className="display mt-4 text-[clamp(2.2rem,3.6vw,3.2rem)]">{site.instagram.handle}</h2>
                </div>
                <a href={site.instagram.url} {...external} className="btn btn-line-ink rounded-full">
                  <Instagram className="size-4" /> Follow
                </a>
              </div>
              <ul className="mt-8 grid grid-cols-4 gap-2">
                {[media.unveilingVenue, media.unveilingDrape, media.unveilingGuests, media.unveilingMoment].map((m) => (
                  <li key={m.alt}>
                    <a href={site.instagram.url} {...external} className="group relative block aspect-square overflow-hidden" aria-label={`${m.alt} (opens Instagram)`}>
                      <Photo media={m} fill sizes="(min-width: 1024px) 14vw, 25vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                      <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink/0 text-ivory opacity-0 transition duration-500 group-hover:bg-ink/45 group-hover:opacity-100">
                        <Instagram className="size-6" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-stone">From Grandlia&rsquo;s brand unveiling, shared on Instagram.</p>
            </div>
            <div className="lg:col-span-5">
              <p className="eyebrow text-bronze">Find us</p>
              {site.mapEmbedUrl ? (
                <iframe title="Grandlia studio location" src={site.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 aspect-[4/3] w-full border-0 grayscale" />
              ) : (
                <Plate label={site.location} note="Map will appear once the studio address is confirmed" className="mt-8 aspect-[4/3]" />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
