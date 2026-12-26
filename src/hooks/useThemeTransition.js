import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * One GSAP timeline holds the whole day-to-night change; themes play it forward or back.
 * It only touches opacity, the sun/moon rise and the text tokens, never the train's position.
 * Returns a live { night: 0..1 } value for the canvas-drawn smoke.
 */
export function useThemeTransition(root, theme, reduced) {
  const mix = useRef({ night: theme === "night" ? 1 : 0 });
  const tl = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const o = { autoAlpha: 1, ease: "sine.inOut" };
      const t = gsap.timeline({ paused: true, defaults: { ease: "sine.inOut" } });

      t.fromTo(mix.current, { night: 0 }, { night: 1, duration: 2 }, 0.2)
        .fromTo(q("[data-fade=sky-night]"), { autoAlpha: 0 }, { ...o, duration: 2.4 }, 0)
        .fromTo(q("[data-orb=day]"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 46, duration: 1.2, ease: "sine.in" }, 0)
        .fromTo(q("[data-orb=night]"), { autoAlpha: 0, y: 46 }, { ...o, y: 0, duration: 1.5, ease: "sine.out" }, 1)
        .fromTo(q("[data-fade=clouds-day]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 1.7 }, 0.5)
        .fromTo(q("[data-fade=clouds-night]"), { autoAlpha: 0 }, { ...o, duration: 1.7 }, 0.3)
        .fromTo(q("[data-fade=birds]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.9 }, 0)
        // Solid artwork: night fades in over day, then day is withdrawn, so nothing turns see-through.
        .fromTo(q("[data-fade=solid-night]"), { autoAlpha: 0 }, { ...o, duration: 1.7 }, 0.3)
        .fromTo(q("[data-fade=solid-day]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.7 }, 1.9)
        .fromTo(q("[data-fade=lights]"), { autoAlpha: 0 }, { ...o, duration: 1 }, 1.5)
        .fromTo(q("[data-fade=stars]"), { autoAlpha: 0 }, { ...o, duration: 1.3, stagger: 0.32 }, 1)
        .fromTo(root.current,
          { "--ft-link": "rgba(255,255,255,1)", "--ft-heading": "rgba(255,255,255,0.8)", "--ft-line": "rgba(255,255,255,0.3)" },
          { "--ft-link": "rgba(233,240,255,1)", "--ft-heading": "rgba(250,226,184,0.86)", "--ft-line": "rgba(178,202,245,0.3)", duration: 1.8 }, 0.4);

      t.progress(theme === "night" ? 1 : 0);
      tl.current = t;
    }, root);
    return () => ctx.revert();
    // The timeline is built once; theme changes only play it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root]);

  useLayoutEffect(() => {
    const t = tl.current;
    t.timeScale(reduced ? 12 : 1);
    if (theme === "night") t.play();
    else t.reverse();
  }, [theme, reduced]);

  return mix;
}
