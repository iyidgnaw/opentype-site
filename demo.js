/**
 * Demo video placeholders.
 *
 * No video files ship with the site yet. `.demo` (the main 16:9 demo) and
 * every `.clip` (the three silent per-mode loops) carry a `data-video-src`
 * attribute that is empty until a real file exists — so this script never
 * points a `<video>` at a file that would 404. What's on the page until then
 * is the CSS placeholder markup already in index.html.
 *
 * To go live: set `data-video-src="videos/<name>.mp4"` on the element (and,
 * on `.demo` only, optionally `data-poster-src="videos/<name>.jpg"`). This
 * script picks it up automatically — nothing else to touch.
 *
 * Runs as a plain top-level script (matching i18n.js), not on
 * DOMContentLoaded: it's loaded at the end of <body>, so the DOM it queries
 * already exists by the time it executes.
 */

// The main demo has sound, so it is click-to-play, never autoplay: swapping
// in the <video> happens inside the click handler, not up front.
for (const demo of document.querySelectorAll(".demo[data-video-src]")) {
  const src = demo.dataset.videoSrc;
  const stage = demo.querySelector(".demo__stage");
  if (!src || !stage) continue; // no file yet — leave the placeholder as-is

  stage.addEventListener(
    "click",
    () => {
      const poster = demo.dataset.posterSrc || "";
      const video = document.createElement("video");
      video.src = src;
      if (poster) video.poster = poster;
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.className = "demo__video";
      stage.replaceWith(video);
      video.play().catch(() => {});
    },
    { once: true },
  );
}

// The three mode clips are silent and loop automatically — except for a
// viewer who asked for less motion, who gets a still, manually-started clip
// instead of an autoplaying loop.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

for (const clip of document.querySelectorAll(".clip[data-video-src]")) {
  const src = clip.dataset.videoSrc;
  const stage = clip.querySelector(".clip__stage");
  if (!src || !stage) continue; // no file yet — leave the placeholder as-is

  const video = document.createElement("video");
  video.src = src;
  video.muted = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.className = "clip__video";

  if (reduceMotion) {
    video.controls = true;
  } else {
    video.loop = true;
    video.autoplay = true;
  }

  stage.replaceWith(video);
  if (!reduceMotion) video.play().catch(() => {});
}
