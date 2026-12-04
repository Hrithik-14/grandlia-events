import type { Metadata, Viewport } from "next";
import { Gilda_Display, Jost } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { QuickContact } from "@/components/quick-contact";
import { RentalsFooter, rentalsHello } from "@/components/rentals";
import { RentalsHeader } from "@/components/rentals-header";
import { Chrome } from "@/components/site-chrome";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { contactHref, site, whatsappHref } from "@/content/site";
import { getNav, getServices } from "@/lib/cms";
import "./globals.css";

// Display face: Gilda Display (one roman weight), chosen for its hairline contrast beside the Grandlia wordmark.
const serif = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

const sans = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Grandlia Events · Extraordinary Events, Exceptional Experiences",
    template: "%s · Grandlia Events",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0e0c0a",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Only what the navigation shows is sent to the (client) header, not the whole content library.
  const [allServices, nav] = await Promise.all([getServices(), getNav()]);
  const services = allServices.map(({ slug, title, tagline, group }) => ({ slug, title, tagline, group }));
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-svh flex-col">
        <Chrome
          events={<Header nav={nav} services={services} groups={eventGroups} menuFeature={media.menuFeature} servicesFeature={media.destinationGarden} />}
          rentals={<RentalsHeader />}
        />
        <main id="main" className="flex-1">
          {/* Route changes cross-fade with a gentle rise (Chromium/Safari; instant elsewhere). */}
          <ViewTransition default="none" update="page">
            {children}
          </ViewTransition>
        </main>
        <Chrome events={<Footer />} rentals={<RentalsFooter />} />
        {/* Persistent WhatsApp contact (proposal: WhatsApp and click-to-call on every page). */}
        <Chrome
          events={<QuickContact href={whatsappHref()} actionHref={contactHref()} />}
          rentals={<QuickContact href={whatsappHref(rentalsHello)} actionHref="/rentals#rental-request" actionLabel="Request rentals" />}
        />
      </body>
    </html>
  );
}
