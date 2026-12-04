"use client";

import { useState } from "react";
import type { PortfolioEvent } from "@/content/types";
import { EventCard } from "./event-card";

type Props = {
  events: PortfolioEvent[];
  categories: { id: string; label: string; services: string[] }[];
  /** Service slug → display title. */
  labels: Record<string, string>;
};

/**
 * Portfolio gallery (Portfolio and Testimonials pages): category pills over one even grid of identical cards, with
 * photograph, category, location and title. Data order is display order, so Grandlia's real (featured) events lead.
 */
export function PortfolioGrid({ events, categories, labels }: Props) {
  const [filter, setFilter] = useState("all");
  const inCategory = (id: string) => events.filter((e) => categories.find((c) => c.id === id)?.services.includes(e.service));
  const shown = filter === "all" ? events : inCategory(filter);
  const tabs = [{ id: "all", label: "All", count: events.length }, ...categories.map((c) => ({ ...c, count: inCategory(c.id).length })).filter((c) => c.count > 0)];

  return (
    <div>
      {/* Pills: one line that scrolls sideways on phones, wrapping from tablet up. */}
      <div className="border-b border-ink/12 pb-8">
        <div
          role="group"
          aria-label="Filter events by category"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={filter === tab.id} onClick={() => setFilter(tab.id)} className="group filter-pill">
              {tab.label}
              <span className="font-serif text-sm tracking-normal text-bronze italic group-aria-pressed:text-gold-light">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "event" : "events"} shown
      </p>

      {/* Keyed by filter so items replay their entrance animation. */}
      <ul key={filter} className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
        {shown.map((event, i) => (
          <li key={event.slug} className="animate-rise" style={{ animationDelay: `${(i % 6) * 70}ms` }}>
            <EventCard event={event} label={labels[event.service]} variant="landscape" tone="light" compact />
          </li>
        ))}
      </ul>
    </div>
  );
}
