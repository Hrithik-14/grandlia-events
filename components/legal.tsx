import type { ReactNode } from "react";
import { PageHero, SampleBadge } from "./ui";

export type LegalSection = {
  heading: string;
  body: ReactNode;
  /** A policy decision Grandlia (and its legal adviser) must supply; shown with a "to be confirmed" marker. */
  pending?: boolean;
};

/**
 * Draft legal page for client review. Sections describing how this website actually behaves are factual;
 * sections marked `pending` are company policy that must come from Grandlia. Nothing here is legal advice.
 */
export function LegalDocument({ title, path, intro, sections }: { title: string; path: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ href: path, label: title }]} title={title} intro={intro} />
      <section className="section bg-ivory text-ink">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="border border-dashed border-bronze/50 p-6 lg:sticky lg:top-32">
              <SampleBadge className="text-bronze">Draft for client review</SampleBadge>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                This page has not been approved by Grandlia or reviewed by a legal adviser. Sections marked &ldquo;To be confirmed&rdquo;
                need Grandlia&rsquo;s own policy before launch.
              </p>
              <nav aria-label={`${title} sections`} className="mt-6 border-t border-ink/10 pt-5">
                <ol className="space-y-2 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.heading}>
                      <a href={`#section-${i + 1}`} className="tap link-line text-stone hover:text-ink">
                        {i + 1}. {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
          <div className="space-y-14 lg:col-span-7 lg:col-start-6">
            {sections.map((s, i) => (
              <section key={s.heading} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-title`} className="scroll-mt-32">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="font-sans text-xs tracking-[0.24em] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`section-${i + 1}-title`} className="display text-title-sm">
                    {s.heading}
                  </h2>
                  {s.pending && <SampleBadge className="text-bronze">To be confirmed by Grandlia</SampleBadge>}
                </div>
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-stone">{s.body}</div>
              </section>
            ))}
            <p className="border-t border-ink/10 pt-8 text-sm text-stone">Last updated: to be set when Grandlia approves this page.</p>
          </div>
        </div>
      </section>
    </>
  );
}
