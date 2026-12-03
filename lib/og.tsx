import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { Media } from "@/content/types";

export const ogSize = { width: 1200, height: 630 };

const dataUrl = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(path.join(process.cwd(), "public", file))).toString("base64")}`;

const logos = {
  events: { file: "brand/grandlia-logo-events.png", width: 276, height: 70 },
  /** The supplied master logo, which names both businesses. */
  rentals: { file: "brand/grandlia-logo.png", width: 232, height: 56 },
};

/** Branded 1200×630 share image: photograph on the left, title and logo on the right. */
export async function renderOg({
  eyebrow,
  title,
  image,
  note = "India & Worldwide",
  brand = "events",
}: {
  eyebrow: string;
  title: string;
  image?: Media;
  note?: string;
  brand?: keyof typeof logos;
}) {
  const mark = logos[brand];
  const [photo, logo] = await Promise.all([
    image?.file ? dataUrl(image.file, "image/jpeg") : Promise.resolve(null),
    dataUrl(mark.file, "image/png"),
  ]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#080808", color: "#F7F3EB" }}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={500} height={630} style={{ width: 500, height: 630, objectFit: "cover" }} />
        )}
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", padding: "60px 64px", borderLeft: "2px solid #C6A66B" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" width={mark.width} height={mark.height} style={{ width: mark.width, height: mark.height }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 20, letterSpacing: 6, color: "#C6A66B", textTransform: "uppercase" }}>{eyebrow}</div>
            <div style={{ fontSize: title.length > 40 ? 50 : 60, lineHeight: 1.1, marginTop: 22 }}>{title}</div>
          </div>
          <div style={{ fontSize: 18, letterSpacing: 4, color: "#AAA499", textTransform: "uppercase" }}>{note}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
