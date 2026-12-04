import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { ContactCta } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, Rosette, SectionIntro } from "@/components/ui";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "About",
  description:
    "Grandlia is an event house for weddings, entertainment, brand experiences and private celebrations, built on one belief: the moments that matter most deserve to be imagined boldly and delivered flawlessly.",
  path: "/about",
});

const principles = [
  { title: "Story before styling", text: "We begin with who you are and what the day should mean. Colour, flowers and light follow the story, never the other way round." },
  { title: "Precision you never see", text: "Behind every effortless moment is a rehearsed plan, a contingency and a team member in the right place. Guests feel only the ease." },
  { title: "Hospitality, always", text: "An event is measured by how people feel. We design for every guest, from the eldest family member to the youngest." },
];

const capabilities = [
  "Concept and design direction",
  "Production and supplier management",
  "Guest experience and hospitality",
  "On-ground event direction",
];

// The Grandlia logo unveiling, told only on this page. TODO(client): approve the story, which was drafted for the
// site from the photographs (the AK Group line comes from the brief); the sign in the photographs carries the Grandlia Events and Grandlia Rentals logo.
const unveiling = {
  photos: [media.unveilingVenue, media.unveilingDrape, media.unveilingGuests, media.unveilingMoment],
  story: [
    "Every brand has a first public moment. For Grandlia, it was staged with the restraint we bring to every celebration: one setting, one gesture, and nothing that did not need to be there.",
    "The sign, bearing the Grandlia Events and Grandlia Rentals logo, stood on a timber easel before the white façade and palms of a heritage palace, wrapped in champagne satin above a red carpet. As the drape fell, the gathered guests saw the name for the first time, framed by the quiet grandeur of the palace grounds.",
    "Ak Musthafa, CEO of AK Group, is associated with the Grandlia unveiling.",
    "It was a small ceremony, but it holds the idea behind all of our work: an occasion should look effortless, feel personal and be remembered exactly as it was intended.",
  ],
  details: [
    { label: "Occasion", value: "Logo unveiling" },
    { label: "Revealed", value: "Grandlia Events & Grandlia Rentals" },
    { label: "Setting", value: "Heritage palace grounds" },
    { label: "Signature moment", value: "A satin-draped reveal" },
  ],
};

// Portrait frames for the expertise panels, one per family of services.
const expertiseImages = {
  weddings: media.weddingGardenNight,
  celebrations: media.birthdayGold,
  corporate: media.corporateAuditorium,
  entertainment: media.djStage,
};

export default async function AboutPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        brand
        eyebrow="About Grandlia"
        crumbs={[{ href: "/about", label: "About" }]}
        title={
          <>
            An event house built on <em className="text-gold">a single belief.</em>
          </>
        }
        intro="That the moments which matter most deserve to be imagined boldly and delivered flawlessly, for the people who will remember them for a lifetime."
      />

      {/* Brand introduction */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-10 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="eyebrow text-bronze">Our Story</p>
            <h2 className="display mt-6 text-title-lg">Celebrations as beautiful as your dream.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-stone lg:col-span-6 lg:col-start-7 lg:pt-14">
            <p>
              Grandlia exists to keep one simple promise: to make every celebration as beautiful as the dream behind it.
            </p>
            <p>
              We are an event house, not a supplier list. Designers, planners, production specialists and hosts work as one
              team for families, founders and brands who expect more than decoration, in India and around the world.
            </p>
            {/* TODO(client): founding story and milestones, in Grandlia's own words, go here once supplied. */}
          </div>
        </div>
      </section>

      {/*
        The Grandlia logo unveiling: Grandlia's own photographs and the only place on the site that tells this story
        (the old portfolio and journal URLs redirect here). Details are limited to what the photographs show.
        TODO(client): confirm Ak Musthafa's spelling, honorific, title and part in the unveiling (no honorific until then, and
        no photo caption names anyone); venue name, date and anyone else to credit.
      */}
      <section id="unveiling" aria-labelledby="unveiling-title" className="section scroll-mt-24 bg-charcoal">
        <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">A Brand Memory</p>
              <h2 id="unveiling-title" className="display mt-6 text-title-lg">
                The day the Grandlia name was <em className="text-gold">unveiled.</em>
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ivory/75">
                {unveiling.story.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/10 pt-8">
                {unveiling.details.map((d) => (
                  <div key={d.label}>
                    <dt className="eyebrow">{d.label}</dt>
                    <dd className="mt-1 font-serif text-xl text-ivory/90">{d.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-xs tracking-[0.2em] text-mist uppercase">Grandlia&rsquo;s own photography</p>
            </div>
          </div>
          {/* px cap: two columns of at most ~436px keep the 480×640 originals at or below native size on every screen. */}
          <div className="w-full max-w-[896px] lg:col-span-7 lg:ml-auto">
            <Gallery images={unveiling.photos} title="The Grandlia logo unveiling" />
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section bg-ink">
        <div className="container-luxe grid gap-16 md:grid-cols-2 md:gap-0">
          {[
            {
              label: "Vision",
              text: "To be the name discerning hosts trust with their most meaningful moments, at home and around the world.",
            },
            {
              label: "Mission",
              text: "To design and deliver events of exceptional beauty and precision, through one dedicated team that carries every celebration from first conversation to final farewell.",
            },
          ].map((item, i) => (
            <div key={item.label} data-reveal className={i === 1 ? "md:border-l md:border-gold/20 md:pl-16" : "md:pr-16"}>
              <p className="eyebrow">{item.label}</p>
              <p className="display mt-8 text-title-md leading-tight">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Event philosophy */}
      <section className="section bg-sand text-ink">
        <div className="container-luxe">
          <SectionIntro tone="light" align="center" eyebrow="Our Philosophy" title="Three convictions behind every event." />
          <ul className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            {principles.map((p) => (
              <li key={p.title} data-reveal className="text-center">
                <Rosette className="mx-auto size-10 text-bronze" />
                <h3 className="display mt-8 text-3xl md:text-4xl">{p.title}</h3>
                <p className="mx-auto mt-5 max-w-xs leading-relaxed text-stone">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Event expertise: four families of work; the hovered or focused panel widens on desktop (CSS only) */}
      <section className="section bg-charcoal">
        <div className="container-luxe">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <SectionIntro eyebrow="Our Expertise" title="Four worlds, one standard." className="lg:col-span-7" />
            <p className="lead text-ivory/70 lg:col-span-4 lg:col-start-9">
              Weddings, private celebrations, brand events and nights of entertainment, each with its own language, all delivered by one team.
            </p>
          </div>
          <ul className="mt-16 grid gap-3 sm:grid-cols-2 xl:flex xl:h-[36rem]">
            {eventGroups.map((g) => {
              const m = expertiseImages[g.id];
              return (
                <li
                  key={g.id}
                  className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-7 transition-[flex-grow] duration-1000 ease-luxe xl:min-h-0 xl:flex-1 xl:hover:flex-[1.7] xl:focus-within:flex-[1.7]"
                >
                  <Photo media={m} fill sizes="(min-width: 1280px) 34vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
                  <IllustrativeTag media={m} className="top-4 right-4 bottom-auto left-auto" />
                  <h3 className="display text-title-sm">{g.title}</h3>
                  <ul className="mt-5 space-y-2 border-t border-gold/30 pt-5">
                    {services
                      .filter((s) => s.group === g.id)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="tap text-sm text-ivory/80 transition-colors hover:text-gold-light">
                            {s.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Global capability */}
      <section className="section relative isolate overflow-hidden bg-ink">
        <Rosette className="absolute top-1/2 -left-40 -z-10 size-[34rem] -translate-y-1/2 text-gold/10" />
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <figure data-unveil className="relative aspect-[4/5] overflow-hidden lg:col-span-4 lg:row-span-2">
            <Photo media={media.venuePalaceHall} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            <IllustrativeTag media={media.venuePalaceHall} />
          </figure>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionIntro
              eyebrow="India & Worldwide"
              title="The same standard, wherever you celebrate."
              lead="A palace in Kerala, a beach overseas or a ballroom in another city: the place changes, the approach does not. One team carries the vision from the first sketch to the final guest’s farewell."
            />
          </div>
          <ul className="self-end border-t border-ivory/10 lg:col-span-7 lg:col-start-6">
            {capabilities.map((c) => (
              <li key={c} data-reveal className="flex items-center justify-between border-b border-ivory/10 py-6">
                <span className="font-serif text-2xl md:text-3xl">{c}</span>
                <Rosette className="size-5 shrink-0 text-gold" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TODO(client): a "The people" section (founders and team: portraits, names, roles) once Grandlia supplies them. */}

      <ContactCta title="Your celebration starts with a conversation." />
    </>
  );
}
