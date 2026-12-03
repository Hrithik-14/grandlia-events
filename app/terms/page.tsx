import { LegalDocument } from "@/components/legal";
import { pageMeta } from "@/lib/utils";

// Draft until Grandlia approves it: kept out of search results and the sitemap.
export const metadata = pageMeta({
  title: "Terms of Use",
  description: "Terms for using the Grandlia Events website (draft for client review).",
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Use"
      path="/terms"
      intro="The terms that apply when you use this website."
      sections={[
        {
          heading: "About this website",
          body: <p>This website introduces Grandlia Events and its services. It is for information and for starting a conversation about an event.</p>,
        },
        {
          heading: "Photography and illustrative content",
          body: (
            <>
              <p>
                Images and film labelled &ldquo;Illustrative&rdquo; are licensed stock media (CC0 or public domain), shown to demonstrate the design.
                They do not depict events organised by Grandlia. Photographs not so labelled are Grandlia&rsquo;s own.
              </p>
              <p>
                Portfolio entries, client experiences, reviews and articles marked as samples or demos are illustrative. They are not records
                of actual events, clients or reviews.
              </p>
            </>
          ),
        },
        {
          heading: "Contacting Grandlia",
          pending: true,
          body: (
            <p>
              Grandlia to confirm the status of a message sent from this website, for example that sending one does not create a booking,
              and that terms for an event are agreed separately in writing.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          pending: true,
          body: <p>Grandlia to confirm ownership of the Grandlia name, logo, photography and written content, and how they may be used.</p>,
        },
        {
          heading: "Liability and governing law",
          pending: true,
          body: <p>To be drafted with Grandlia&rsquo;s legal adviser, including the governing law and jurisdiction.</p>,
        },
      ]}
    />
  );
}
