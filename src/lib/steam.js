// Chimney smoke, drawn from puffs cut out of the painted plume. The chimney is clear until burst() is called.
// Coordinates are artwork pixels, relative to the train.
import { scene } from "./scene";

const CHIMNEY = { x: 1343, y: 634 };
export const STEAM_BOX = { x: 560, y: 296, w: 900, h: 346 };
const CELL = 112;
const rand = (a, b) => a + Math.random() * (b - a);

export function createSteam(canvas, sprites) {
  const c = canvas.getContext("2d");
  let puffs = [];
  let queue = [];
  let t = 0;

  function puff() {
    const a = rand(-2.5, -1.35);
    const v = rand(150, 285);
    return {
      x: CHIMNEY.x + rand(-5, 5), y: CHIMNEY.y - 3,
      vx: Math.cos(a) * v * 0.55, vy: Math.sin(a) * v,
      wind: rand(-88, -58), lift: rand(-13, -6),
      drag: 1.35, r0: rand(9, 13), r1: rand(52, 88),
      life: rand(3.4, 5.4), age: 0,
      rot: rand(-0.5, 0.5), spin: rand(-0.16, 0.16), cell: (Math.random() * 5) | 0,
      alpha: rand(0.78, 0.96),
    };
  }

  /** Steam timed to the two whistle blasts. */
  function burst() {
    queue = [];
    for (let i = 0; i < 9; i++) queue.push(t + 0.03 + i * 0.05);
    for (let i = 0; i < 27; i++) queue.push(t + 0.72 + i * 0.073);
  }

  function step(dt) {
    t += dt;
    while (queue.length && queue[0] <= t) { queue.shift(); puffs.push(puff()); }
    for (const p of puffs) {
      const k = 1 - Math.exp(-p.drag * dt);
      p.vx += (p.wind - p.vx) * k;
      p.vy += (p.lift - p.vy) * k;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.rot += p.spin * dt; p.age += dt;
    }
    puffs = puffs.filter((p) => p.age < p.life);
  }

  /** The painted plume, unmoving. Shown on click when the visitor prefers reduced motion. */
  function plume(theme, alpha) {
    c.globalAlpha = alpha;
    c.drawImage(sprites[theme].smoke, ...scene[theme].smoke);
  }

  function draw(night, still = false) {
    const s = canvas.width / STEAM_BOX.w;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(s, 0, 0, s, -STEAM_BOX.x * s, -STEAM_BOX.y * s);
    const layers = [["day", 1 - night], ["night", night]].filter((l) => l[1] > 0.004);
    if (still) for (const [theme, a] of layers) plume(theme, a);
    for (const p of puffs) {
      const q = p.age / p.life;
      const r = p.r0 + (p.r1 - p.r0) * (1 - (1 - q) ** 2.2);
      const fade = Math.min(1, p.age / 0.12) * (1 - Math.max(0, (q - 0.22) / 0.78)) ** 1.6;
      const size = (r / 40) * CELL;
      const soft = Math.min(1, Math.max(0, (q - 0.16) / 0.4));
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      for (const [theme, a] of layers) {
        // Crisp painted edge at the chimney, dissolving into a soft one as it ages.
        for (const [row, k] of [[1, soft], [0, 1 - soft]]) {
          if (k < 0.01) continue;
          c.globalAlpha = p.alpha * fade * a * k;
          c.drawImage(sprites[theme].puffs, p.cell * CELL, row * CELL, CELL, CELL, -size / 2, -size / 2, size, size);
        }
      }
      c.restore();
    }
    c.globalAlpha = 1;
  }

  return { step, draw, burst };
}
