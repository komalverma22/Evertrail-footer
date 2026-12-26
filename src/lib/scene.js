// Geometry of the layers cut from the two Figma illustrations, in artwork pixels.
import data from "../assets/scene.json";

const files = import.meta.glob("../assets/art/*.webp", { eager: true, import: "default" });
export const art = (name) => files[`../assets/art/${name}.webp`];

export const scene = data;
export const STAGE_W = data.stage[0];
export const STAGE_H = data.stage[1];

export const MIN_STAGE_WIDTH = 900; // phones crop the scene to its right side instead of shrinking it further
export const TRAIN = { speed: 66, left: 12, right: 1428, top: 612, height: 164 };
export const THEMES = ["day", "night"];

export const SKY = {
  day: "linear-gradient(180deg,#4291b3 0%,#4393b5 16.7%,#4696b7 33.4%,#4999ba 47.8%,#4a9abb 53.4%,#4d9cbc 59%,#52a0be 66.7%,#59a4c1 73.4%,#64abc5 80.1%)",
  night: "linear-gradient(180deg,#011c36 0%,#021d38 16.7%,#032140 33.4%,#032748 47.8%,#032a4d 53.4%,#042e52 59%,#08365f 66.7%,#0d416f 73.4%,#185184 80.1%)",
};
export const SKY_TOP = { day: "#4090b3", night: "#011c36" };

/** Moves a sky element down when the sky is squeezed (one-screen version only). `share` is how much of the squeeze it takes. */
export const squeezed = (top, share) => `calc(${top}px + var(--squeeze, 0px) * ${share})`;

export const box = ([left, top, width, height]) => ({ position: "absolute", left, top, width, height });
