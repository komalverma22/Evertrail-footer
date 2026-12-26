import { useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInView } from "../../hooks/useInView";
import { useThemeTransition } from "../../hooks/useThemeTransition";
import FooterContent from "./FooterContent";
import FooterContentCompact from "./FooterContentCompact";
import FooterScene from "../scene/FooterScene";

/**
 * Evertrail footer. `defaultTheme` is "day" (as in Figma) or "night".
 * `fit="screen"` fits everything in one screen; the default follows the Figma frame's height.
 * `onThemeChange` lets the host page follow the sun and moon.
 */
export default function EvertrailFooter({ defaultTheme = "day", fit = "figma", onThemeChange }) {
  const root = useRef(null);
  const [theme, setTheme] = useState(defaultTheme);
  const reduced = useReducedMotion();
  const inView = useInView(root);
  const compact = fit === "screen";
  const mix = useThemeTransition(root, theme, reduced);

  const toggleTheme = () => {
    const next = theme === "day" ? "night" : "day";
    setTheme(next);
    onThemeChange?.(next);
  };

  return (
    <footer
      ref={root}
      data-theme={theme}
      className={`evertrail-footer relative isolate w-full overflow-hidden ${inView ? "" : "is-paused"}`}
      data-fit={fit}
      style={compact ? undefined : { paddingBottom: "calc(var(--scene-h, 772px) * 0.8057)" }}
    >
      <FooterScene compact={compact} theme={theme} mix={mix} active={inView} reduced={reduced} onToggleTheme={toggleTheme} />
      {compact ? <FooterContentCompact /> : <FooterContent />}
    </footer>
  );
}
