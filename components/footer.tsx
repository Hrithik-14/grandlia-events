import Link from "next/link";
import { nav, site, whatsappHref } from "@/content/site";
import { getServices } from "@/lib/cms";
import { ArrowRight, ArrowUpRight, Instagram } from "./icons";
import { Lockup } from "./ui";

export async function Footer() {
  const services = await getServices();
  const heading = "eyebrow mb-6";
  const link = "tap text-ivory/75 transition-colors hover:text-gold";

  return (
    <footer data-contact-zone className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-20 grid items-center gap-6 border-b border-ivory/10 pb-16 md:grid-cols-[1fr_auto]"
        >
          <span>
            <span className="eyebrow block">Follow the story</span>
            <span className="display mt-3 block text-title-md transition-colors group-hover:text-gold-light">{site.instagram.handle}</span>
          </span>
          {/* A plain link: the photographs it once previewed already appear on the pages above. */}
          <span className="inline-flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.24em] text-gold uppercase">
            <Instagram className="size-5" /> Follow on Instagram
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </a>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Lockup sizes="(min-width: 1920px) 14vw, 260px" className="h-14 w-auto md:h-16" />
            <p className="mt-8 max-w-sm font-serif text-2xl leading-snug text-ivory/80 italic">{site.promise}</p>
            <p className="eyebrow mt-8">{site.serviceArea}</p>
          </div>

          {/* Phones: Explore and Connect side by side, Services below in two columns. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label="Footer">
              <h2 className={heading}>Explore</h2>
              <ul className="space-y-3">
                {[{ href: "/", label: "Home" }, ...nav].map((item) => (
                  <li key={item.href}>
                    {item.newTab ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1.5`}>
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
            <div className="order-last col-span-2 sm:order-none sm:col-span-1">
              <h2 className={heading}>Services</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className={link}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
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
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={link}>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                    Instagram {site.instagram.handle}
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className={link}>
                      {site.email}
                    </a>
                  </li>
                )}
                <li className="pt-3 text-mist">{site.location}</li>
              </ul>
              <Link href="/contact" className="btn btn-gold mt-8">
                Get in Touch <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        <Lockup alt="" quality={60} sizes="(min-width: 1200px) 72rem, 100vw" className="pointer-events-none mx-auto mt-16 h-auto w-full max-w-6xl opacity-[0.06] select-none lg:mt-24" />

        <div className="mt-10 grid gap-4 border-t border-ivory/10 pt-8 text-xs tracking-wide text-mist lg:grid-cols-[1fr_auto_1fr] lg:items-start">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© 2026 Grandlia Events. All rights reserved.</p>
            <Link href="/privacy" className="tap link-line hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="tap link-line hover:text-gold">
              Terms
            </Link>
          </div>
          <p className="max-w-md lg:text-center">Images and film tagged &ldquo;Illustrative&rdquo;, and decorative backgrounds, are licensed CC0 stock media shown for demonstration only.</p>
          <p className="lg:text-right">Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
