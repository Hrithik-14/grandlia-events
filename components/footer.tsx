import Link from "next/link";
import { contactHref, site, whatsappHref } from "@/content/site";
import { getNav, getServices } from "@/lib/cms";
import { ArrowRight, ArrowUpRight } from "./icons";
import { Lockup } from "./ui";

export async function Footer() {
  const [services, nav] = await Promise.all([getServices(), getNav()]);
  const heading = "mb-4 text-[0.9375rem] font-medium text-ivory";
  // 44px-tall rows on touch screens; a tighter rhythm from the large breakpoint, where a pointer is precise.
  const link = "inline-flex min-h-11 items-center text-[0.9375rem] text-ivory/75 transition-colors hover:text-gold lg:min-h-9";

  return (
    <footer data-contact-zone className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="container-luxe pt-16 pb-8 lg:pt-20 lg:pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Lockup sizes="(min-width: 1920px) 14vw, 260px" className="h-14 w-auto md:h-16" />
            <p className="mt-7 max-w-sm font-serif text-[1.5rem] leading-snug text-ivory/85">{site.promise}</p>
            <p className="mt-4 text-[0.9375rem] text-mist">{site.serviceArea}</p>
            {/* Full width on phones, so the label never runs past the screen edge. */}
            <Link href={contactHref()} className="btn btn-gold mt-8 w-full sm:w-auto">
              Plan your celebration <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Phones: Explore and Connect side by side, Services below in two columns. */}
          <div className="grid min-w-0 grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:col-span-8">
            <nav aria-label="Footer">
              <h2 className={heading}>Explore</h2>
              <ul>
                {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                  <li key={item.href}>
                    {item.newTab ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${link} gap-1.5`}>
                        {item.label} <ArrowUpRight aria-hidden className="size-3.5" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={item.href} className={link}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="order-last col-span-2 min-w-0 sm:order-none sm:col-span-1">
              <h2 className={heading}>Services</h2>
              <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className={`${link} leading-snug`}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={heading}>Connect</h2>
              <ul>
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className={`${link} max-w-full whitespace-nowrap`}>
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={link}>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                    Instagram
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className={link}>
                      {site.email}
                    </a>
                  </li>
                )}
                <li className="pt-2 text-[0.9375rem] text-mist">{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-ivory/10 pt-6 text-[0.8125rem] leading-relaxed text-mist lg:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <p>© 2026 Grandlia Events. All rights reserved.</p>
            <Link href="/privacy" className="tap link-line inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
              Privacy
            </Link>
            <Link href="/terms" className="tap link-line inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
              Terms
            </Link>
          </div>
          <p className="max-w-md lg:text-center">Photographs captioned &ldquo;Illustrative&rdquo;, and decorative backgrounds, are licensed CC0 stock shown for demonstration only.</p>
          <p className="lg:text-right">Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
