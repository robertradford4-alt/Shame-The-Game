// @ts-check
// Painted character art (assets/characters/<who>/). Anyone without art falls back to the drawn SVG figure/portrait.
import { CHARACTERS } from './characters.js';

/**
 * Which art set plays each role. Change a value to recast, e.g. nico: 'nico-alt'.
 * Scene marks that aren't a character name map here too (the lobby's "lurker" is Mendoza's man).
 */
export const CAST = {
  nico: 'nico',
  lurker: 'thug',
  // Chapter 3: Mendoza's enforcers get names, and the bartender is Lorraine
  silk: 'enforcer1',
  deacon: 'enforcer2',
  deaconTee: 'enforcer2',   // Chapter 5: the Peaches T-shirt
  lorraine: 'bartender',
  // Chapter 4: Mendoza in his chair at the exchange
  mendozaSeated: 'mendoza',
  // Chapter 6: El Mudo speaks in the finale as Tomás (same art)
  tomas: 'mudo',
  // Chapter 6: Peaches in her toucan sun hat
  peachesHat: 'peaches',
};

/**
 * Per-role placement: a special pose instead of standing, scale against the Blender mark,
 * and a nudge in screen pixels.
 */
const PLACE = {
  // His seated art brings its own crate, laid over the rendered one.
  wayman: { pose: 'seated', scale: 0.97, dx: 22, dy: 22 },
  // Chapter 2: Miller sits in the booth across the table (the table in front hides his legs).
  miller: { pose: 'seated', scale: 1, dx: 0, dy: 0 },
  mendozaSeated: { pose: 'seated', scale: 1, dx: 0, dy: 0 },
  deaconTee: { pose: 'peaches', scale: 1, dx: 0, dy: 0 },
  peachesHat: { pose: 'hat', scale: 1, dx: 0, dy: 0 },
  // Lorraine's art is full-body now; she stands on her mark behind the bar and the bar hides her legs.
};

/** @param {string} who */
export const art = (who) => CHARACTERS[CAST[who] || who];

/**
 * SVG for a painted character standing on a Blender mark: a soft contact shadow plus the figure,
 * with a slow idle breath so nobody looks like a cardboard cutout.
 * @param {string} who role or mark name
 * @param {{x:number, y:number, height:number}} m mark in 1600x900 screen space (feet and head height)
 * @returns {string|null} null when there is no art for this role
 */
export function spriteAt(who, m) {
  const a = art(who);
  if (!a || !a.stand) return null;
  const p = PLACE[who] || {};
  const pose = p.pose && a.poses && a.poses[p.pose];
  // a special pose is a single still; otherwise idle frames share one canvas (feet aligned)
  const base = pose || (a.idle && a.idle.length ? a.idle[0] : a.stand);
  const frames = !pose && a.idle && a.idle.length > 1 ? ` data-frames="${a.idle.map((f) => f.src).join('|')}"` : '';
  const h = m.height * (p.scale || 1);
  const w = h * base.w / base.h;
  const x = m.x + (p.dx || 0);
  const y = m.y + (p.dy || 0);
  const delay = -((who.charCodeAt(0) * 37) % 40) / 10;
  return `<ellipse cx="${x}" cy="${y - h * 0.004}" rx="${w * 0.42}" ry="${h * 0.022}" fill="#000" opacity="0.5" filter="url(#spriteShadow)"/>` +
    `<image class="sprite idle" style="animation-delay:${delay}s"${frames} href="${base.src}" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
}

/** Filter defs the sprite layer needs once per SVG. */
export const SPRITE_DEFS = '<defs><filter id="spriteShadow" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6"/></filter></defs>';

/**
 * Portrait image for dialogue, falling back through mood → default.
 * @param {string} who
 * @param {string} [mood]
 * @returns {string|null}
 */
export function portraitSrc(who, mood) {
  const a = art(who);
  if (!a) return null;
  return (mood && a.portraits[mood]) || a.portraits.default || null;
}

/** Every painted image, for preloading. */
export function allArt() {
  const out = [];
  for (const a of Object.values(CHARACTERS)) {
    if (a.stand) out.push(a.stand.src);
    out.push(...Object.values(a.portraits));
    if (a.scene) out.push(a.scene);
    for (const f of a.walk || []) out.push(f.src);
    for (const f of a.idle || []) out.push(f.src);
    for (const f of Object.values(a.poses || {})) out.push(f.src);
  }
  return out;
}

/*
 * Idle animation: every painted figure with idle frames steps through them ping-pong (1 2 3 4 3 2 ...),
 * each at its own offset so a room full of people doesn't move in lockstep.
 */
const IDLE_MS = 420;
if (typeof document !== 'undefined') {
  let tick = 0;
  setInterval(() => {
    tick++;
    for (const el of document.querySelectorAll('image.sprite[data-frames]')) {
      const frames = /** @type {string} */ (el.getAttribute('data-frames')).split('|');
      const cycle = frames.length * 2 - 2;
      const offset = frames[0].length;   // differs per character, stays fixed between ticks
      const step = (tick + offset) % cycle;
      const i = step < frames.length ? step : cycle - step;
      if (el.getAttribute('href') !== frames[i]) el.setAttribute('href', frames[i]);
    }
  }, IDLE_MS);
}

/**
 * A character walking into frame, then turning to face camera (their idle loop). Pure SVG animation,
 * so it plays inside a cutscene panel with no script. Coordinates are the 1600x900 scene space.
 * @param {string} who
 * @param {{fromX:number, toX:number, y:number, height:number, secs?:number, delay?:number, light?:string}} o
 *   y/height: where the feet land and how tall they stand there (use a Blender mark's numbers)
 * @returns {string} SVG markup (empty when the character has no walk cycle)
 */
export function walkOn(who, o) {
  const a = art(who);
  if (!a || !a.walk || !a.walk.length) return '';
  const secs = o.secs ?? 2.6;
  const delay = o.delay ?? 0.4;
  const stepSecs = 0.8;                       // one full cycle of walk frames
  const w0 = a.walk[0];
  const ww = o.height * w0.w / w0.h;
  const wx = (x) => x - ww / 2;
  const walkFrames = a.walk.map((f) => f.src).join(';');
  const end = delay + secs;
  let out = `<g style="filter:${o.light || 'none'}">`;
  // contact shadow travels with him
  out += `<ellipse cy="${o.y}" rx="${ww * 0.3}" ry="${o.height * 0.02}" fill="#000" opacity="0.5" filter="url(#spriteShadow)">` +
    `<animate attributeName="cx" from="${o.fromX}" to="${o.toX}" begin="${delay}s" dur="${secs}s" fill="freeze"/></ellipse>`;
  out += `<image href="${w0.src}" x="${wx(o.fromX)}" y="${o.y - o.height}" width="${ww}" height="${o.height}" preserveAspectRatio="none">` +
    `<animate attributeName="href" values="${walkFrames}" calcMode="discrete" begin="${delay}s" dur="${stepSecs}s" repeatCount="indefinite"/>` +
    `<animate attributeName="x" from="${wx(o.fromX)}" to="${wx(o.toX)}" begin="${delay}s" dur="${secs}s" fill="freeze"/>` +
    `<set attributeName="visibility" to="hidden" begin="${end}s" fill="freeze"/></image>`;
  const still = a.idle && a.idle.length ? a.idle : [a.stand];
  if (still[0]) {
    const s0 = still[0];
    const sw = o.height * s0.w / s0.h;
    const loop = still.length > 1 ? [...still, ...still.slice(1, -1).reverse()].map((f) => f.src).join(';') : '';
    out += `<image href="${s0.src}" x="${o.toX - sw / 2}" y="${o.y - o.height}" width="${sw}" height="${o.height}" preserveAspectRatio="none" visibility="hidden">` +
      `<set attributeName="visibility" to="visible" begin="${end}s" fill="freeze"/>` +
      (loop ? `<animate attributeName="href" values="${loop}" calcMode="discrete" begin="${end}s" dur="${0.42 * (still.length * 2 - 2)}s" repeatCount="indefinite"/>` : '') +
      `</image>`;
  }
  return out + '</g>';
}
