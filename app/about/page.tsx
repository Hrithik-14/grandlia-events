import Link from "next/link";
import { EnquiryCta, Process } from "@/components/sections";
import { IllustrativeTag, PageHero, Photo, Plate, Rosette, SampleBadge, SectionIntro } from "@/components/ui";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "About",
  description:
    "Grandlia is an event house for weddings, private celebrations and brand experiences, built on one belief: the moments that matter most deserve to be imagined boldly and delivered flawlessly.",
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

// Portrait frames for the expertise panels, one per family of services.
const expertiseImages = {
  weddings: media.weddingGardenNight,
  celebrations: media.birthdayGold,
  corporate: media.launchHaze,
  entertainment: media.djStage,
};

export default async function AboutPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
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
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Capped at the photo's native 480px width so it is never upscaled. */}
          <figure data-reveal className="mx-auto w-full max-w-[30rem] lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Photo media={media.unveilingMoment} fill quality={90} sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
            </div>
            <figcaption className="mt-4 text-xs tracking-[0.24em] text-stone uppercase">The day the Grandlia name was unveiled</figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-bronze">Our Story</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,4.6vw,4.5rem)]">Celebrations as beautiful as your dream.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
              <p>
                Grandlia exists to keep one simple promise: to make every celebration as beautiful as the dream behind it.
              </p>
              <p>
                We are an event house, not a supplier list. Designers, planners, production specialists and hosts work as one
                team for families, founders and brands who expect more than decoration, in India and around the world.
              </p>
            </div>
            <div className="mt-10 border border-dashed border-bronze/40 p-6">
              <SampleBadge className="text-bronze">Content to be supplied</SampleBadge>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Grandlia&rsquo;s founding story, milestones and the people behind the name will be told here, in their own
                words.
              </p>
            </div>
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
              <p className="display mt-8 text-[clamp(2rem,3.4vw,3.1rem)] leading-tight">{item.text}</p>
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
          <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:flex lg:h-[36rem]">
            {eventGroups.map((g) => {
              const m = expertiseImages[g.id];
              return (
                <li
                  key={g.id}
                  className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-7 transition-[flex-grow] duration-1000 ease-luxe lg:min-h-0 lg:flex-1 lg:hover:flex-[1.7] lg:focus-within:flex-[1.7]"
                >
                  <Photo media={m} fill sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-1400 ease-luxe group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
                  <IllustrativeTag media={m} className="top-4 right-4 bottom-auto left-auto" />
                  <h3 className="display text-[clamp(2rem,2.6vw,2.6rem)]">{g.label}</h3>
                  <ul className="mt-5 space-y-2 border-t border-gold/30 pt-5">
                    {services
                      .filter((s) => s.group === g.id)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="text-sm text-ivory/80 transition-colors hover:text-gold-light">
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

      {/* Creativity & execution */}
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <SectionIntro
              tone="light"
              eyebrow="Creativity & Execution"
              title={
                <>
                  Imagined with artistry. <em className="text-bronze">Delivered with precision.</em>
                </>
              }
              className="lg:col-span-8"
            />
            <p className="lead text-stone lg:col-span-4">
              Great ideas are only half of an extraordinary event. The other half is the discipline to deliver them exactly as
              imagined.
            </p>
          </div>
          <Process className="mt-16" />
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

      {/* People */}
      <section className="section bg-charcoal">
        <div className="container-luxe grid items-end gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro
              eyebrow="The People"
              title="The team behind the name."
              lead="Portraits and profiles of Grandlia's founders and team will appear here, introduced in their own words."
            />
            <SampleBadge className="mt-8 text-mist">Content to be supplied</SampleBadge>
          </div>
          <ul className="grid grid-cols-3 gap-3 md:gap-5 lg:col-span-6 lg:col-start-7">
            {[1, 2, 3].map((n) => (
              <li key={n} data-reveal style={{ animationDelay: `${n * 80}ms` }}>
                <Plate note="Portrait" className="aspect-[3/4]" />
                <p className="mt-4 text-[0.625rem] tracking-[0.2em] text-mist uppercase">Name · Role</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCta title="Your celebration starts with a conversation." />
    </>
  );
}
