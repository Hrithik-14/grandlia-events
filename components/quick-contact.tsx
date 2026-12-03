"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { WhatsApp } from "./icons";

/**
 * Floating WhatsApp shortcut on every page. While a section that already offers WhatsApp is on screen
 * (marked data-contact-zone: the contact band, the forms and the footer) it steps aside and leaves the tab order,
 * so it never sits on top of their content.
 */
export function QuickContact({ href }: { href: string }) {
  const pathname = usePathname();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setAway(onScreen.size > 0);
    });
    document.querySelectorAll("[data-contact-zone]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <aside aria-label="Quick contact" className="print:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Grandlia on WhatsApp"
        inert={away}
        className={cn(
          "fixed right-4 bottom-4 z-30 flex size-12 items-center justify-center rounded-full border border-gold/50 bg-ink/85 text-gold shadow-[0_12px_30px_-10px_rgb(0_0_0/0.7)] backdrop-blur-sm transition duration-500 hover:bg-gold hover:text-ink md:right-6 md:bottom-6 md:size-13",
          away && "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <WhatsApp className="size-5" />
      </a>
    </aside>
  );
}
