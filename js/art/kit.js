// @ts-check
// Shared drawing helpers for placeholder scene art (1600x900 viewBox).
// Final art will be Blender renders split into back / mid / front layers with the same names.

export const VB = 'viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"';

export function svg(inner, defs = '') {
  return `<svg ${VB}><defs>${defs}</defs>${inner}</svg>`;
}

/** Sky colors by time block: Morning, Afternoon, Evening, Night. */
export function sky(t) {
  return [
    ['#9fc3d9', '#f4d9a8'],
    ['#6fa6d6', '#f2c98a'],
    ['#3b2a5a', '#e2703a'],
    ['#05070f', '#1a1430'],
  ][t] || ['#05070f', '#1a1430'];
}

export function lin(id, stops, vertical = true) {
  const dir = vertical ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"';
  return `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
}

export function rad(id, stops, cx = '50%', cy = '50%', r = '60%') {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
}

/** City skyline with palms, clipped to a rectangle. */
export function skyline(x, y, w, hgt, t, seed = 1) {
  const [top, bottom] = sky(t);
  const night = t >= 2;
  const id = `sky${seed}`;
  let s = `<defs>${lin(id, [[0, top], [1, bottom]])}<clipPath id="c${id}"><rect x="${x}" y="${y}" width="${w}" height="${hgt}"/></clipPath></defs>`;
  s += `<g clip-path="url(#c${id})"><rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="url(#${id})"/>`;
  let bx = x - 10;
  let i = 0;
  while (bx < x + w) {
    const bw = 40 + ((i * 37 + seed * 13) % 70);
    const bh = 80 + ((i * 53 + seed * 29) % (hgt * 0.7));
    const by = y + hgt - bh;
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${night ? '#0b0d18' : '#5a6a80'}" opacity="${night ? 1 : 0.75}"/>`;
    for (let wy = by + 12; wy < y + hgt - 10; wy += 18) {
      for (let wx = bx + 6; wx < bx + bw - 8; wx += 14) {
        if ((wx * 7 + wy * 3 + seed) % 5 < (night ? 2 : 0.5)) s += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="#ffd98a" opacity="0.85"/>`;
      }
    }
    bx += bw + 6;
    i++;
  }
  for (let p = 0; p < 3; p++) s += palm(x + w * (0.15 + p * 0.33), y + hgt, 0.55 + (p % 2) * 0.15, night ? '#050608' : '#2c3b2a');
  if (night) s += `<circle cx="${x + w * 0.8}" cy="${y + 50}" r="16" fill="#f4ecd2" opacity="0.8"/>`;
  s += `</g>`;
  return s;
}

export function palm(x, y, s, color) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}">
    <path d="M-6 0 Q-14 -160 4 -300 L12 -300 Q0 -160 8 0 Z"/>
    <path d="M8 -300 Q80 -330 140 -280 Q80 -300 8 -290 Z"/><path d="M8 -300 Q-60 -340 -130 -290 Q-60 -305 8 -292 Z"/>
    <path d="M8 -300 Q60 -260 100 -200 Q50 -250 4 -292 Z"/><path d="M8 -300 Q-40 -250 -90 -190 Q-30 -250 6 -292 Z"/>
    <path d="M8 -300 Q30 -360 90 -380 Q40 -340 10 -296 Z"/>
  </g>`;
}

/**
 * Standing figure. (x, y) = feet. Height about 440 * s.
 * @param {number} x @param {number} y @param {number} s
 * @param {{skin:string, suit:string, shirt?:string, hair?:string, hairColor?:string, pants?:string, hat?:string, accent?:string, seated?:boolean, shades?:boolean}} o
 */
export function figure(x, y, s, o) {
  const pants = o.pants || shade(o.suit, -12);
  const hc = o.hairColor || '#111';
  let hair = '';
  let hairBack = '';
  if (o.hair === 'curls') {
    hairBack = `<circle cx="-44" cy="-446" r="34" fill="${hc}"/><circle cx="44" cy="-446" r="34" fill="${hc}"/><circle cx="-50" cy="-400" r="30" fill="${hc}"/><circle cx="50" cy="-400" r="30" fill="${hc}"/><circle cx="-40" cy="-360" r="26" fill="${hc}"/><circle cx="40" cy="-360" r="26" fill="${hc}"/>`;
    hair = `<circle cx="-22" cy="-482" r="26" fill="${hc}"/><circle cx="22" cy="-482" r="26" fill="${hc}"/><circle cx="0" cy="-494" r="26" fill="${hc}"/>`;
  }
  else if (o.hair === 'slick' || o.hair === 'short') hair = `<path d="M-38 -440 C-40 -490 40 -490 38 -440 C26 -460 -26 -460 -38 -440 Z" fill="${hc}"/>`;
  else if (o.hair === 'horseshoe') hair = `<path d="M-40 -430 L-36 -455 L-30 -420 Z M40 -430 L36 -455 L30 -420 Z" fill="${hc}"/>`;
  else if (o.hair === 'bob') hair = `<path d="M-46 -420 C-50 -495 50 -495 46 -420 L40 -400 L-40 -400 Z" fill="${hc}"/>`;
  else if (o.hair === 'hightop') hair = `<rect x="-34" y="-510" width="68" height="60" fill="${hc}"/>`;
  else if (o.hair === 'beanie') hair = `<path d="M-42 -440 C-42 -500 42 -500 42 -440 Z" fill="${hc}"/>`;
  else if (o.hair === 'cap') hair = `<path d="M-40 -446 C-40 -492 40 -492 40 -446 Z" fill="${hc}"/><path d="M-44 -446 L56 -446 L60 -436 L-44 -436 Z" fill="#05070d"/>`;
  else if (o.hair === 'pixie') hair = `<path d="M-40 -430 C-44 -490 40 -495 42 -450 C20 -462 -10 -450 -40 -430 Z" fill="${hc}"/>`;
  const hat = o.hat ? `<ellipse cx="0" cy="-468" rx="78" ry="12" fill="${o.hat}"/><path d="M-36 -468 C-34 -508 34 -508 36 -468 Z" fill="${o.hat}"/>` : '';
  const legs = o.seated
    ? `<rect x="-60" y="-200" width="120" height="44" rx="16" fill="${pants}"/><rect x="-60" y="-170" width="40" height="170" fill="${pants}"/><rect x="20" y="-170" width="40" height="170" fill="${pants}"/>`
    : `<rect x="-52" y="-210" width="46" height="210" rx="10" fill="${pants}"/><rect x="6" y="-210" width="46" height="210" rx="10" fill="${pants}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="90" ry="14" fill="#000" opacity="0.35"/>
    ${legs}
    <path d="M-80 -370 Q0 -395 80 -370 L66 -190 L-66 -190 Z" fill="${o.suit}"/>
    ${o.shirt ? `<path d="M-22 -385 L0 -320 L22 -385 Z" fill="${o.shirt}"/>` : ''}
    ${o.accent ? `<rect x="-66" y="-250" width="132" height="12" fill="${o.accent}"/>` : ''}
    <rect x="-104" y="-372" width="32" height="170" rx="16" fill="${shade(o.suit, -8)}"/><rect x="72" y="-372" width="32" height="170" rx="16" fill="${shade(o.suit, -8)}"/>
    <circle cx="-88" cy="-196" r="16" fill="${o.skin}"/><circle cx="88" cy="-196" r="16" fill="${o.skin}"/>
    <rect x="-16" y="-405" width="32" height="30" fill="${shade(o.skin, -25)}"/>
    ${hairBack}
    <ellipse cx="0" cy="-440" rx="40" ry="50" fill="${o.skin}"/>
    ${o.shades
      ? `<path d="M-30 -452 L-4 -452 L-6 -438 L-28 -438 Z M4 -452 L30 -452 L28 -438 L6 -438 Z" fill="#0a0a0a"/>`
      : `<ellipse cx="-14" cy="-444" rx="5" ry="3.5" fill="#1a1210"/><ellipse cx="14" cy="-444" rx="5" ry="3.5" fill="#1a1210"/>`}
    <path d="M-10 -414 Q0 -409 10 -414" stroke="${shade(o.skin, -55)}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${hair}${hat}
  </g>`;
}

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const gg = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return '#' + ((1 << 24) | (r << 16) | (gg << 8) | b).toString(16).slice(1);
}

/** Paper note / sign with text. */
export function note(x, y, w, hgt, lines, { rot = 0, fill = '#efe4cf', color = '#1a1410', size = 16, font = 'Courier New, monospace' } = {}) {
  const text = lines.map((l, i) => `<text x="${x + 10}" y="${y + 24 + i * (size + 6)}" font-family="${font}" font-size="${size}" fill="${color}">${l}</text>`).join('');
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + hgt / 2})"><rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="${fill}"/>${text}</g>`;
}

export const PEOPLE_FIG = {
  peaches: { skin: '#7a4a2a', suit: '#141414', shirt: '#2a1c22', hair: 'curls', hairColor: '#1c120d', pants: '#1d1520' },
  pruitt: { skin: '#e0b48f', suit: '#1f2b45', shirt: '#cfd6e6', hair: 'horseshoe', hairColor: '#7a5a3a', pants: '#18213a', accent: '#0e1424' },
  nico: { skin: '#c48a5d', suit: '#5c1726', shirt: '#f2efe8', hair: 'slick', hairColor: '#0e0c0b', pants: '#1a1a1a' },
  celeste: { skin: '#f0cfae', suit: '#0d0d0d', hair: 'bob', hairColor: '#e2c27a', pants: '#0d0d0d' },
  dez: { skin: '#8a5a36', suit: '#a3221d', shirt: '#f2efe8', hair: 'hightop', hairColor: '#120c09', pants: '#111' },
  wayman: { skin: '#5a3a22', suit: '#c9761f', shirt: '#3b1d5a', hair: 'beanie', hairColor: '#2a6e4a', pants: '#2b2b38' },
  daniels: { skin: '#d9a982', suit: '#14213d', shirt: '#cfd6e6', hair: 'cap', hairColor: '#0f1a33', pants: '#101a30' },
  thug: { skin: '#a87a55', suit: '#1a1a1a', shirt: '#3a0d0d', hair: 'short', hairColor: '#111', pants: '#111' },
  angela: { skin: '#6e4528', suit: '#f2eee6', hair: 'pixie', hairColor: '#120c0a', pants: '#e9e4da', hat: '#f6f2ea' },
  sunny: { skin: '#4f3220', suit: '#5a4630', shirt: '#d9d2c0', hair: 'short', hairColor: '#8d8a84', pants: '#3f3122' },
  shame: { skin: '#6b4426', suit: '#121212', shirt: '#f2efe8', hair: 'none', pants: '#0d0d0d', shades: true },
  // Chapter 2 (drawn stand-ins until painted art arrives)
  miller: { skin: '#9a6a48', suit: '#5b5446', shirt: '#d8d0bc', hair: 'short', hairColor: '#4a3a2c', pants: '#3e392f' },
  ricky: { skin: '#b07a50', suit: '#1e1410', shirt: '#7a1e1e', hair: 'slick', hairColor: '#0e0c0b', pants: '#1a1a22' },
  bartender: { skin: '#c49270', suit: '#2a2a2a', shirt: '#e6e0d2', hair: 'horseshoe', hairColor: '#6a6a6a', pants: '#1a1a1a' },
  // Chapter 5
  diane: { skin: '#6b4329', suit: '#7a5a6e', shirt: '#e6dccb', hair: 'bob', hairColor: '#24160f', pants: '#3a3340' },
  // Chapter 6 (Cartagena)
  ortega: { skin: '#b07a50', suit: '#d6cfb2', shirt: '#efe8d4', hair: 'slick', hairColor: '#1a120c', pants: '#bdb495', accent: '#1f2b45' },
  ines: { skin: '#8a5a36', suit: '#2e6a8a', shirt: '#f4f0e4', hair: 'bob', hairColor: '#c8c8c8', pants: '#2e6a8a' },
  mudo: { skin: '#7a4a2a', suit: '#5a6a5a', shirt: '#d8d0bc', hair: 'beanie', hairColor: '#3a4a5a', pants: '#3a3a44' },
  // Chapter 7
  voss: { skin: '#e8c3a0', suit: '#3c3f46', shirt: '#f2efe8', hair: 'slick', hairColor: '#d4d4d4', pants: '#33363c', accent: '#1f2b45' },
};
