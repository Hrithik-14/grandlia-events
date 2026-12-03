import type { Metadata } from "next";
import Link from "next/link";
import { Rosette } from "@/components/ui";

// Its own title (the layout template adds the brand), so a missing page is never mistaken for the home page.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink pt-24 text-center">
      <Rosette className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 text-gold/10" />
      <div className="container-luxe">
        <p className="eyebrow">Page not found</p>
        <h1 className="display mx-auto mt-6 max-w-3xl text-display-2">
          This moment has <em className="text-gold">moved on.</em>
        </h1>
        <p className="lead mx-auto mt-8 max-w-md text-ivory/70">The page you are looking for does not exist, but the celebration continues.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-gold">
            Return Home
          </Link>
          <Link href="/portfolio" className="btn btn-line">
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
