import { PortfolioGrid } from "@/components/portfolio-grid";
import { EnquiryCta } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { eventGroups } from "@/content/services";
import { getEvents, getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Portfolio",
  description: "Weddings, celebrations, brand unveilings and entertainment experiences created by Grandlia Events.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const [events, services] = await Promise.all([getEvents(), getServices()]);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        crumbs={[{ href: "/portfolio", label: "Portfolio" }]}
        title={
          <>
            Moments, <em className="text-gold">composed.</em>
          </>
        }
        intro="Celebrations and brand moments by Grandlia. Entries marked Sample are illustrative concepts showing how each future story will be presented."
      />
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <h2 className="sr-only">Events</h2>
          <PortfolioGrid events={events} groups={eventGroups} labels={labels} />
        </div>
      </section>
      <EnquiryCta title="Imagine your story here." />
    </>
  );
}
