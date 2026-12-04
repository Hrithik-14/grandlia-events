"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, type FocusEvent, useId, useRef, useState } from "react";
import type { EventGroup, Media } from "@/content/types";
import { contactHref, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";
import { HeaderShell } from "./header-shell";
import { ArrowRight, ArrowUpRight, ChevronDown, Close, Instagram, Phone, WhatsApp } from "./icons";
import { IllustrativeTag, Photo } from "./ui";

export type NavService = { slug: string; title: string; tagline: string; group: EventGroup };
type NavItem = { href: string; label: string; newTab?: boolean };

type Props = {
  /** Visible navigation (getNav: Testimonials and Journal appear once they hold genuine content). */
  nav: NavItem[];
  services: NavService[];
  groups: { id: EventGroup; label: string }[];
  /** Image for the mobile curtain menu. */
  menuFeature: Media;
  /** Image for the desktop services menu. */
  servicesFeature: Media;
};

/** Grandlia Rentals is a separate journey: it opens in a new tab, and says so. */
function RentalsLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a {...props} href={site.rentals.url} target="_blank" rel="noopener noreferrer" className={className}>
      {site.rentals.name}
      <ArrowUpRight aria-hidden className="size-3.5" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Header({ nav, services, groups, menuFeature, servicesFeature }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const current = (href: string) =>
    (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  // From 1280px: three pages left of the centred logo, the rest plus Grandlia Rentals and the primary action right of it.
  const pages = nav.filter((item) => !item.newTab);
  const hasRentals = nav.some((item) => item.newTab);
  const [left, right] = [pages.slice(0, 3), pages.slice(3)];

  const links = (items: NavItem[]) =>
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
    <HeaderShell className="nav-events">
      <div className="header-bar">
        <div className="header-row container-luxe flex items-center justify-between gap-6 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="nav-group flex items-center">{links(pages)}</ul>
          </nav>

          <Link href="/" className="nav-logo block shrink-0" aria-label="Grandlia Events, home">
            {/* Above the fold on every page: load eagerly so the brand mark never pops in late. */}
            <Lockup alt="" sizes="(min-width: 1920px) 10vw, 190px" loading="eager" className="h-9 w-auto min-[22.5rem]:h-10 sm:h-11" />
          </Link>

          <div className="nav-group flex items-center justify-end">
            <nav aria-label="More" className="hidden xl:block">
              <ul className="nav-group flex items-center">
                {links(right)}
                {hasRentals && (
                  <li>
                    <RentalsLink className="nav-link inline-flex items-center gap-1.5" />
                  </li>
                )}
              </ul>
            </nav>
            <Link href={contactHref()} aria-current={current("/contact")} className="btn btn-line btn-sm hidden sm:inline-flex">
              Plan your celebration
            </Link>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="-mr-2 flex size-11 items-center justify-center text-ivory xl:hidden"
            >
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-gold" />
                <span className="h-px w-2/3 self-end bg-gold" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <dialog ref={menu} className="sheet" aria-label="Menu">
        <div className="menu-panel grid min-h-full md:grid-cols-[1fr_minmax(0,26rem)]">
          <div className="container-luxe flex min-h-dvh flex-col">
            <div className="flex h-20 items-center justify-between">
              <Lockup sizes="(min-width: 1920px) 10vw, 175px" className="h-10 w-auto sm:h-11" />
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="-mr-1 flex size-11 items-center justify-center border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
              >
                <Close className="size-5" />
              </button>
            </div>
            <nav aria-label="Menu" className="flex flex-1 flex-col justify-center py-8">
              <ul>
                {[{ href: "/", label: "Home" }, ...pages].map((item, i) => (
                  <li key={item.href} className="animate-rise" style={{ animationDelay: `${120 + i * 50}ms` }}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current(item.href)}
                      className="display block w-fit py-1.5 text-[clamp(2rem,min(8vw,5.6dvh),2.75rem)] leading-tight text-ivory transition-colors hover:text-gold-light aria-[current=page]:text-gold"
                    >
                      {item.label}
                    </Link>
                    {/* Every service, one tap away (native disclosure, no script). */}
                    {item.href === "/services" && (
                      <details className="group/svc mb-2">
                        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-[0.9375rem] text-gold [&::-webkit-details-marker]:hidden">
                          All {services.length} services
                          <ChevronDown className="size-4 transition-transform duration-300 group-open/svc:rotate-180" />
                        </summary>
                        {/* Two columns even on phones, so opening the list barely lengthens the menu. */}
                        <ul className="grid grid-cols-2 gap-x-6 pb-4">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                onClick={close}
                                className="flex min-h-11 items-center py-1 text-[0.9375rem] leading-snug text-ivory/80 transition-colors hover:text-gold-light"
                              >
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
              <div className="mt-9 flex animate-rise flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8" style={{ animationDelay: `${120 + (pages.length + 1) * 50}ms` }}>
                <Link href={contactHref()} onClick={close} className="btn btn-gold w-full max-w-[22rem] sm:w-auto">
                  Plan your celebration <ArrowRight className="size-4" />
                </Link>
                {hasRentals && <RentalsLink onClick={close} className="link-line inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-ivory" />}
              </div>
            </nav>
            <div className="flex flex-wrap gap-x-8 border-t border-ivory/10 py-4 text-[0.9375rem] text-mist">
              <a href={site.phones[0].href} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <Phone className="size-4 text-gold" /> <span className="whitespace-nowrap">{site.phones[0].display}</span>
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <WhatsApp className="size-4 text-gold" /> WhatsApp
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
                <Instagram className="size-4 text-gold" /> {site.instagram.handle}
              </a>
            </div>
          </div>
          <aside className="relative hidden overflow-hidden md:block">
            <Photo media={menuFeature} fill sizes="(min-width: 1920px) 22vw, 26rem" placeholder="empty" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 to-ink/10" />
            <IllustrativeTag media={menuFeature} className="top-5 bottom-auto left-6" />
            <div className="absolute inset-x-8 bottom-10">
              <p className="display text-[2.25rem] leading-tight">Every celebration starts with a conversation.</p>
              <Link href={contactHref()} onClick={close} className="btn btn-gold mt-8">
                Contact Grandlia <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </dialog>
    </HeaderShell>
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
      <span className="flex items-center gap-1">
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
          className="flex size-7 items-center justify-center text-ivory/75 transition-colors hover:text-gold"
        >
          <ChevronDown className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </span>

      <div
        id={id}
        inert={!open}
        className={cn(
          "absolute top-full left-1/2 w-[min(76rem,calc(100vw-2rem))] -translate-x-1/2 pt-2 transition-[opacity,translate,visibility] duration-300 ease-luxe",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="grid gap-10 border border-gold/20 bg-ink p-8 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)] xl:grid-cols-[1fr_15rem] xl:p-10">
          <div>
            {/* Subgrid: every family heading shares one row, so the rules and the lists below them align even when a name wraps. */}
            <div className="grid grid-cols-4 grid-rows-[auto_1fr] gap-x-8">
              {groups.map((g) => (
                <div key={g.id} className="row-span-2 grid grid-rows-subgrid">
                  <Link
                    href={`/services#${g.id}`}
                    onClick={done}
                    className="flex items-end border-b border-gold/25 pb-3 font-serif text-[1.375rem] leading-tight text-ivory transition-colors hover:text-gold-light"
                  >
                    {g.label}
                  </Link>
                  <ul className="mt-4 space-y-3.5">
                    {services
                      .filter((s) => s.group === g.id)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} onClick={done} className="group/item block">
                            <span className="block text-[0.9375rem] leading-snug text-ivory/90 transition-colors group-hover/item:text-gold-light">{s.title}</span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-mist">{s.tagline}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between gap-6 border-t border-ivory/10 pt-6">
              <p className="text-[0.9375rem] text-mist">Every occasion, designed from a blank page.</p>
              <div className="flex items-center gap-7">
                <Link href={contactHref()} onClick={done} className="link-line link-cta text-ivory">
                  Discuss your event
                </Link>
                <Link href="/services" onClick={done} className="btn btn-gold">
                  Explore all services <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="relative hidden overflow-hidden xl:block">
            <Photo media={feature} alt="" fill sizes="(min-width: 1920px) 12.5vw, 15rem" placeholder="empty" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/15 to-transparent" />
            <IllustrativeTag media={feature} className="top-3 bottom-auto left-3" />
            <p className="absolute inset-x-5 bottom-5 font-serif text-xl leading-snug text-ivory">Every occasion, its own world.</p>
          </div>
        </div>
      </div>
    </li>
  );
}
