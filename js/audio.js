// @ts-check
// Sound: a soundtrack (music + room ambience, crossfaded) plus stingers and small synthesized UI effects.
//
// Four channels, each with its own volume (saved between sessions): music, ambience, effects, voice.
// Music is picked by priority from "layers" that parts of the game raise and drop:
//   cutscene > dialogue (interrogations) > board > heat > scene > title
// Loops use Web Audio buffers, so they repeat without a gap. Files live in assets/audio/.

const PRIORITY = ['cutscene', 'dialogue', 'board', 'heat', 'scene', 'title'];
const FADE = 1.6;          // seconds for a music/ambience crossfade
const VOL_KEY = 'shame-audio-v1';

let ctx = null;
/** @type {{master: GainNode, music: GainNode, ambience: GainNode, sfx: GainNode, voice: GainNode, duck: GainNode, ambDuck: GainNode, talkDuck: GainNode} | null} */
let bus = null;
const vol = { master: 0.9, music: 0.7, ambience: 0.8, sfx: 0.8, voice: 1.0, muted: false };
try { Object.assign(vol, JSON.parse(localStorage.getItem(VOL_KEY) || '{}')); } catch { /* defaults */ }

const layers = /** @type {Record<string, string|null>} */ ({});
let ambienceWanted = /** @type {string|null} */ (null);
const playing = { music: /** @type {any} */ (null), ambience: /** @type {any} */ (null) };
const buffers = new Map();

function ac() {
  if (!ctx) {
    ctx = new (window.AudioContext || /** @type {any} */ (window).webkitAudioContext)();
    const g = () => ctx.createGain();
    bus = { master: g(), music: g(), ambience: g(), sfx: g(), voice: g(), duck: g(), ambDuck: g(), talkDuck: g() };
    // music and room sound both pass through talkDuck, which dips while someone is speaking
    bus.duck.connect(bus.music).connect(bus.talkDuck);
    bus.ambDuck.connect(bus.ambience).connect(bus.talkDuck);
    bus.talkDuck.connect(bus.master);
    bus.voice.connect(bus.master);
    bus.sfx.connect(bus.master);
    bus.master.connect(ctx.destination);
    applyVolumes();
  }
  return ctx;
}

function applyVolumes() {
  if (!bus) return;
  const t = ctx.currentTime;
  bus.master.gain.setTargetAtTime(vol.muted ? 0 : vol.master, t, 0.05);
  bus.music.gain.setTargetAtTime(vol.music, t, 0.05);
  bus.ambience.gain.setTargetAtTime(vol.ambience, t, 0.05);
  bus.sfx.gain.setTargetAtTime(vol.sfx, t, 0.05);
  bus.voice.gain.setTargetAtTime(vol.voice, t, 0.05);
}

// Browsers only allow sound after the player interacts; start (and catch up) on the first click or key.
function unlock() {
  const a = ac();
  if (a.state === 'suspended') a.resume().then(sync);
  else sync();
}
if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', unlock, { capture: true });
  window.addEventListener('keydown', unlock, { capture: true });
}

async function load(path) {
  if (!buffers.has(path)) {
    buffers.set(path, fetch(path).then((r) => r.arrayBuffer()).then((b) => ac().decodeAudioData(b)).catch(() => null));
  }
  return buffers.get(path);
}

/** Crossfade one looping channel to a new file (or silence). */
async function crossfade(channel, path) {
  const cur = playing[channel];
  if ((cur && cur.path) === path) return;
  const a = ac();
  if (cur && !cur.src) playing[channel] = null;            // still loading: just forget it
  else if (cur) {
    cur.gain.gain.cancelScheduledValues(a.currentTime);
    cur.gain.gain.setTargetAtTime(0, a.currentTime, FADE / 4);
    cur.src.stop(a.currentTime + FADE * 1.5);
    playing[channel] = null;
  }
  if (!path) return;
  const token = { path };
  playing[channel] = token;
  const buf = await load(path);
  if (playing[channel] !== token || !buf) return;        // something else was asked for while loading
  const src = a.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const gain = a.createGain();
  gain.gain.value = 0;
  src.connect(gain).connect(channel === 'music' ? bus.duck : bus.ambDuck);
  src.start();
  gain.gain.setTargetAtTime(1, a.currentTime, FADE / 4);
  Object.assign(token, { src, gain });
}

function topMusic() {
  for (const k of PRIORITY) if (layers[k]) return layers[k];
  return null;
}

function sync() {
  if (!ctx || ctx.state !== 'running') return;
  const m = topMusic();
  crossfade('music', m ? `assets/audio/music/${m}.ogg` : null);
  crossfade('ambience', ambienceWanted ? `assets/audio/ambience/${ambienceWanted}.ogg` : null);
}

/** @type {Set<AudioBufferSourceNode>} */
const stingsPlaying = new Set();

export const music = {
  /** Raise or drop a music layer. track is a file name in assets/audio/music without .ogg; null drops the layer. */
  set(layer, track) {
    if (layers[layer] === (track || null)) return;
    layers[layer] = track || null;
    sync();
  },
  /** Drop every layer (going back to the title, starting over). */
  clear() { for (const k of PRIORITY) layers[k] = null; sync(); },
  /** Room ambience: a file name in assets/audio/ambience without .ogg, or null. */
  ambience(name) {
    if (ambienceWanted === (name || null)) return;
    ambienceWanted = name || null;
    sync();
  },
  /** Quieter room sound, e.g. during cutscenes. */
  duckAmbience(on) {
    if (!bus) return;
    bus.ambDuck.gain.setTargetAtTime(on ? 0.3 : 1, ctx.currentTime, 0.4);
  },
  /** What's playing right now (for the console: shameDebug.music.now()). */
  now() {
    return {
      audio: ctx ? ctx.state : 'not started',
      music: playing.music && playing.music.path, ambience: playing.ambience && playing.ambience.path,
      layers: Object.fromEntries(PRIORITY.filter((k) => layers[k]).map((k) => [k, layers[k]])),
    };
  },
  /** Stop every sting still playing (a long build cut off by its hit). */
  stopStings() {
    for (const s of stingsPlaying) { try { s.stop(); } catch { /* already ended */ } }
    stingsPlaying.clear();
  },
  /** A one-shot musical sting; the music dips underneath it. */
  async sting(name) {
    if (!ctx || ctx.state !== 'running' || vol.muted) return;
    const buf = await load(`assets/audio/stingers/${name}.ogg`);
    if (!buf) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(bus.sfx);
    stingsPlaying.add(src);
    src.onended = () => stingsPlaying.delete(src);
    const t = ctx.currentTime;
    bus.duck.gain.cancelScheduledValues(t);
    bus.duck.gain.setTargetAtTime(0.35, t, 0.08);
    bus.duck.gain.setTargetAtTime(1, t + buf.duration - 0.6, 0.5);
    src.start();
  },
};

// ---------------------------------------------------------------- voice lines
let talking = null;

/** Play one recorded line (stopping any line still playing). Resolves when it ends or is cut off. */
export async function speak(path) {
  hush();
  if (!ctx || ctx.state !== 'running' || vol.muted) return;
  const token = {};
  talking = token;
  const buf = await load(path);
  if (talking !== token || !buf) return;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.connect(bus.voice);
  const t = ctx.currentTime;
  bus.talkDuck.gain.cancelScheduledValues(t);
  bus.talkDuck.gain.setTargetAtTime(0.45, t, 0.08);
  token.src = src;
  return new Promise((resolve) => {
    src.onended = () => {
      if (talking === token) { talking = null; bus.talkDuck.gain.setTargetAtTime(1, ctx.currentTime, 0.35); }
      resolve(undefined);
    };
    src.start();
  });
}

/** Stop the line that's playing (the player clicked on, closed the window, ...). */
export function hush() {
  const cur = talking;
  talking = null;
  if (cur && cur.src) { try { cur.src.stop(); } catch { /* already ended */ } }
  if (bus) bus.talkDuck.gain.setTargetAtTime(1, ctx.currentTime, 0.25);
}

/** Volumes for the sound panel (0..1). */
export function getVolumes() { return { ...vol }; }
export function setVolume(kind, v) {
  vol[kind] = v;
  try { localStorage.setItem(VOL_KEY, JSON.stringify(vol)); } catch { /* private mode */ }
  ac();
  applyVolumes();
}

// ---------------------------------------------------------------- small synthesized UI effects
function tone({ freq = 440, type = 'sine', dur = 0.15, gain = 0.15, slide = 0, delay = 0 }) {
  if (vol.muted) return;
  try {
    const a = ac();
    const t = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = /** @type {OscillatorType} */ (type);
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus.sfx);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch { /* audio unavailable */ }
}

function noise(dur = 0.08, gain = 0.2) {
  if (vol.muted) return;
  try {
    const a = ac();
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
    const src = a.createBufferSource();
    const g = a.createGain();
    g.gain.value = gain;
    src.buffer = buf;
    src.connect(g).connect(bus.sfx);
    src.start();
  } catch { /* audio unavailable */ }
}

/** A one-shot sound effect from assets/audio/sfx/ (a shotgun, a door, a phone). The music keeps playing. */
async function effect(name) {
  if (!ctx || ctx.state !== 'running' || vol.muted) return;
  const buf = await load(`assets/audio/sfx/${name}.ogg`);
  if (!buf) return;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.connect(bus.sfx);
  src.start();
}

export const sfx = {
  /** Play assets/audio/sfx/<name>.ogg once. */
  play(name) { effect(name); },
  clue() { music.sting('clue-found'); },
  pin() { noise(0.06, 0.35); music.sting('deduction-correct'); },
  wrong() { tone({ freq: 220, type: 'sawtooth', dur: 0.25, gain: 0.07, slide: -90 }); },
  wrongCall() { music.sting('wrong-call'); },
  solved() { music.sting('case-solved'); },
  gameOver() { music.sting('game-over'); },
  click() { noise(0.02, 0.12); },
  type() { tone({ freq: 1200 + Math.random() * 300, type: 'square', dur: 0.015, gain: 0.02 }); },
  heat() { tone({ freq: 140, type: 'sawtooth', dur: 0.5, gain: 0.08, slide: 60 }); },
  cash() { tone({ freq: 880, type: 'square', dur: 0.06, gain: 0.05 }); tone({ freq: 1320, type: 'square', dur: 0.12, gain: 0.05, delay: 0.07 }); },
  crack() { tone({ freq: 392, type: 'triangle', dur: 0.15 }); tone({ freq: 523, type: 'triangle', dur: 0.15, delay: 0.12 }); tone({ freq: 784, type: 'triangle', dur: 0.35, delay: 0.24 }); },
};

export function setMuted(v) { setVolume('muted', v); }
export function isMuted() { return !!vol.muted; }
