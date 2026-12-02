import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Instagram, Phone, WhatsApp } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { site, whatsappHref } from "@/content/site";
import { getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Enquire",
  description: "Tell Grandlia Events about your wedding, celebration or brand event, in India or anywhere in the world.",
  path: "/enquire",
});

const next = [
  { title: "We listen", text: "A member of the Grandlia team reviews your details and reaches out personally." },
  { title: "We meet", text: "A conversation, in person or online, about the occasion, the guests and the feeling you want to create." },
  { title: "We imagine", text: "A first creative direction and a clear proposal, shaped entirely around you." },
];

/** Reads ?service= so service pages can preselect the occasion. */
async function PrefilledForm({ services, searchParams }: { services: { slug: string; title: string }[]; searchParams: PageProps<"/enquire">["searchParams"] }) {
  const { service } = await searchParams;
  return <EnquiryForm services={services} defaultService={typeof service === "string" ? service : undefined} />;
}

export default async function EnquirePage({ searchParams }: PageProps<"/enquire">) {
  const services = (await getServices()).map(({ slug, title }) => ({ slug, title }));

  return (
    <>
      <PageHero
        eyebrow="Enquire"
        crumbs={[{ href: "/enquire", label: "Enquire" }]}
        title={
          <>
            Tell us about <em className="text-gold">your occasion.</em>
          </>
        }
        intro="Share a few details and the Grandlia team will be in touch. The more you tell us, the more personal our first ideas will be."
      />
      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Suspense fallback={<EnquiryForm services={services} />}>
              <PrefilledForm services={services} searchParams={searchParams} />
            </Suspense>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32">
              <h2 className="eyebrow text-bronze">What happens next</h2>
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
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                    <WhatsApp className="size-4" /> WhatsApp
                  </a>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    <Instagram className="size-4" /> Instagram
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
