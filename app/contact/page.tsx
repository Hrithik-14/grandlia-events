import { type ReactNode, Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { ArrowRight, ArrowUpRight, Instagram, Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { LocationMap } from "@/components/location-map";
import { PageHero } from "@/components/ui";
import { directionsHref, mapsHref, site, whatsappHref } from "@/content/site";
import { getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Contact",
  description: `Contact Grandlia Events about your wedding, celebration or brand event. Call ${site.phones.map((p) => p.display).join(" or ")}, or send your details on WhatsApp.`,
  path: "/contact",
});

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const next = [
  { title: "We listen", text: "A member of the Grandlia team reviews your details and reaches out personally." },
  { title: "We meet", text: "A conversation, in person or online, about the occasion, the guests and the feeling you want to create." },
  { title: "We imagine", text: "A first creative direction and a clear proposal, shaped entirely around you." },
];

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="py-6">
      <dt className="eyebrow flex items-center gap-3 text-bronze">
        {icon}
        {label}
      </dt>
      <dd className="mt-3 font-serif text-2xl leading-snug">{children}</dd>
    </div>
  );
}

type Services = { slug: string; title: string }[];

/** Reads ?service= so service and portfolio pages can preselect the occasion. */
async function PrefilledForm({ services, searchParams }: { services: Services; searchParams: PageProps<"/contact">["searchParams"] }) {
  const { service } = await searchParams;
  const preset = typeof service === "string" ? service : undefined;
  // Keyed: Next keeps visited routes mounted, and a select's defaultValue only applies on mount.
  return <EnquiryForm key={preset} services={services} defaultService={preset} />;
}

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const services = (await getServices()).map(({ slug, title }) => ({ slug, title }));

  return (
    <>
      <PageHero
        brand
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
          <a href="#your-event" className="btn btn-gold">
            Discuss Your Event <ArrowRight className="size-4" />
          </a>
          <a href={whatsappHref()} {...external} className="btn btn-line">
            <WhatsApp className="size-4" /> Chat on WhatsApp
          </a>
          <a href={site.phones[0].href} className="btn btn-line">
            <Phone className="size-4" /> {site.phones[0].display}
          </a>
        </div>
      </PageHero>

      {/*
        The enquiry form, reached from every "Plan Your Event" button (/contact#your-event). The anchor is the content, not
        the section, and scroll-margin keeps the heading clear of the fixed navigation; the column rises in as the page opens.
      */}
      <section data-contact-zone aria-labelledby="your-event-title" className="section bg-ivory text-ink">
        <div id="your-event" className="container-luxe grid scroll-mt-28 gap-20 lg:grid-cols-12 lg:gap-12">
          <div data-enquiry className="animate-rise lg:col-span-7">
            <p className="eyebrow text-bronze">Plan Your Event</p>
            <h2 id="your-event-title" className="display mt-6 text-title-md">
              Tell us about your occasion.
            </h2>
            <p className="lead mt-6 max-w-xl text-stone">
              Your name, a number to reach you on and the occasion are all we need to begin. We prepare your message for WhatsApp;
              nothing is stored on this website.
            </p>
            <div className="mt-12">
              <Suspense fallback={<EnquiryForm services={services} />}>
                <PrefilledForm services={services} searchParams={searchParams} />
              </Suspense>
            </div>
          </div>

          {/* Only confirmed details are listed; email appears once Grandlia supplies it (site.ts). */}
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="display text-title-sm">Speak to the team</h2>
            <dl className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
              <Row icon={<Phone className="size-4" />} label="Call">
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="link-line block w-fit">
                    {p.display}
                  </a>
                ))}
              </Row>
              <Row icon={<WhatsApp className="size-4" />} label="WhatsApp">
                <a href={whatsappHref()} {...external} className="link-line">
                  Message us on WhatsApp
                </a>
              </Row>
              {site.email && (
                <Row icon={<Mail className="size-4" />} label="Email">
                  <a href={`mailto:${site.email}`} className="link-line break-all">
                    {site.email}
                  </a>
                </Row>
              )}
              <Row icon={<Instagram className="size-4" />} label="Instagram">
                <a href={site.instagram.url} {...external} className="link-line">
                  {site.instagram.handle}
                </a>
              </Row>
              <Row icon={<MapPin className="size-4" />} label="Based in">
                <a href="#location" className="link-line">
                  {site.location}
                </a>
                <span className="mt-1 block font-sans text-base text-stone">Events across {site.serviceArea}</span>
              </Row>
            </dl>

            <h2 className="eyebrow mt-16 text-bronze">What happens next</h2>
            <ol className="mt-8 space-y-8">
              {next.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-t border-ink/10 pt-6">
                  <span className="font-serif text-2xl text-bronze italic">{i + 1}</span>
                  <div>
                    <h3 className="display text-3xl">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-stone">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Location: the address and Google Maps links always; the interactive map when the API key works (LocationMap). */}
      <section id="location" aria-labelledby="location-title" className="section scroll-mt-16 bg-ink">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Find Us</p>
            <h2 id="location-title" className="display mt-6 text-title-md">
              {site.address.locality}, <em className="text-gold">{site.address.district}.</em>
            </h2>
            <address className="mt-8 border-l border-gold/40 pl-5 text-lg leading-relaxed text-ivory/80 not-italic">
              {site.name}
              <br />
              {site.address.locality}, {site.address.district}
              <br />
              {site.address.region}, {site.address.country}
            </address>
            <p className="mt-6 text-sm leading-relaxed text-mist">Events across {site.serviceArea}.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold rounded-full">
                <MapPin className="size-4" /> Get Directions
              </a>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-sweep rounded-full">
                Google Maps <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="relative aspect-[4/3] overflow-hidden border border-gold/25 bg-charcoal sm:aspect-[16/10]">
              <LocationMap center={site.map} label={`${site.address.locality}, ${site.address.district}, ${site.address.region}`} mapsHref={mapsHref} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
