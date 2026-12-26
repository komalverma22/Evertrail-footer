import { art, box, scene, THEMES } from "../../lib/scene";

/** Hills, telegraph line, plains and track. Always still. */
export default function Landscape() {
  return THEMES.map((t) => <img key={t} data-fade={`solid-${t}`} src={art(`${t}-land`)} alt="" draggable="false" style={box(scene[t].land)} />);
}
