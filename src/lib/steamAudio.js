// Whistle and exhaust sounds. Nothing is created, decoded or played until the first click.
import whistleUrl from "../assets/audio/whistle.mp3";
import engineUrl from "../assets/audio/engine.mp3";

let ctx = null;
let master = null;
let buffers = null;
let bytes = null;
let playing = [];

/** Fetch the files ahead of the click (called on hover / focus). No audio is started. */
export function preloadSteamAudio() {
  bytes ??= Promise.all(
    [whistleUrl, engineUrl].map((u) => fetch(u).then((r) => {
      if (!r.ok) throw new Error(`Audio ${r.status}`);
      return r.arrayBuffer();
    }))
  ).catch((e) => { bytes = null; throw e; });
  return bytes;
}

function start(buffer, gain, at) {
  const src = ctx.createBufferSource();
  const g = ctx.createGain();
  src.buffer = buffer;
  g.gain.value = gain;
  src.connect(g).connect(master);
  src.start(at);
  const voice = { src, g };
  src.onended = () => { playing = playing.filter((v) => v !== voice); };
  playing.push(voice);
}

/** Must be called from a click handler so browsers allow the sound. */
export async function playSteam() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  buffers ??= await Promise.all((await preloadSteamAudio()).map((b) => ctx.decodeAudioData(b.slice(0))));

  const now = ctx.currentTime;
  playing.forEach(({ src, g }) => { g.gain.setTargetAtTime(0, now, 0.05); src.stop(now + 0.3); });
  start(buffers[0], 0.62, now + 0.01);
  start(buffers[1], 0.26, now + 0.01);
}

export function stopSteam() {
  playing.forEach(({ src }) => { try { src.stop(); } catch { /* already ended */ } });
  playing = [];
}
