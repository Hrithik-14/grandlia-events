"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { WhatsApp } from "./icons";

/**
 * Floating WhatsApp shortcut on every page. It steps aside while a contact section already offers
 * WhatsApp, and leaves the tab order while hidden.
 */
export function QuickContact({ href, actionHref, actionLabel = "Plan your event" }: { href: string; actionHref: string; actionLabel?: string }) {
  const pathname = usePathname();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const update = (entries: IntersectionObserverEntry[]) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setAway(onScreen.size > 0);
    };
    const io = new IntersectionObserver(update);
    // ponytail: the 9rem corner band (the stack and its margin) is measured once per page; a mobile URL bar resizing the screen shifts it slightly.
    const corner = new IntersectionObserver(update, { rootMargin: `-${Math.max(0, innerHeight - 144)}px 0px 0px 0px` });
    document.querySelectorAll("[data-contact-zone]").forEach((el) => io.observe(el));
    document.querySelectorAll("[data-corner-clear]").forEach((el) => corner.observe(el));
    return () => {
      io.disconnect();
      corner.disconnect();
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Quick contact"
      inert={away}
      className={cn(
        "fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex max-w-[calc(100vw_-_2rem)] flex-col items-end gap-2.5 print:hidden transition duration-300 md:right-[max(1.5rem,env(safe-area-inset-right))] md:bottom-[max(1.5rem,env(safe-area-inset-bottom))]",
        away && "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Grandlia on WhatsApp (opens in a new tab)"
        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ink text-gold shadow-[0_12px_30px_-10px_rgb(0_0_0/0.7)] transition duration-300 hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:size-[3.25rem]"
      >
        <WhatsApp className="size-5" />
      </a>
      <a
        href={actionHref}
        className="btn btn-gold min-h-12 shrink-0 px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:min-h-[3.25rem]"
      >
        {actionLabel}
      </a>
    </aside>
  );
}
