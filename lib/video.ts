/**
 * Where a video plays. YouTube and Vimeo links (watch, share, Shorts, live or embed URLs) play in the provider's own
 * embedded player; anything else is a video file (MP4 under /public or on a CDN) for the native <video> element.
 * Returns the embed URL, or null for a file. Self-checked by scripts/check-video.mjs (npm run check).
 */
export function videoEmbed(src: string): string | null {
  const youtube = src.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0&playsinline=1`;
  // Unlisted Vimeo films carry a privacy hash: vimeo.com/123/abc or player.vimeo.com/video/123?h=abc.
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+)|.*[?&]h=([\da-f]+))?/);
  if (vimeo) {
    const hash = vimeo[2] ?? vimeo[3];
    return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1${hash ? `&h=${hash}` : ""}`;
  }
  return null;
}
