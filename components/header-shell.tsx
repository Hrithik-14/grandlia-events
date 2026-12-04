"use client";

import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Fixed site header shared by Grandlia Events and Grandlia Rentals: skip link, the transparent-to-solid bar and its
 * scrolled state. The state comes from a passive scroll listener rather than a CSS scroll timeline, so every browser
 * (Firefox included) gets the solid bar once the page moves.
 */
export function HeaderShell({ className, children }: { className?: string; children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header data-scrolled={scrolled} className={cn("fixed inset-x-0 top-0 z-40", className)} style={{ viewTransitionName: "site-header" }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      {children}
    </header>
  );
}
