"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { WhatsApp } from "./icons";

/**
 * Floating actions on every page, stacked in the bottom-right corner (clear of the safe-area insets): the WhatsApp
 * shortcut, and below it "Plan Your Event" (Grandlia Events only, `plan`), which opens the enquiry form on Contact.
 * While a section that already offers contact is on screen (marked data-contact-zone: the contact band, the forms and
 * the footer) they step aside and leave the tab order, so they never sit on top of its content; they also make way
 * while an element marked data-corner-clear (the home hero's strip with its imagery disclosure) passes through the
 * bottom of the screen, where they sit. Motion (float, glow, pulse) lives in globals.css and stops for reduced motion.
 */
export function QuickContact({ href, plan }: { href: string; plan?: boolean }) {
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
    <aside aria-label="Quick contact" className="print:hidden">
      <div inert={away} className={cn("fab-stack fixed z-30 transition duration-500", away && "pointer-events-none translate-y-3 opacity-0")}>
        <div className="fab-float flex flex-col items-end gap-3">
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Grandlia on WhatsApp" className="fab fab-whatsapp">
            <WhatsApp className="size-5" />
          </a>
          {plan && (
            <Link
              href="/contact#your-event"
              onClick={() => {
                // Already on Contact: the form is scrolled to in place, so replay its entrance as on arrival from another page.
                if (pathname === "/contact") document.querySelector("[data-enquiry]")?.getAnimations().forEach((a) => (a.currentTime = 0));
              }}
              className="fab fab-plan"
            >
              Plan Your Event
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
