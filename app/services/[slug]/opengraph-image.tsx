import { getService, getServices } from "@/lib/cms";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Grandlia Events service";
export const size = ogSize;
export const contentType = "image/png";

/** Prerender every share image at build time. */
export async function generateStaticParams() {
  return (await getServices()).map((x) => ({ slug: x.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = await getService((await params).slug);
  return renderOg({ eyebrow: "Grandlia Services", title: service?.title ?? "Grandlia Events", image: service?.cover });
}
