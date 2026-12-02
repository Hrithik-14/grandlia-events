"use client";

import { useState } from "react";
import type { EventGroup, PortfolioEvent } from "@/content/types";
import { cn } from "@/lib/utils";
import { EventCard, EventFeature } from "./event-card";

type Props = {
  events: PortfolioEvent[];
  groups: { id: EventGroup; label: string }[];
  /** Service slug → display title. */
  labels: Record<string, string>;
};

export function PortfolioGrid({ events, groups, labels }: Props) {
  const [filter, setFilter] = useState<EventGroup | "all">("all");
  const shown = filter === "all" ? events : events.filter((e) => e.group === filter);
  const features = shown.filter((e) => e.featured);
  const rest = shown.filter((e) => !e.featured);
  const tabs = [{ id: "all" as const, label: "All" }, ...groups];

  return (
    <div>
      {/* Pills: one line that scrolls sideways on phones, wrapping from tablet up. */}
      <div className="flex items-center justify-between gap-6 border-b border-ink/12 pb-8">
        <div
          role="group"
          aria-label="Filter events by category"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((tab) => {
            const count = tab.id === "all" ? events.length : events.filter((e) => e.group === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className="group flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border border-ink/15 px-5 text-[0.6875rem] font-medium tracking-[0.22em] whitespace-nowrap text-stone uppercase transition-colors duration-500 hover:border-ink/40 hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
              >
                {tab.label}
                <span className="font-serif text-sm tracking-normal text-bronze italic group-aria-pressed:text-gold-light">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="hidden shrink-0 font-serif text-lg text-stone italic lg:block">
          {shown.length} {shown.length === 1 ? "story" : "stories"}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "event" : "events"} shown
      </p>

      {/* Keyed by filter so items replay their entrance animation. */}
      <div key={filter} className="mt-12 space-y-16 md:space-y-24">
        {features.map((event) => (
          <div key={event.slug} className="animate-rise">
            <EventFeature event={event} label={labels[event.service]} />
          </div>
        ))}
        {rest.length > 0 && (
          // Editorial rhythm: one wide card, then a staggered portrait pair.
          <ul className="grid gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {rest.map((event, i) => (
              <li
                key={event.slug}
                className={cn("animate-rise", i % 3 === 0 && "md:col-span-2", i % 3 === 2 && "md:mt-24")}
                style={{ animationDelay: `${(i % 6) * 90}ms` }}
              >
                <EventCard event={event} label={labels[event.service]} wide={i % 3 === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
