import { getEvent, getEvents } from "@/lib/cms";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Grandlia Events portfolio";
export const size = ogSize;
export const contentType = "image/png";

/** Prerender every share image at build time. */
export async function generateStaticParams() {
  return (await getEvents()).map((x) => ({ slug: x.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const event = await getEvent((await params).slug);
  return renderOg({ eyebrow: event?.sample ? "Portfolio · Sample" : "Portfolio", title: event?.title ?? "Grandlia Events", image: event?.cover });
}
