import { getArticle, getArticles } from "@/lib/cms";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Grandlia Journal";
export const size = ogSize;
export const contentType = "image/png";

/** Prerender every share image at build time. */
export async function generateStaticParams() {
  return (await getArticles()).map((x) => ({ slug: x.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getArticle((await params).slug);
  return renderOg({ eyebrow: `Journal · ${article?.category ?? ""}`, title: article?.title ?? "Grandlia Journal", image: article?.cover });
}
