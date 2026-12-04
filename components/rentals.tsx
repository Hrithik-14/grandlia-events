import Image from "next/image";
import Link from "next/link";
import { site, whatsappHref } from "@/content/site";
import logo from "@/public/brand/grandlia-logo.png";
import { ArrowRight, Instagram } from "./icons";

/** Opening line of WhatsApp messages started from the Rentals pages. */
export const rentalsHello = "Hello Grandlia, I would like to ask about event rentals.";

/** The Rentals page's sections, shared by the header, its menu and the footer. */
export const rentalsSections = [
  { href: "#categories", label: "Collections" },
  { href: "#collection", label: "Featured" },
  { href: "#why", label: "Why Rentals" },
];

export function RentalsFooter() {
  const heading = "mb-4 text-[0.9375rem] font-medium text-ivory";
  const link = "inline-flex min-h-11 items-center text-[0.9375rem] text-ivory/75 transition-colors hover:text-gold lg:min-h-9";
  return (
    <footer data-contact-zone className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* The supplied master logo, which names both businesses. */}
            <Image src={logo} alt="Grandlia Rentals & Events" sizes="(min-width: 1920px) 12vw, 280px" className="h-12 w-auto md:h-14" />
            <p className="display mt-10 text-title-sm">{site.rentals.name}</p>
            <p className="mt-3 max-w-sm font-serif text-xl leading-snug text-ivory/75">{site.rentals.line}</p>
            <a href="#rental-request" className="btn btn-gold mt-10 w-full sm:w-auto">
              Request rentals <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Rentals footer">
              <h2 className={heading}>Rentals</h2>
              <ul>
                {[...rentalsSections, { href: "#rental-request", label: "Your request" }].map((s) => (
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
              <ul>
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
              <ul>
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
                <li className="pt-2 text-[0.9375rem] text-mist">{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-t border-ivory/10 pt-7 text-[0.8125rem] leading-relaxed text-mist lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© 2026 Grandlia. All rights reserved.</p>
            <Link href="/privacy" className="tap link-line hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="tap link-line hover:text-gold">
              Terms
            </Link>
          </div>
          <p className="max-w-md lg:text-center">Photographs captioned &ldquo;Illustrative&rdquo; are licensed CC0 stock photography shown for demonstration only, not Grandlia inventory.</p>
          <p className="lg:text-right">Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
