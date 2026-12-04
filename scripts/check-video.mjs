// Self-check for lib/video.ts. Run: npm run check
import assert from "node:assert/strict";
import { videoEmbed } from "../lib/video.ts";

const yt = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&playsinline=1";
for (const url of [
  "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "https://youtube.com/watch?feature=share&v=dQw4w9WgXcQ&t=30",
  "https://youtu.be/dQw4w9WgXcQ?si=abc",
  "https://www.youtube.com/shorts/dQw4w9WgXcQ",
  "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "https://m.youtube.com/watch?v=dQw4w9WgXcQ",
]) assert.equal(videoEmbed(url), yt, url);

assert.equal(videoEmbed("https://vimeo.com/76979871"), "https://player.vimeo.com/video/76979871?autoplay=1&dnt=1");
assert.equal(videoEmbed("https://vimeo.com/76979871/8272103f6e"), "https://player.vimeo.com/video/76979871?autoplay=1&dnt=1&h=8272103f6e");
assert.equal(videoEmbed("https://player.vimeo.com/video/76979871?h=8272103f6e"), "https://player.vimeo.com/video/76979871?autoplay=1&dnt=1&h=8272103f6e");

// Files play in the native <video>.
for (const file of ["/media/illustrative/video/underwater-fireworks.mp4", "https://cdn.example.com/films/client.mp4"]) assert.equal(videoEmbed(file), null, file);

console.log("video checks passed");
