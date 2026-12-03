"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Grandlia Rentals (/rentals) has its own header, footer and WhatsApp greeting; every other route uses the Grandlia Events chrome. */
export function Chrome({ events, rentals }: { events: ReactNode; rentals: ReactNode }) {
  const path = usePathname();
  return path === "/rentals" || path.startsWith("/rentals/") ? rentals : events;
}
