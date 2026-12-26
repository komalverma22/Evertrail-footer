import { useEffect, useRef } from "react";
import gsap from "gsap";
import { art, box, scene, squeezed, STAGE_W } from "../../lib/scene";

const flap = [["3.4s", "-0.4s"], ["2.9s", "-1.9s"], ["3.8s", "-2.6s"], ["3.1s", "-1.1s"], ["4.1s", "-3.3s"]];

/** The painted flock glides off to the right, then crosses again from the left. Daytime only. */
export default function Birds({ active, reduced }) {
  const flock = useRef(null);
  const motion = useRef([]);

  useEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      const out = STAGE_W - 950;
      const speed = 21;
      const t = gsap.timeline({ repeat: -1 });
      t.to(flock.current, { x: out, y: -46, duration: out / speed, ease: "none" })
        .set(flock.current, { x: -1130, y: 34 }, "+=6")
        .to(flock.current, { x: 0, y: 0, duration: 1130 / speed, ease: "none" });
      gsap.utils.toArray("[data-bird]", flock.current).forEach((b, i) =>
        gsap.to(b, { x: 6 + i * 2, y: i % 2 ? -7 : 6, duration: 3.6 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    }, flock);
    motion.current = ctx.data;
    return () => { ctx.revert(); motion.current = []; };
  }, [reduced]);

  useEffect(() => { motion.current.forEach((t) => t.paused?.(!active)); }, [active, reduced]);

  return (
    <div data-fade="birds" aria-hidden style={{ position: "absolute", left: 0, top: squeezed(0, 0.65) }}>
      <div ref={flock} style={{ willChange: "transform" }}>
        {scene.birds.map((b, i) => (
          <span key={i} data-bird style={box(b)}>
            <img className="bird-flap" style={{ "--t": flap[i][0], "--d": flap[i][1] }} src={art(`bird-${i}`)} width={b[2]} height={b[3]} alt="" />
          </span>
        ))}
      </div>
    </div>
  );
}
