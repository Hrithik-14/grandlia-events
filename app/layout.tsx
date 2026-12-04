import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { QuickContact } from "@/components/quick-contact";
import { RentalsFooter, RentalsHeader, rentalsHello } from "@/components/rentals";
import { Chrome } from "@/components/site-chrome";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { site, whatsappHref } from "@/content/site";
import { getServices } from "@/lib/cms";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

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
  themeColor: "#080808",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Only what the navigation shows is sent to the (client) header, not the whole content library.
  const services = (await getServices()).map(({ slug, title, tagline, group }) => ({ slug, title, tagline, group }));
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-svh flex-col">
        <Chrome
          events={<Header services={services} groups={eventGroups} menuFeature={media.menuFeature} servicesFeature={media.destinationGarden} />}
          rentals={<RentalsHeader />}
        />
        <main id="main" className="flex-1">
          {/* Route changes cross-fade with a gentle rise (Chromium/Safari; instant elsewhere). */}
          <ViewTransition default="none" update="page">
            {children}
          </ViewTransition>
        </main>
        <Chrome events={<Footer />} rentals={<RentalsFooter />} />
        {/* Persistent "Plan Your Event" and WhatsApp contact; Grandlia Rentals keeps its own request form and greeting. */}
        <Chrome events={<QuickContact href={whatsappHref()} plan />} rentals={<QuickContact href={whatsappHref(rentalsHello)} />} />
      </body>
    </html>
  );
}
