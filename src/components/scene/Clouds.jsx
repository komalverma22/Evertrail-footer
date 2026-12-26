import { useEffect, useRef } from "react";
import gsap from "gsap";
import { art, box, scene, squeezed, STAGE_W, THEMES } from "../../lib/scene";

// Clouds the painting crops at its right edge. Once they have drifted off,
// they come back from the left as a complete cloud from the same painting.
const FULL_CLOUD = { day: { small: 5, big: 4 }, night: { small: 9, big: 7 } };

function drift(el, theme, [x, y, w, h, crop]) {
  const speed = 4.2 + Math.min(w, 420) / 110 + (y % 7) * 0.22; // artwork px per second
  const cross = (from, width) => {
    gsap.fromTo(el, { x: from - x }, { x: STAGE_W + 8 - x, duration: (STAGE_W - from) / speed, ease: "none", onComplete: () => cross(-width - 20, width) });
  };
  gsap.to(el, {
    x: STAGE_W + 8 - x, duration: (STAGE_W - x) / speed, ease: "none",
    onComplete: () => {
      let width = w;
      if (crop === "R" && w < 300) {
        const id = w > 150 ? FULL_CLOUD[theme].big : FULL_CLOUD[theme].small;
        const [, , fw, fh] = scene[theme].clouds[id];
        const s = w > 150 ? 0.62 : 0.8;
        width = fw * s;
        el.src = art(`${theme}-cloud-${id}`);
        gsap.set(el, { width, height: fh * s, scaleX: -1 });
      }
      cross(-width - 20, width);
    },
  });
}

export default function Clouds({ active, reduced }) {
  const root = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const imgs = [...root.current.querySelectorAll("img")];
    imgs.forEach((el) => drift(el, el.dataset.t, scene[el.dataset.t].clouds[el.dataset.i]));
    return () => { gsap.killTweensOf(imgs); gsap.set(imgs, { x: 0 }); };
  }, [reduced]);

  useEffect(() => {
    gsap.getTweensOf([...root.current.querySelectorAll("img")]).forEach((t) => t.paused(!active));
  }, [active, reduced]);

  return (
    <div ref={root} aria-hidden>
      {THEMES.map((t) => (
        <div key={t} data-fade={`clouds-${t}`}>
          {scene[t].clouds.map((c, i) => <img key={i} data-t={t} data-i={i} src={art(`${t}-cloud-${i}`)} alt="" draggable="false" style={{ ...box(c), top: squeezed(c[1], c[1] < 480 ? 0.82 : 0.35), willChange: "transform" }} />)}
        </div>
      ))}
    </div>
  );
}
