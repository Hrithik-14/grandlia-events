import Image from "next/image";
import Link from "next/link";
import { site, whatsappHref } from "@/content/site";
import logo from "@/public/brand/grandlia-logo.png";
import wordmark from "@/public/brand/grandlia-wordmark.png";
import { ArrowRight, Instagram } from "./icons";

/** Opening line of WhatsApp messages started from the Rentals pages. */
export const rentalsHello = "Hello Grandlia, I would like to ask about event rentals.";

const sections = [
  { href: "#categories", label: "Collections" },
  { href: "#collection", label: "Featured" },
  { href: "#why", label: "Why Rentals" },
];

/**
 * Grandlia Rentals header: the Grandlia wordmark with a "Rentals" tag (a typographic label beside the real
 * wordmark, not a redrawn logo), the page's sections, a way back to Grandlia Events and the rental request form.
 * Same floating capsule as the Events header (.nav-shell), left-aligned so the two read as related but distinct.
 */
export function RentalsHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="nav-shell">
        <div className="nav-row container-luxe flex items-center justify-between gap-4 sm:gap-6">
          <Link href={site.rentals.url} aria-label={`${site.rentals.name}, top of page`} className="nav-logo flex shrink-0 items-center gap-3 sm:gap-4">
            <Image src={wordmark} alt="" sizes="(min-width: 1920px) 7vw, 160px" loading="eager" className="h-7 w-auto sm:h-8 lg:h-10" />
            <span aria-hidden className="h-6 w-px bg-gold/45 sm:h-7 lg:h-8" />
            <span aria-hidden className="text-[0.625rem] font-medium tracking-[0.28em] text-gold uppercase sm:text-[0.6875rem] sm:tracking-[0.32em]">
              Rentals
            </span>
          </Link>
          <nav aria-label="Rentals" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {sections.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="nav-link">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-7">
            <Link href="/" className="nav-link hidden xl:inline-block">
              Grandlia Events
            </Link>
            <a href="#rental-request" className="btn btn-sweep btn-sm hidden sm:inline-flex">
              Request Rentals
            </a>
            {/* Phones: a text link keeps the bar on one line down to 320px; ::after gives it a 44px tap height. */}
            <a href="#rental-request" className="link-line link-cta text-[0.6875rem] text-ivory sm:hidden">
              Request
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function RentalsFooter() {
  const heading = "eyebrow mb-6";
  const link = "tap text-ivory/75 transition-colors hover:text-gold";
  return (
    <footer data-contact-zone className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* The supplied master logo, which names both businesses. */}
            <Image src={logo} alt="Grandlia Rentals & Events" sizes="(min-width: 1920px) 12vw, 280px" className="h-12 w-auto md:h-14" />
            <p className="display mt-10 text-title-sm">{site.rentals.name}</p>
            <p className="mt-3 max-w-sm font-serif text-xl leading-snug text-ivory/75 italic">{site.rentals.line}</p>
            <a href="#rental-request" className="btn btn-gold mt-10 rounded-full">
              Request Rentals <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Rentals footer">
              <h2 className={heading}>Rentals</h2>
              <ul className="space-y-3">
                {[...sections, { href: "#rental-request", label: "Your Request" }].map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className={link}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Grandlia Events">
              <h2 className={heading}>Grandlia Events</h2>
              <ul className="space-y-3">
                {[
                  { href: "/", label: "Main website" },
                  { href: "/services", label: "Event services" },
                  { href: "/portfolio", label: "Portfolio" },
                  { href: "/contact", label: "Contact Grandlia" },
                ].map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className={link}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="col-span-2 sm:col-span-1">
              <h2 className={heading}>Connect</h2>
              <ul className="space-y-3">
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className={link}>
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={whatsappHref(rentalsHello)} target="_blank" rel="noopener noreferrer" className={link}>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}>
                    <Instagram className="size-4" /> {site.instagram.handle}
                  </a>
                </li>
                <li className="pt-3 text-mist">{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-t border-ivory/10 pt-8 text-xs tracking-wide text-mist lg:grid-cols-[1fr_auto_1fr] lg:items-start">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© 2026 Grandlia. All rights reserved.</p>
            <Link href="/privacy" className="tap link-line hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="tap link-line hover:text-gold">
              Terms
            </Link>
          </div>
          <p className="max-w-md lg:text-center">Images tagged &ldquo;Illustrative&rdquo; are licensed CC0 stock photography shown for demonstration only, not Grandlia inventory.</p>
          <p className="lg:text-right">Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
