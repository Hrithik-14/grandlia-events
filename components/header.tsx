"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, type FocusEvent, useId, useRef, useState } from "react";
import type { EventGroup, Media } from "@/content/types";
import { nav, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";
import wordmark from "@/public/brand/grandlia-wordmark.png";
import { ArrowRight, ArrowUpRight, ChevronDown, Close, Instagram, Phone, WhatsApp } from "./icons";
import { IllustrativeTag, Photo } from "./ui";

export type NavService = { slug: string; title: string; tagline: string; group: EventGroup };

type Props = {
  services: NavService[];
  groups: { id: EventGroup; label: string }[];
  /** Image for the mobile curtain menu. */
  menuFeature: Media;
  /** Image for the desktop services menu. */
  servicesFeature: Media;
};

// From 1280px: the logo on the left, then every page link (Services first), then the Grandlia Rentals button on the
// right. Below that the curtain menu carries every link, and the button stays in the bar from 640px.
const pages = nav.filter((item) => !item.newTab);

/**
 * "grandlia | EVENTS": the official wordmark, a gold rule and a typographic label. Decorative: the link names it.
 */
function BrandMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center gap-2.5 min-[22.5rem]:gap-3 sm:gap-4", className)}>
      {/* Above the fold on every page: load eagerly so the brand mark never pops in late. Smallest below 360px, so
          "Menu" still fits beside it in the scrolled capsule at 320px. */}
      <Image src={wordmark} alt="" sizes="(min-width: 1920px) 8vw, 140px" loading="eager" className="h-6 w-auto min-[22.5rem]:h-8 sm:h-9 min-[100rem]:h-10" />
      <span className="h-5 w-px bg-gold/45 min-[22.5rem]:h-6 sm:h-7 min-[100rem]:h-8" />
      <span className="text-[0.625rem] font-medium tracking-[0.28em] text-gold uppercase sm:text-[0.6875rem] sm:tracking-[0.32em]">Events</span>
    </span>
  );
}

/** Grandlia Rentals is a separate journey: it opens in a new tab, and says so. */
function RentalsButton({ className, ...props }: ComponentProps<"a">) {
  return (
    <a {...props} href={site.rentals.url} target="_blank" rel="noopener noreferrer" className={cn("btn btn-brand", className)}>
      {site.rentals.name}
      <ArrowUpRight aria-hidden className="size-3.5" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Header({ services, groups, menuFeature, servicesFeature }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  const links = (items: typeof nav) =>
    items.map((item) =>
      item.href === "/services" ? (
        <ServicesMenu key={item.href} services={services} groups={groups} feature={servicesFeature} current={current(item.href)} />
      ) : (
        <li key={item.href}>
          <Link href={item.href} aria-current={current(item.href)} className="nav-link">
            {item.label}
          </Link>
        </li>
      ),
    );

  return (
    <header className="nav-events fixed inset-x-0 top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="nav-shell">
        <div className="nav-row container-luxe flex items-center justify-between gap-4 sm:gap-6">
          {/* Scales from its left edge as the bar becomes a capsule, so it stays aligned with the content below. */}
          <Link href="/" className="nav-logo block shrink-0 origin-left" aria-label="Grandlia Events, home">
            <BrandMark />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="nav-group flex items-center">{links(pages)}</ul>
          </nav>

          <div className="flex items-center gap-4 sm:gap-6">
            <RentalsButton className="btn-sm hidden gap-2 px-5 tracking-[0.18em] sm:inline-flex" />
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              className="-mr-2 flex h-11 items-center gap-3 px-2 text-[0.6875rem] font-medium tracking-[0.24em] text-ivory uppercase xl:hidden"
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
              {/* Not a link, so opening the menu still puts focus on Close first. */}
              <span role="img" aria-label="Grandlia Events">
                <BrandMark />
              </span>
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
                {[{ href: "/", label: "Home" }, ...pages].map((item, i) => (
                  <li key={item.href} className="animate-rise" style={{ animationDelay: `${160 + i * 55}ms` }}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current(item.href)}
                      className="group display flex items-baseline gap-5 py-1.5 text-[clamp(2.1rem,min(8.5vw,6.2dvh),3.4rem)] text-ivory transition-colors hover:text-gold-light aria-[current=page]:text-gold"
                    >
                      <span className="w-6 font-sans text-[0.625rem] tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="transition-transform duration-500 ease-luxe group-hover:translate-x-2">{item.label}</span>
                    </Link>
                    {/* Every service, one tap away (native disclosure, no script). */}
                    {item.href === "/services" && (
                      <details className="group/svc mb-3 ml-11">
                        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-[0.6875rem] font-medium tracking-[0.22em] text-gold uppercase [&::-webkit-details-marker]:hidden">
                          Browse all {services.length} services
                          <ChevronDown className="size-3.5 transition-transform duration-500 group-open/svc:rotate-180" />
                        </summary>
                        {/* Two columns even on phones, so opening the list barely lengthens the menu. */}
                        <ul className="grid grid-cols-2 gap-x-5 pt-1 pb-4">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/services/${s.slug}`} onClick={close} className="flex min-h-10 items-center py-1 text-[0.8125rem] leading-snug text-ivory/80 transition-colors hover:text-gold-light sm:text-sm">
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </li>
                ))}
              </ul>
              {/* Set apart from the page list: Rentals is a destination of its own. */}
              <RentalsButton onClick={close} className="mt-8 animate-rise self-start" style={{ animationDelay: `${160 + (pages.length + 1) * 55}ms` }} />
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
            <Photo media={menuFeature} fill sizes="(min-width: 1920px) 20vw, 24rem" placeholder="empty" className="object-cover" />
            <IllustrativeTag media={menuFeature} className="top-5 bottom-auto left-5" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-8 bottom-10">
              <p className="eyebrow">Begin here</p>
              <p className="display mt-4 text-4xl">Every celebration starts with a conversation.</p>
              <Link href="/contact" onClick={close} className="btn btn-gold mt-8 rounded-full">
                Contact Grandlia <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </dialog>
    </header>
  );
}

/**
 * Desktop "Services" item with a mega menu: opens on hover (with a short grace period so the pointer can
 * travel to the panel) and on keyboard focus; closes on Escape, when focus leaves, or when a link is chosen.
 * The panel sits inside the list item so it follows "Services" in the tab order, but is positioned
 * against the navigation bar so it is never clipped.
 */
function ServicesMenu({
  services,
  groups,
  feature,
  current,
}: {
  services: NavService[];
  groups: Props["groups"];
  feature: Media;
  current?: "page";
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // When the panel last opened: a tap fires hover then click, so a click right after opening keeps it open.
  const openedAt = useRef(0);
  // Escape hands focus back to "Services"; that focus must not reopen the menu.
  const returningFocus = useRef(false);
  const show = () => {
    clearTimeout(timer.current);
    if (!open) openedAt.current = Date.now();
    setOpen(true);
  };
  const onFocus = () => {
    if (returningFocus.current) returningFocus.current = false;
    else show();
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 180);
  };
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
  };
  const done = () => setOpen(false);

  return (
    <li
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          setOpen(false);
          // Already on the trigger: focus() would not fire again, so leave the flag unset.
          if (document.activeElement !== trigger.current) {
            returningFocus.current = true;
            trigger.current?.focus();
          }
        }
      }}
    >
      <span className="flex items-center gap-1.5">
        <Link ref={trigger} href="/services" aria-current={current} className="nav-link" onClick={done}>
          Services
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label="Show all services"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((o) => (o && Date.now() - openedAt.current < 350 ? true : !o))}
          className="flex size-6 items-center justify-center text-ivory/70 transition-colors hover:text-gold"
        >
          <ChevronDown className={cn("size-3 transition-transform duration-500", open && "rotate-180")} />
        </button>
      </span>

      <div
        id={id}
        inert={!open}
        className={cn(
          "absolute top-full left-1/2 w-[min(76rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] duration-500 ease-luxe",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="grid gap-10 rounded-[2rem] border border-gold/20 bg-[#0c0c0b] p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] xl:grid-cols-[1fr_15rem] xl:p-10">
          <div>
            {/* Subgrid: every family heading shares one row, so the rules and the lists below them align even when a name wraps. */}
            <div className="grid grid-cols-4 grid-rows-[auto_1fr] gap-x-8">
              {groups.map((g) => (
                <div key={g.id} className="row-span-2 grid grid-rows-subgrid">
                  <Link href={`/services#${g.id}`} onClick={done} className="eyebrow flex items-end border-b border-gold/20 pb-3 transition-colors hover:text-gold-light">
                    {g.label}
                  </Link>
                  <ul className="mt-4 space-y-3">
                    {services
                      .filter((s) => s.group === g.id)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} onClick={done} className="group/item block">
                            <span className="block font-serif text-xl leading-tight text-ivory transition-colors group-hover/item:text-gold-light">{s.title}</span>
                            <span className="mt-0.5 hidden text-xs leading-snug text-mist xl:block">{s.tagline}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between gap-6 border-t border-ivory/10 pt-6">
              <p className="text-sm text-mist">Every occasion, designed from a blank page.</p>
              <div className="flex items-center gap-6">
                <Link href="/contact" onClick={done} className="link-line link-cta text-ivory">
                  Discuss your event
                </Link>
                <Link href="/services" onClick={done} className="btn btn-gold rounded-full">
                  Explore All Services <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="relative hidden overflow-hidden rounded-[1.25rem] xl:block">
            <Photo media={feature} alt="" fill sizes="(min-width: 1920px) 12.5vw, 15rem" placeholder="empty" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
            <IllustrativeTag media={feature} className="top-3 bottom-auto left-3" />
            <p className="absolute inset-x-5 bottom-5 font-serif text-xl leading-snug text-ivory italic">Every occasion, its own world.</p>
          </div>
        </div>
      </div>
    </li>
  );
}
