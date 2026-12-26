import { STAGE_H, STAGE_W } from "./scene";

const FULL_VIEW = 709; // artwork px from just above the sun down to the bottom edge
const MAX_CROP = 48; // foreground grass that may slip below the fold
const SHORT_CROP = 95; // the same on phones held sideways, where height is scarce
const MAX_SQUEEZE = 205; // empty sky that may close up between the sun and the train
const clamp = (min, v, max) => Math.min(max, Math.max(min, v));

/**
 * One-screen layout. The footer is as tall as the window. Type and spacing ease down first,
 * then the scene takes the space left. The artwork keeps its proportions: only empty sky is
 * closed up, plus a sliver of foreground.
 */
export function fitToScreen(footer, content, stage) {
  const w = footer.clientWidth;
  const h = window.innerHeight;
  const set = (name, v) => footer.style.setProperty(name, v);

  // These two match the media queries in index.css.
  const short = h < 500 && w >= 520;
  const phone = !short && w < 680;
  const large = clamp(1, Math.min(w / 1600, h / 900), 1.6); // big monitors: grow the text with the scene
  set("--large", large.toFixed(3));

  const type = clamp(0.8, 0.8 + (h - 640) / 1400, 1);
  if (short) {
    set("--f", clamp(0.64, (w * 0.011 + 5.6) / 18, 0.8).toFixed(3));
    set("--s", clamp(0.2, (h - 300) / 400, 0.42).toFixed(3));
  } else {
    set("--f", (w < 1024 ? Math.min(type, clamp(0.74, w / 1000, 0.92)) : type * large).toFixed(3));
    set("--s", (phone ? clamp(0.42, (h - 560) / 230, 1.6) : clamp(0.42, (h - 340) / 684, 1) * large).toFixed(3));
  }

  const top = content.offsetHeight;
  const cover = w / STAGE_W;
  const maxCrop = short ? SHORT_CROP : MAX_CROP;
  const minView = FULL_VIEW - maxCrop - MAX_SQUEEZE;
  // Narrow windows zoom in on the engine rather than shrinking the train to a thread.
  const room = Math.max(h - top, 0);
  const k = Math.max(cover, Math.min(room / 600, w / 860));
  set("--min-h", `${Math.ceil(top + minView * k)}px`);

  const missing = Math.max(0, FULL_VIEW - room / k);
  const crop = Math.min(maxCrop, missing * 0.4);
  const squeeze = Math.min(MAX_SQUEEZE, missing - crop);
  stage.style.transform = `translateY(${crop * k}px) scale(${k})`;
  set("--k", k);
  set("--scene-h", `${STAGE_H * k}px`);
  set("--crop", `${crop * k}px`);
  set("--squeeze", `${squeeze}px`);
  set("--clear", `${STAGE_H - crop - Math.max(room / k, minView)}px`); // where the text ends, in artwork px
}
