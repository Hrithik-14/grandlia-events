"use client";

import { useState } from "react";
import type { RentalCategory, RentalItem } from "@/content/types";
import { ArrowRight } from "./icons";
import { IllustrativeTag, Photo, SampleBadge, SectionIntro } from "./ui";

/**
 * The category grid and the collection beneath it. "Explore" on a category is a plain link to #collection
 * (it still scrolls without JavaScript) that also narrows the collection to that category.
 */
export function RentalsCatalogue({ categories, items }: { categories: RentalCategory[]; items: RentalItem[] }) {
  const [filter, setFilter] = useState("all");
  const titles = Object.fromEntries(categories.map((c) => [c.slug, c.title]));
  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);
  const tabs = [{ slug: "all", title: "All pieces" }, ...categories.filter((c) => items.some((i) => i.category === c.slug))];
  const samples = items.some((i) => i.sample);

  return (
    <>
      <section id="categories" aria-labelledby="categories-title" className="section scroll-mt-16 bg-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">The collections</p>
              <h2 id="categories-title" className="display mt-6 text-title-lg">
                Eight collections, <em className="text-gold">one eye for detail.</em>
              </h2>
            </div>
            <p className="lead text-ivory/70 lg:col-span-5">
              Stages, furniture, décor and light: the families of pieces that turn a venue into a setting. Choose a collection to see
              an example, or tell us what you have in mind.
            </p>
          </div>

          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {categories.map((c, i) => (
              <li key={c.slug} className="group relative">
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal sm:aspect-[4/5]">
                  <Photo
                    media={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1920px) 22vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
                  <IllustrativeTag media={c.image} className="top-3 right-3 bottom-auto left-auto" />
                  <span className="absolute bottom-4 left-5 font-serif text-lg text-gold-light italic">No. {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="display mt-6 text-title-xs">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{c.description}</p>
                {/* static + ::after inset-0: the whole card (the relative <li>) is the link's hit area. */}
                <a
                  href="#collection"
                  onClick={() => setFilter(items.some((it) => it.category === c.slug) ? c.slug : "all")}
                  className="link-line link-cta static mt-5 text-gold group-hover:text-gold-light after:inset-0"
                >
                  Explore <span className="sr-only">{c.title}</span> <ArrowRight className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="collection" aria-labelledby="collection-title" className="section scroll-mt-16 bg-ivory text-ink">
        <div className="container-luxe">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <SectionIntro tone="light" eyebrow="Featured collection" title="Pieces, considered." className="lg:col-span-7" />
            {samples && (
              <p className="border-l-2 border-bronze/50 pl-5 text-sm leading-relaxed text-stone lg:col-span-5">
                <span className="font-medium text-ink">Illustrative examples.</span> These photographs show the kind of piece in each
                collection; they are not confirmed Grandlia inventory, and no availability or pricing is implied. Tell us what you need
                and the Grandlia team will reply personally.
              </p>
            )}
          </div>

          <div role="group" aria-label="Filter the collection" className="-mx-5 mt-14 flex gap-2 overflow-x-auto border-b border-ink/12 px-5 pb-8 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {tabs.map((t) => (
              <button key={t.slug} type="button" aria-pressed={filter === t.slug} onClick={() => setFilter(t.slug)} className="filter-pill">
                {t.title}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {shown.length} {shown.length === 1 ? "piece" : "pieces"} shown
          </p>

          {/* Keyed by filter so the cards replay their entrance. */}
          <ul key={filter} className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((item, i) => (
              <li key={item.slug} className="animate-rise" style={{ animationDelay: `${(i % 8) * 60}ms` }}>
                <article className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[4/5]">
                    <Photo
                      media={item.image}
                      fill
                      sizes="(min-width: 1920px) 22vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <IllustrativeTag media={item.image} />
                  </div>
                  <p className="eyebrow mt-6 text-bronze">{titles[item.category]}</p>
                  <h3 className="display mt-3 text-title-xs">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{item.description}</p>
                  {/* Availability appears only once Grandlia has verified it for a real piece. */}
                  {item.availability && !item.sample && <p className="mt-3 text-xs tracking-[0.2em] text-ink uppercase">{item.availability}</p>}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-ink/10 pt-5">
                    {item.sample && <SampleBadge className="text-stone">Illustrative example</SampleBadge>}
                    <a
                      href="#rental-request"
                      data-rental-category={item.category}
                      data-rental-item={item.name}
                      className="link-line link-cta text-ink"
                    >
                      Request <span className="sr-only">the {item.name}</span> <ArrowRight className="size-4" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
