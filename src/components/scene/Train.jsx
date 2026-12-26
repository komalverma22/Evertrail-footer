import { useEffect, useRef } from "react";
import gsap from "gsap";
import { art, STAGE_W, THEMES, TRAIN } from "../../lib/scene";
import { createSteam, STEAM_BOX } from "../../lib/steam";
import { playSteam, preloadSteamAudio, stopSteam } from "../../lib/steamAudio";
import { TrainArt, TrainLights } from "./TrainArt";

const LOOP = STAGE_W + TRAIN.right - TRAIN.left; // leaves fully on the right as it arrives on the left
const CRANK = 10.3; // radius the coupling rod travels, measured from the painting

const load = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };

export default function Train({ mix, active, reduced }) {
  const mover = useRef(null);
  const canvas = useRef(null);
  const steam = useRef(null);
  const pace = useRef({ speed: 1 });
  const fitCanvas = useRef(() => {});
  const stale = useRef(true); // the reduced-motion picture needs repainting
  const travelled = useRef(0); // survives theme changes, pauses and re-renders

  // Load the painted smoke, size the canvas to the screen.
  useEffect(() => {
    let alive = true;
    const el = canvas.current;
    const size = () => {
      const px = Math.min(2, window.devicePixelRatio || 1) * (el.getBoundingClientRect().width / STEAM_BOX.w || 1);
      const w = Math.max(1, Math.round(STEAM_BOX.w * px));
      if (el.width === w) return;
      el.width = w;
      el.height = Math.round(STEAM_BOX.h * px);
      stale.current = true;
    };
    fitCanvas.current = size;
    size();
    window.addEventListener("resize", size);
    Promise.all(THEMES.flatMap((t) => [load(art(`${t}-smoke`)), load(art(`${t}-puffs`))])).then(([ds, dp, ns, np]) => {
      if (!alive) return;
      steam.current = createSteam(el, { day: { smoke: ds, puffs: dp }, night: { smoke: ns, puffs: np } });
      stale.current = true;
    });
    return () => { alive = false; window.removeEventListener("resize", size); stopSteam(); };
  }, []);

  // One clock drives position, wheels, rods and smoke, so they can never drift apart.
  useEffect(() => {
    if (!active) return undefined;
    const sets = [...mover.current.querySelectorAll("[data-train]")].map((el) => ({
      night: el.dataset.train === "night",
      wheels: [...el.querySelectorAll("[data-wheel]")].map((w) => [w, +w.dataset.wheel]),
      rod: el.querySelector("[data-rod]"),
    }));
    const wrap = gsap.utils.wrap(-TRAIN.right, STAGE_W - TRAIN.left);
    let last = -1;
    gsap.killTweensOf(canvas.current);
    gsap.set(canvas.current, { opacity: reduced ? 0 : 1 });

    const tick = (_, ms) => {
      const night = mix.current.night;
      if (reduced) {
        if (steam.current && (stale.current || night !== last)) {
          steam.current.draw((last = night), true);
          stale.current = false;
        }
        return;
      }
      const dt = Math.min(ms / 1000, 0.05);
      travelled.current += TRAIN.speed * pace.current.speed * dt;
      const d = travelled.current;
      mover.current.style.transform = `translate3d(${wrap(d)}px,0,0)`;
      for (const s of sets) {
        if (s.night ? night <= 0 : night >= 1) continue;
        for (const [el, r] of s.wheels) el.style.transform = `rotate(${(d / r) % (Math.PI * 2)}rad)`;
        const a = d / 21 + Math.PI / 2;
        s.rod.style.transform = `translate3d(${CRANK * Math.cos(a)}px,${CRANK * (Math.sin(a) - 1)}px,0)`;
      }
      if (steam.current) { steam.current.step(dt); steam.current.draw(night); }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [active, reduced, mix]);

  const soundWhistle = () => {
    fitCanvas.current(); // the scene may have been rescaled since the last whistle
    playSteam().catch(() => { /* sound blocked or unavailable: the steam still plays */ });
    if (reduced) {
      gsap.timeline()
        .to(canvas.current, { opacity: 1, duration: 0.6, overwrite: true })
        .to(canvas.current, { opacity: 0, duration: 1.6 }, "+=2");
      return;
    }
    steam.current?.burst();
    gsap.timeline({ overwrite: true })
      .to(pace.current, { speed: 1.4, duration: 1.4, ease: "sine.inOut", overwrite: true })
      .to(pace.current, { speed: 1, duration: 3.2, ease: "sine.inOut" }, "+=1.4");
  };

  return (
    <div ref={mover} style={{ position: "absolute", left: 0, top: 0, willChange: "transform" }}>
      <canvas ref={canvas} aria-hidden style={{ position: "absolute", left: STEAM_BOX.x, top: STEAM_BOX.y, width: STEAM_BOX.w, height: STEAM_BOX.h }} />
      <button
        type="button"
        className="hit-train"
        aria-label="Sound the train whistle"
        onClick={soundWhistle}
        onPointerEnter={() => preloadSteamAudio().catch(() => {})}
        onFocus={() => preloadSteamAudio().catch(() => {})}
        style={{ position: "absolute", left: TRAIN.left, top: TRAIN.top, width: TRAIN.right - TRAIN.left, height: TRAIN.height }}
      >
        <TrainArt theme="day" />
        <TrainArt theme="night" />
        <TrainLights />
      </button>
    </div>
  );
}
