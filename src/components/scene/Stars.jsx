import { art, STAGE_W } from "../../lib/scene";

const H = 480;
const rhythm = [["3.1s", "0s"], ["4.3s", "-1.4s"], ["2.6s", "-0.7s"], ["5.2s", "-3s"]];

/** The painted stars, split into four sets that twinkle out of step. A fainter mirrored set continues them behind the text. */
export default function Stars() {
  return <div className="star-field">{rhythm.map(([t, d], i) => (
    <div key={i} aria-hidden data-fade="stars" style={{ position: "absolute", left: 0, top: 0 }}>
      <div className="twinkle" style={{ "--t": t, "--d": d }}>
        <img src={art(`stars-${i}`)} alt="" width={STAGE_W} height={H} style={{ position: "absolute", left: 0, top: 0 }} />
        <img src={art(`stars-${i}`)} alt="" width={STAGE_W} height={H} style={{ position: "absolute", left: 0, top: -H, transform: "scaleY(-1)", opacity: 0.2 }} />
      </div>
    </div>
  ))}</div>;
}
