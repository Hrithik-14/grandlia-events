import { PortfolioGrid } from "@/components/portfolio-grid";
import { ContactCta } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { portfolioCategories } from "@/content/services";
import { getEvents, getServices } from "@/lib/cms";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Portfolio · Previous Events",
  description: "Previous events by Grandlia Events: weddings, celebrations, brand unveilings and entertainment experiences.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const [events, services] = await Promise.all([getEvents(), getServices()]);
  const labels = Object.fromEntries(services.map((s) => [s.slug, s.title]));

  return (
    <>
      <PageHero
        eyebrow="Previous Events"
        crumbs={[{ href: "/portfolio", label: "Portfolio" }]}
        title={
          <>
            Moments, <em className="text-gold">composed.</em>
          </>
        }
        intro="Celebrations and brand moments by Grandlia, each told with its photographs, its setting and the service behind it. Entries marked Sample are illustrative concepts showing how future stories will be presented."
      />
      <section className="section bg-ivory text-ink">
        <div className="container-luxe">
          <h2 className="sr-only">Events</h2>
          <PortfolioGrid events={events} categories={portfolioCategories} labels={labels} />
        </div>
      </section>
      <ContactCta title="Imagine your story here." />
    </>
  );
}
