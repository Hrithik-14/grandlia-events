"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { media } from "@/content/media";
import { nav, site, whatsappHref } from "@/content/site";
import wordmark from "@/public/brand/grandlia-wordmark.png";
import { ArrowRight, Close, Instagram, Phone, WhatsApp } from "./icons";
import { Photo } from "./ui";

const [left, right] = [nav.slice(0, 3), nav.slice(3)];

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  const links = (items: typeof nav) =>
    items.map((item) => (
      <li key={item.href}>
        <Link href={item.href} aria-current={current(item.href)} className="nav-link">
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="nav-shell">
        <div className="nav-row container-luxe flex items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-10">{links(left)}</ul>
          </nav>

          <Link href="/" className="nav-logo block shrink-0" aria-label="Grandlia Events, home">
            {/* Above the fold on every page: load eagerly so the brand mark never pops in late. */}
            <Image src={wordmark} alt="" sizes="160px" loading="eager" className="h-8 w-auto lg:h-10" />
          </Link>

          <div className="flex items-center justify-end gap-7 xl:gap-10">
            <nav aria-label="More" className="hidden lg:block">
              <ul className="flex items-center gap-7 xl:gap-10">{links(right)}</ul>
            </nav>
            <Link href="/enquire" className="btn btn-sweep hidden min-h-11 rounded-full px-6 sm:inline-flex">
              Enquire
            </Link>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              className="-mr-2 flex h-11 items-center gap-3 px-2 text-[0.6875rem] font-medium tracking-[0.24em] text-ivory uppercase lg:hidden"
            >
              Menu
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-gold" />
                <span className="h-px w-2/3 self-end bg-gold" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <dialog ref={menu} className="sheet" aria-label="Menu">
        <div className="menu-panel grid min-h-full md:grid-cols-[1fr_minmax(0,24rem)]">
          <div className="container-luxe flex min-h-dvh flex-col">
            <div className="flex h-[5.5rem] items-center justify-between">
              <Image src={wordmark} alt="" sizes="128px" className="h-8 w-auto" />
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="-mr-2 flex size-11 items-center justify-center rounded-full border border-ivory/20 transition-transform duration-500 hover:rotate-90"
              >
                <Close className="size-5" />
              </button>
            </div>
            <nav aria-label="Menu" className="flex flex-1 flex-col justify-center py-8">
              <ul>
                {[{ href: "/", label: "Home" }, ...nav, { href: "/enquire", label: "Enquire" }].map((item, i) => (
                  <li key={item.href} className="animate-rise" style={{ animationDelay: `${160 + i * 55}ms` }}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current(item.href)}
                      className="group display flex items-baseline gap-5 py-1.5 text-[clamp(2.1rem,8.5vw,3.4rem)] text-ivory transition-colors hover:text-gold-light aria-[current=page]:text-gold"
                    >
                      <span className="w-6 font-sans text-[0.625rem] tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="transition-transform duration-500 ease-luxe group-hover:translate-x-2">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-ivory/10 py-7 text-sm text-mist">
              <a href={site.phones[0].href} className="inline-flex items-center gap-2 hover:text-gold">
                <Phone className="size-4 text-gold" /> <span className="whitespace-nowrap">{site.phones[0].display}</span>
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                <WhatsApp className="size-4 text-gold" /> WhatsApp
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                <Instagram className="size-4 text-gold" /> {site.instagram.handle}
              </a>
            </div>
          </div>
          <aside className="relative hidden overflow-hidden md:block">
            <Photo media={media.menuFeature} fill sizes="24rem" placeholder="empty" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-8 bottom-10">
              <p className="eyebrow">Begin here</p>
              <p className="display mt-4 text-4xl">Every celebration starts with a conversation.</p>
              <Link href="/enquire" onClick={close} className="btn btn-gold mt-8 rounded-full">
                Plan Your Event <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </dialog>
    </header>
  );
}
