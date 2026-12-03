"use client";

import { useState } from "react";
import type { Article } from "@/content/types";
import { ArticleRow } from "./articles";

/** Journal list with category pills. "All" shows everything except the featured story (it leads the page). */
export function JournalIndex({ articles, featuredSlug }: { articles: Article[]; featuredSlug?: string }) {
  const [category, setCategory] = useState<string | null>(null);
  const categories = [...new Set(articles.map((a) => a.category))];
  const shown = category ? articles.filter((a) => a.category === category) : articles.filter((a) => a.slug !== featuredSlug);
  const tabs = [{ id: null, label: "All", count: articles.length }, ...categories.map((c) => ({ id: c, label: c, count: articles.filter((a) => a.category === c).length }))];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 pb-8">
        <h2 className="display text-title-md">{category ?? "Latest stories"}</h2>
        <div role="group" aria-label="Filter stories by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t) => (
            <button key={t.label} type="button" aria-pressed={category === t.id} onClick={() => setCategory(t.id)} className="group filter-pill">
              {t.label}
              <span className="font-serif text-sm tracking-normal text-bronze italic group-aria-pressed:text-gold-light">{t.count}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "story" : "stories"} shown
      </p>
      {/* Keyed by category so rows replay their entrance. */}
      <div key={category ?? "all"} className="grid gap-x-16 md:grid-cols-2">
        {shown.map((a, i) => (
          <ArticleRow key={a.slug} article={a} className="animate-rise" style={{ animationDelay: `${(i % 6) * 70}ms` }} />
        ))}
      </div>
    </div>
  );
}
