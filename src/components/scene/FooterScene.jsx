import { useLayoutEffect, useRef } from "react";
import { fitToScreen } from "../../lib/fitToScreen";
import { MIN_STAGE_WIDTH, SKY, SKY_TOP, STAGE_H, STAGE_W } from "../../lib/scene";
import Birds from "./Birds";
import CelestialButton from "./CelestialButton";
import Clouds from "./Clouds";
import Landscape from "./Landscape";
import Stars from "./Stars";
import Train from "./Train";

/** Sky fills the footer; the painted scene sits on the bottom edge and scales with the width. */
export default function FooterScene({ compact, theme, mix, active, reduced, onToggleTheme }) {
  const stage = useRef(null);

  useLayoutEffect(() => {
    const footer = stage.current.parentElement;
    const content = footer.querySelector("[data-footer-content]");
    const fit = () => {
      if (compact) {
        fitToScreen(footer, content, stage.current);
        return;
      }
      const k = Math.max(footer.clientWidth, MIN_STAGE_WIDTH) / STAGE_W;
      stage.current.style.transform = `scale(${k})`;
      footer.style.setProperty("--k", k);
      footer.style.setProperty("--scene-h", `${STAGE_H * k}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(footer);
    if (content) ro.observe(content);
    return () => ro.disconnect();
  }, [compact]);

  const sky = (t) => ({ background: `${SKY[t]} 0 calc(100% + var(--crop, 0px)) / 100% var(--scene-h) no-repeat, ${SKY_TOP[t]}` });

  return (
    <>
      <div aria-hidden className="absolute inset-0" style={sky("day")} />
      <div aria-hidden className="absolute inset-0" data-fade="sky-night" style={sky("night")} />
      <div ref={stage} className="scene" style={{ width: STAGE_W, height: STAGE_H }}>
        <Stars />
        <CelestialButton theme={theme} onToggle={onToggleTheme} />
        <Clouds active={active} reduced={reduced} />
        <Birds active={active} reduced={reduced} />
        <Landscape />
        <Train mix={mix} active={active} reduced={reduced} />
      </div>
    </>
  );
}
