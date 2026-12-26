import { art, box, scene, TRAIN } from "../../lib/scene";

const CELL = 48;
const at = ([x, y, w, h]) => box([x - TRAIN.left, y - TRAIN.top, w, h]);

/** One theme's train: painted body, 25 separate wheels and the coupling rod that joins the drivers. */
export function TrainArt({ theme }) {
  const { train, wheels, rod } = scene[theme];
  return (
    <div data-fade={`solid-${theme}`} data-train={theme} style={{ position: "absolute", inset: 0 }}>
      <img src={art(`${theme}-train`)} alt="" draggable="false" style={at(train)} />
      {wheels.map(([cx, cy, r], i) => (
        <span
          key={i}
          data-wheel={r}
          style={{
            ...at([cx - CELL / 2, cy - CELL / 2, CELL, CELL]),
            backgroundImage: `url(${art(`${theme}-wheels`)})`,
            backgroundPosition: `${-i * CELL}px 0`,
            backgroundSize: `${wheels.length * CELL}px ${CELL}px`,
            willChange: "transform",
          }}
        />
      ))}
      <img data-rod src={art(`${theme}-rod`)} alt="" draggable="false" style={{ ...at(rod), willChange: "transform" }} />
    </div>
  );
}

const warm = (a) => `radial-gradient(closest-side, rgba(255,214,140,${a}), rgba(255,176,84,${a * 0.42}) 45%, rgba(255,160,70,0))`;
const lamps = [
  ...[64, 94.5, 125, 155.5].map((x) => [x, 702, 15, 24, 0.85]), // caboose windows
  [1129, 674, 21, 30, 0.8], [1157, 674, 21, 30, 0.8], // cab windows
];

/** Night only: lit windows, the head lamp and its beam along the track. */
export function TrainLights() {
  return (
    <div data-fade="lights" style={{ position: "absolute", inset: 0, mixBlendMode: "screen", pointerEvents: "none" }}>
      <div className="lamp" style={{ position: "absolute", inset: 0 }}>
        {lamps.map(([x, y, w, h, a]) => (
          <span key={x}>
            <span style={{ ...at([x - w / 2, y - h / 2, w, h]), background: `rgba(255,188,96,${a * 0.62})`, filter: "blur(1.5px)" }} />
            <span style={{ ...at([x - 32, y - 32, 64, 64]), background: warm(0.3) }} />
          </span>
        ))}
        <span style={{ ...at([1313, 619, 106, 106]), background: warm(0.75) }} />
        <span style={{ ...at([1368, 596, 330, 176]), filter: "blur(9px)" }}>
          <span style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(90deg, rgba(255,220,150,.34), rgba(255,206,130,.1) 45%, rgba(255,200,120,0))",
            clipPath: "polygon(0 40%, 100% 14%, 100% 100%, 34% 100%, 0 48%)",
          }} />
        </span>
      </div>
    </div>
  );
}
