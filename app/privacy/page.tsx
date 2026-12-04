import { LegalDocument } from "@/components/legal";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/utils";

// Draft until Grandlia approves it: kept out of search results and the sitemap.
export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How the Grandlia Events website handles personal information (draft for client review).",
  path: "/privacy",
  noIndex: true,
});

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      path="/privacy"
      intro="How this website handles the information you share with Grandlia Events."
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is operated by {site.name}. You can reach us on {site.phones.map((p) => p.display).join(" or ")}, on WhatsApp, or
              on Instagram at {site.instagram.handle}. A dedicated contact for privacy questions will be added here.
            </p>
          ),
        },
        {
          heading: "What this website collects",
          body: (
            <>
              <p>
                The contact form (Plan Your Event) and the rental request form do not send or store your details on this website. What you type stays in your browser and is used
                only to prepare a WhatsApp message. Nothing is shared until you choose to send that message. The country flags in the phone field are served by this website.
              </p>
              <p>
                When you send it, your message is delivered through WhatsApp, which processes it under its own terms and privacy policy.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies and analytics",
          body: (
            <p>
              This website does not currently set cookies or use analytics or advertising trackers. If that changes, this section will be
              updated before any such tool is introduced.
            </p>
          ),
        },
        {
          heading: "Links to other services",
          body: (
            <p>
              Links to WhatsApp, Instagram, Google Maps and social sharing open those services, which have their own privacy practices. Fonts
              and images on this website are served from this website itself. The map on the Contact page is provided by Google Maps: it loads
              from Google only when you scroll to it, and Google handles that request under its own privacy policy.
            </p>
          ),
        },
        {
          heading: "How Grandlia uses the information you share",
          pending: true,
          body: (
            <p>
              Grandlia to describe how messages received on WhatsApp or by phone are used, who can access them, and how long they are kept.
            </p>
          ),
        },
        {
          heading: "Your choices and rights",
          pending: true,
          body: (
            <p>
              Grandlia to describe how you can ask to see, correct or delete information you have shared, and how to raise a concern.
              Applicable law, such as India&rsquo;s Digital Personal Data Protection Act, 2023, should be reviewed with Grandlia&rsquo;s legal
              adviser before this page is published.
            </p>
          ),
        },
      ]}
    />
  );
}
