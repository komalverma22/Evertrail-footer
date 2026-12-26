import { art, scene, squeezed } from "../../lib/scene";

const GLOW = {
  day: "radial-gradient(circle, rgba(255,214,120,.26) 0 24%, rgba(255,205,110,.09) 46%, rgba(255,205,110,0) 70%)",
  night: "radial-gradient(circle, rgba(255,232,190,.2) 0 26%, rgba(200,214,255,.08) 48%, rgba(170,195,255,0) 70%)",
};
const HIT = 60; // half-width of the clickable area, a little larger than the disc

/** The sun, or the moon at night. Clicking it changes the theme. */
export default function CelestialButton({ theme, onToggle }) {
  const [, , , , cx, cy] = scene.day.orb;
  return (
    <button
      type="button"
      className="hit-orb"
      onClick={onToggle}
      aria-pressed={theme === "night"}
      aria-label={theme === "day" ? "Switch to night" : "Switch to day"}
      style={{ position: "absolute", left: cx - HIT, top: squeezed(cy - HIT, 1), width: HIT * 2, height: HIT * 2, borderRadius: "50%" }}
    >
      {["day", "night"].map((t) => {
        const [x, y, w, h, ox, oy] = scene[t].orb;
        return (
          <span key={t} data-orb={t} style={{ position: "absolute", left: x - cx + HIT, top: y - cy + HIT, width: w, height: h, pointerEvents: "none" }}>
            <span className="orb-glow" style={{ position: "absolute", left: ox - x - 160, top: oy - y - 160, width: 320, height: 320, background: GLOW[t] }} />
            <img src={art(t === "day" ? "sun" : "moon")} alt="" width={w} height={h} style={{ position: "relative" }} />
          </span>
        );
      })}
    </button>
  );
}
