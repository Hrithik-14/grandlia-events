"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { site, whatsappHref } from "@/content/site";
import wordmark from "@/public/brand/grandlia-wordmark.png";
import { HeaderShell } from "./header-shell";
import { ArrowRight, Close, Phone, WhatsApp } from "./icons";
import { rentalsHello, rentalsSections } from "./rentals";

/**
 * Grandlia Rentals header: the Grandlia wordmark with a "Rentals" label (a typographic label beside the real
 * wordmark, not a redrawn logo), the page's sections, a way back to Grandlia Events and the rental request form.
 * Below 1024px the sections live in a full-screen menu, so phones and tablets can reach every part of the page.
 */
export function RentalsHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <HeaderShell>
      <div className="header-bar">
        <div className="header-row container-luxe flex items-center justify-between gap-4 sm:gap-6">
          <Link href={site.rentals.url} aria-label={`${site.rentals.name}, top of page`} className="nav-logo flex shrink-0 items-center gap-3 sm:gap-4">
            <Image src={wordmark} alt="" sizes="(min-width: 1920px) 7vw, 160px" loading="eager" className="h-7 w-auto sm:h-8 lg:h-9" />
            <span aria-hidden className="h-6 w-px bg-gold/45 sm:h-7" />
            <span aria-hidden className="text-[0.9375rem] text-gold">
              Rentals
            </span>
          </Link>
          <nav aria-label="Rentals" className="hidden lg:block">
            <ul className="nav-group flex items-center">
              {rentalsSections.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="nav-link">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-group flex items-center">
            <Link href="/" className="nav-link hidden xl:inline-block">
              Grandlia Events
            </Link>
            <a href="#rental-request" className="btn btn-line btn-sm hidden sm:inline-flex">
              Request rentals
            </a>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="-mr-2 flex size-11 items-center justify-center text-ivory lg:hidden"
            >
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-gold" />
                <span className="h-px w-2/3 self-end bg-gold" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <dialog ref={menu} className="sheet" aria-label="Rentals menu">
        <div className="menu-panel container-luxe flex min-h-dvh flex-col">
          <div className="flex h-20 items-center justify-between">
            <span className="flex items-center gap-3">
              <Image src={wordmark} alt="Grandlia" sizes="160px" className="h-8 w-auto" />
              <span aria-hidden className="h-6 w-px bg-gold/45" />
              <span className="text-[0.9375rem] text-gold">Rentals</span>
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="-mr-1 flex size-11 items-center justify-center border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
            >
              <Close className="size-5" />
            </button>
          </div>
          <nav aria-label="Rentals menu" className="flex flex-1 flex-col justify-center py-8">
            <ul>
              {[...rentalsSections, { href: "#rental-request", label: "Your request" }].map((s, i) => (
                <li key={s.href} className="animate-rise" style={{ animationDelay: `${120 + i * 50}ms` }}>
                  <a href={s.href} onClick={close} className="display block w-fit py-1.5 text-[clamp(2rem,min(8vw,5.6dvh),2.75rem)] leading-tight text-ivory transition-colors hover:text-gold-light">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex animate-rise flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8" style={{ animationDelay: "370ms" }}>
              <a href="#rental-request" onClick={close} className="btn btn-gold w-full max-w-[22rem] sm:w-auto">
                Request rentals <ArrowRight className="size-4" />
              </a>
              <Link href="/" onClick={close} className="link-line inline-flex min-h-11 items-center text-ivory">
                Grandlia Events
              </Link>
            </div>
          </nav>
          <div className="flex flex-wrap gap-x-8 border-t border-ivory/10 py-4 text-[0.9375rem] text-mist">
            <a href={site.phones[0].href} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
              <Phone className="size-4 text-gold" /> <span className="whitespace-nowrap">{site.phones[0].display}</span>
            </a>
            <a href={whatsappHref(rentalsHello)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold">
              <WhatsApp className="size-4 text-gold" /> WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </HeaderShell>
  );
}
