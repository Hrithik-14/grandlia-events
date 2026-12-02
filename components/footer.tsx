import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import { nav, site, whatsappHref } from "@/content/site";
import { getServices } from "@/lib/cms";
import logo from "@/public/brand/grandlia-logo.png";
import wordmark from "@/public/brand/grandlia-wordmark.png";
import { Photo } from "./ui";

export async function Footer() {
  const services = await getServices();
  const heading = "eyebrow mb-6";
  const link = "text-ivory/75 transition-colors hover:text-gold";

  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink">
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-20 grid items-center gap-6 border-b border-ivory/10 pb-16 md:grid-cols-[1fr_auto]"
        >
          <span>
            <span className="eyebrow block">Follow the story</span>
            <span className="display mt-3 block text-[clamp(2rem,4vw,3.4rem)] transition-colors group-hover:text-gold-light">{site.instagram.handle}</span>
          </span>
          <span className="grid grid-cols-4 gap-2">
            {[media.unveilingVenue, media.unveilingDrape, media.unveilingGuests, media.unveilingMoment].map((m) => (
              <span key={m.alt} className="relative block size-16 overflow-hidden sm:size-20 lg:size-24">
                <Photo media={m} alt="" fill sizes="96px" className="object-cover opacity-80 transition duration-700 group-hover:opacity-100" />
              </span>
            ))}
          </span>
        </a>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={logo} alt="Grandlia Rentals & Events" sizes="280px" className="h-12 w-auto md:h-14" />
            <p className="mt-8 max-w-sm font-serif text-2xl leading-snug text-ivory/80 italic">{site.promise}</p>
            <p className="eyebrow mt-8">{site.serviceArea}</p>
          </div>

          {/* Phones: Explore and Connect side by side, Services below in two columns. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-8">
            <nav aria-label="Footer">
              <h2 className={heading}>Explore</h2>
              <ul className="space-y-3">
                {[{ href: "/", label: "Home" }, ...nav, { href: "/clients#testimonials", label: "Testimonials" }].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>
                      {item.label}
                    </Link>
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
              <Link href="/enquire" className="btn btn-gold mt-8">
                Enquire
              </Link>
            </div>
          </div>
        </div>

        <Image src={wordmark} alt="" sizes="(min-width: 1200px) 72rem, 100vw" className="pointer-events-none mx-auto mt-16 w-full max-w-6xl opacity-[0.06] select-none lg:mt-24" />

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs tracking-wide text-mist sm:flex-row sm:justify-between">
          <p>© 2026 Grandlia Events. All rights reserved.</p>
          <p className="max-w-md sm:text-center">Images tagged &ldquo;Illustrative&rdquo; are licensed stock photography (CC0) shown for demonstration only.</p>
          <p>Website by H&amp;D Technologies</p>
        </div>
      </div>
    </footer>
  );
}
