import { media } from "@/content/media";
import { site } from "@/content/site";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Grandlia Rentals: Every Detail. Beautifully Arranged.";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: site.rentals.name, title: "Every Detail. Beautifully Arranged.", image: media.weddingStageKerala, note: site.rentals.line, brand: "rentals" });
}
