import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { BrandMark, EnquiryCta, LogoSlots, Testimonials } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, Rosette, SampleBadge } from "@/components/ui";
import { partnerGroups } from "@/content/people";
import { getClientExperiences, getPartners, getServices } from "@/lib/cms";
import { cn, pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Selected Clients & Brand Experiences",
  description: "Companies and brands Grandlia Events has organised events for, the experiences we created, and the partners we create alongside.",
  path: "/clients",
});

const partnerWays = [
  { title: "Venues", text: "Palaces, estates, resorts and halls looking for an event partner who respects the space as much as the celebration." },
  { title: "Artists & performers", text: "Musicians, DJs and performers who want their work staged, lit and presented at its best." },
  { title: "Designers & suppliers", text: "Florists, décor studios, caterers and production houses who share our standard of detail." },
  { title: "Brands", text: "Companies planning launches, activations or hospitality for clients and teams." },
];

export default async function ClientsPage() {
  const [clients, partners, services] = await Promise.all([getClientExperiences(), getPartners(), getServices()]);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));
  const samples = clients.some((c) => c.status === "sample");

  return (
    <>
      <PageHero
        eyebrow="Selected Clients & Brand Experiences"
        crumbs={[{ href: "/clients", label: "Clients" }]}
        title={
          <>
            Brands, and the moments <em className="text-gold">we made for them.</em>
          </>
        }
        intro="Companies and brands Grandlia has organised events for. Each experience is published only once the client has confirmed it."
      />

      {/* Client brand experiences, told as editorial chapters */}
      <section aria-labelledby="experiences" className="section bg-ivory text-ink">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/12 pb-8">
            <h2 id="experiences" className="eyebrow text-bronze">
              Client experiences
            </h2>
            {samples && (
              <p className="max-w-md text-sm leading-relaxed text-stone">
                The entries below are samples showing how confirmed client work will appear. No real brand or relationship is implied.
              </p>
            )}
          </div>

          {clients.length === 0 ? (
            <div className="py-24 text-center">
              <Rosette className="mx-auto size-10 text-bronze" />
              <p className="display mx-auto mt-8 max-w-2xl text-[clamp(1.8rem,3vw,2.6rem)]">Selected client work will be published here once confirmed.</p>
            </div>
          ) : (
            <ol className="mt-16 space-y-24 md:mt-24 md:space-y-32">
              {clients.map((c, i) => (
                <li key={c.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  {c.cover && (
                    <figure data-unveil className={cn("relative aspect-[16/11] overflow-hidden lg:col-span-7", i % 2 === 1 && "lg:col-start-6 lg:row-start-1")}>
                      <Photo media={c.cover} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                      <IllustrativeTag media={c.cover} />
                    </figure>
                  )}
                  <div data-reveal className={cn("lg:col-span-5", i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8", !c.cover && "lg:col-span-8")}>
                    <span className="font-sans text-xs tracking-[0.24em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <div className="mt-6 flex flex-wrap items-center gap-4 text-stone">
                      <BrandMark client={c} />
                      <span className="text-xs font-medium tracking-[0.22em] uppercase">{c.brand}</span>
                    </div>
                    <h3 className="display mt-6 text-[clamp(2.4rem,4vw,3.8rem)]">{c.eventTitle}</h3>
                    <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/12 pt-6">
                      <div>
                        <dt className="eyebrow text-bronze">Category</dt>
                        <dd className="mt-1 font-serif text-xl">{labels[c.service]}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-bronze">Location</dt>
                        <dd className="mt-1 font-serif text-xl">{c.location}</dd>
                      </div>
                    </dl>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      {c.portfolio && (
                        <Link href={`/portfolio/${c.portfolio}`} className="btn btn-ink rounded-full">
                          View the event <ArrowRight className="size-4" />
                        </Link>
                      )}
                      {c.status === "sample" && <SampleBadge className="text-stone">Sample · awaiting confirmation</SampleBadge>}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Collaborators: deliberately separate from clients */}
      <section aria-labelledby="collaborators" className="section border-t border-ink/10 bg-ivory text-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-bronze">Partners & Collaborators</p>
              <h2 id="collaborators" className="display mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">
                Created alongside.
              </h2>
            </div>
            <p className="leading-relaxed text-stone lg:col-span-4 lg:col-start-9">
              The venues, artists and specialists Grandlia works with. They are collaborators, listed separately from clients, and appear
              only with their approval.
            </p>
          </div>
          <div className="mt-16 space-y-16">
            {partnerGroups.map((g) => (
              <div key={g.id} className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="display text-[clamp(2rem,3vw,2.8rem)]">{g.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-stone">{g.description}</p>
                </div>
                <LogoSlots items={partners.filter((p) => p.group === g.id)} className="lg:col-span-8 lg:grid-cols-3" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand text-ink">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-bronze">Collaborate</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">Create with Grandlia.</h2>
            <p className="lead mt-6 text-stone">We are always glad to meet partners who care about the details as much as we do.</p>
            <Link href="/contact" className="btn btn-ink mt-10 rounded-full">
              Start a Conversation <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:col-span-7">
            {partnerWays.map((w) => (
              <li key={w.title} data-reveal className="bg-sand p-8">
                <Rosette className="size-7 text-bronze" />
                <h3 className="display mt-6 text-3xl">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials />
      <EnquiryCta />
    </>
  );
}
