// @ts-check
// Placeholder character portraits: original stylized designs (not actor likenesses).
// Painted portraits in assets/characters/ take over automatically (see sprites.js).
import { portraitSrc } from './sprites.js';

const CAST = {
  shame:   { skin: '#6b4426', hair: 'bald', outfit: 'suit', suit: '#121212', shirt: '#f2efe8', bg: ['#3a1f12', '#0d0b0a'], extras: ['shades', 'goatee', 'hoopL'] },
  peaches: { skin: '#7a4a2a', hair: 'curls', hairColor: '#1c120d', outfit: 'leather', suit: '#141414', shirt: '#2a1c22', bg: ['#5a2a3a', '#120a0d'], extras: ['hoops', 'lips'], lips: '#5b1f2e' },
  angela:  { skin: '#6e4528', hair: 'pixie', hairColor: '#120c0a', outfit: 'jacket', suit: '#0f0f10', shirt: '#1c1c1c', bg: ['#2b2f3a', '#08090c'], extras: ['hat', 'lips', 'studs'], lips: '#6a1830' },
  sunny:   { skin: '#4f3220', hair: 'short', hairColor: '#8d8a84', outfit: 'suit', suit: '#5a4630', shirt: '#d9d2c0', tie: '#6b1f1f', bg: ['#2d3a2a', '#0a0d09'], extras: ['mustache'], mustache: '#9a958d' },
  pruitt:  { skin: '#e0b48f', hair: 'horseshoe', hairColor: '#7a5a3a', outfit: 'uniform', suit: '#1f2b45', shirt: '#cfd6e6', bg: ['#1e2a3a', '#07090d'], extras: ['mustache', 'badge'], mustache: '#6d4f33' },
  nico:    { skin: '#c48a5d', hair: 'slick', hairColor: '#0e0c0b', outfit: 'concierge', suit: '#5c1726', shirt: '#f2efe8', bg: ['#3d2a14', '#0c0906'], extras: ['bowtie', 'sweat'] },
  celeste: { skin: '#f0cfae', hair: 'bob', hairColor: '#e2c27a', outfit: 'dress', suit: '#0d0d0d', shirt: '#0d0d0d', bg: ['#40355a', '#0b0910'], extras: ['pearls', 'lips'], lips: '#9e2b3a' },
  dez:     { skin: '#8a5a36', hair: 'hightop', hairColor: '#120c09', outfit: 'vest', suit: '#a3221d', shirt: '#f2efe8', bg: ['#4a2b10', '#0d0906'], extras: ['grin'] },
  wayman:  { skin: '#5a3a22', hair: 'beanie', hairColor: '#2a6e4a', outfit: 'loud', suit: '#c9761f', shirt: '#3b1d5a', bg: ['#203a3a', '#060c0c'], extras: ['chain', 'foreheadShades', 'grin'] },
  daniels: { skin: '#d9a982', hair: 'cap', hairColor: '#0f1a33', outfit: 'uniform', suit: '#14213d', shirt: '#cfd6e6', bg: ['#1a2438', '#06080c'], extras: ['badge'] },
  mendoza: { skin: '#b98457', hair: 'slick', hairColor: '#0b0a09', outfit: 'suit', suit: '#e8e2d4', shirt: '#111', tie: '#111', bg: ['#4a1010', '#0a0303'], extras: ['ring'] },
  miller:  { skin: '#9a6a48', hair: 'short', hairColor: '#4a3a2c', outfit: 'suit', suit: '#5b5446', shirt: '#d8d0bc', tie: '#3a2a4a', bg: ['#2a3340', '#07090c'], extras: ['mustache'], mustache: '#4a3a2c' },
  ricky:   { skin: '#b07a50', hair: 'slick', hairColor: '#0e0c0b', outfit: 'leather', suit: '#1e1410', shirt: '#7a1e1e', bg: ['#3a1a14', '#0a0504'], extras: ['chain', 'sweat'] },
  bartender: { skin: '#c49270', hair: 'horseshoe', hairColor: '#6a6a6a', outfit: 'vest', suit: '#2a2a2a', shirt: '#e6e0d2', bg: ['#3a2210', '#0a0604'], extras: ['mustache'], mustache: '#777' },
  diane:   { skin: '#6b4329', hair: 'bob', hairColor: '#24160f', outfit: 'jacket', suit: '#7a5a6e', shirt: '#e6dccb', bg: ['#3a2a30', '#0b080a'], extras: ['studs'] },
  voss:    { skin: '#e8c3a0', hair: 'slick', hairColor: '#cfcfcf', outfit: 'suit', suit: '#5a5d63', shirt: '#f2efe8', tie: '#1f2b45', bg: ['#2a2d33', '#07080a'], extras: [] },
  anchor:  { skin: '#d9a982', hair: 'bob', hairColor: '#6a3a1a', outfit: 'jacket', suit: '#1f3a6a', shirt: '#f2efe8', bg: ['#1a2a44', '#05080d'], extras: ['pearls', 'lips'], lips: '#9e2b3a' },
  // Chapter 6 (Cartagena)
  ortega:  { skin: '#b07a50', hair: 'cap', hairColor: '#cfc6a6', outfit: 'uniform', suit: '#d6cfb2', shirt: '#efe8d4', bg: ['#4a3a1a', '#0c0904'], extras: ['mustache', 'badge'], mustache: '#1a120c' },
  ines:    { skin: '#8a5a36', hair: 'bob', hairColor: '#c8c8c8', outfit: 'dress', suit: '#2e6a8a', shirt: '#f4f0e4', bg: ['#2a4a3a', '#06100c'], extras: ['studs'] },
  mudo:    { skin: '#7a4a2a', hair: 'beanie', hairColor: '#3a4a5a', outfit: 'vest', suit: '#5a6a5a', shirt: '#d8d0bc', bg: ['#1a3a4a', '#050c10'], extras: ['goatee'] },
  tomas:   { skin: '#7a4a2a', hair: 'beanie', hairColor: '#3a4a5a', outfit: 'vest', suit: '#5a6a5a', shirt: '#d8d0bc', bg: ['#4a2a1a', '#100604'], extras: ['goatee'] },
  narr:    { skin: '#333', hair: 'bald', outfit: 'suit', suit: '#111', shirt: '#111', bg: ['#222', '#000'], extras: [] },
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const gg = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return '#' + ((1 << 24) | (r << 16) | (gg << 8) | b).toString(16).slice(1);
}

/**
 * Portrait for dialogue, barks and cutscenes: the painted portrait when one exists, otherwise the drawn one.
 * @param {string} who
 * @param {string} [mood] neutral, angry, happy, surprised, or a special shot (getout, confess, phone...); falls back to the default portrait
 */
export function portrait(who, mood) {
  const src = portraitSrc(who, mood);
  if (src) return `<img class="portrait-img" src="${src}" alt="" draggable="false">`;
  const c = CAST[who] || CAST.narr;
  const id = 'p_' + who;
  const skinD = shade(c.skin, -28);
  const skinL = shade(c.skin, 22);
  const has = (x) => c.extras.includes(x);
  let back = '';
  let front = '';

  // Hair behind the head
  if (c.hair === 'curls') {
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 1.25 - Math.PI * 1.12;
      const r = 92 + (i % 3) * 8;
      back += `<circle cx="${150 + Math.cos(a) * r * 0.95}" cy="${170 + Math.sin(a) * r}" r="${30 + (i % 4) * 5}" fill="${shade(c.hairColor, (i % 3) * 8)}"/>`;
    }
    for (let i = 0; i < 10; i++) {
      back += `<circle cx="${70 + (i % 2) * 160 + (i % 3) * 6}" cy="${200 + Math.floor(i / 2) * 26}" r="${26}" fill="${shade(c.hairColor, (i % 2) * 10)}"/>`;
    }
  }
  if (c.hair === 'bob') {
    back += `<path d="M70 150 C70 60 230 60 230 150 L238 245 C200 262 100 262 62 245 Z" fill="${c.hairColor}"/>`;
  }

  // Clothing
  let body = `<path d="M10 360 C20 290 70 262 150 258 C230 262 280 290 290 360 Z" fill="${c.suit}"/>`;
  if (c.outfit === 'suit' || c.outfit === 'concierge') {
    body += `<path d="M118 258 L150 330 L182 258 Z" fill="${c.shirt}"/>`;
    body += `<path d="M118 258 L150 330 L128 360 L96 268 Z" fill="${shade(c.suit, 18)}"/><path d="M182 258 L150 330 L172 360 L204 268 Z" fill="${shade(c.suit, 18)}"/>`;
    if (c.tie) body += `<path d="M144 268 L156 268 L160 330 L150 345 L140 330 Z" fill="${c.tie}"/>`;
    if (who === 'shame') body += `<circle cx="150" cy="285" r="3" fill="#111"/><circle cx="150" cy="305" r="3" fill="#111"/><circle cx="150" cy="325" r="3" fill="#111"/>`;
  } else if (c.outfit === 'leather') {
    body += `<path d="M112 258 L150 360 L188 258 Z" fill="${c.shirt}"/><path d="M112 258 L80 300 L120 360 L150 360 Z" fill="${shade(c.suit, 20)}"/><path d="M188 258 L220 300 L180 360 L150 360 Z" fill="${shade(c.suit, 20)}"/>`;
    body += `<path d="M60 300 Q90 285 110 300" stroke="#333" stroke-width="3" fill="none"/><path d="M240 300 Q210 285 190 300" stroke="#333" stroke-width="3" fill="none"/>`;
  } else if (c.outfit === 'jacket') {
    body += `<path d="M122 258 L150 300 L178 258 Z" fill="${c.shirt}"/><path d="M122 258 L96 280 L130 360 L150 300 Z" fill="${shade(c.suit, 14)}"/><path d="M178 258 L204 280 L170 360 L150 300 Z" fill="${shade(c.suit, 14)}"/>`;
  } else if (c.outfit === 'uniform') {
    body += `<path d="M120 258 L150 290 L180 258 Z" fill="${c.shirt}"/><rect x="146" y="290" width="8" height="70" fill="${shade(c.suit, -10)}"/>`;
    body += `<path d="M40 300 L95 285" stroke="${shade(c.suit, 25)}" stroke-width="10"/><path d="M260 300 L205 285" stroke="${shade(c.suit, 25)}" stroke-width="10"/>`;
  } else if (c.outfit === 'dress') {
    body += `<path d="M70 280 Q150 330 230 280 L240 360 L60 360 Z" fill="${skinD}" opacity="0.0"/>`;
    body = `<path d="M10 360 C20 300 80 275 112 270 Q150 300 188 270 C220 275 280 300 290 360 Z" fill="${c.suit}"/>` + `<path d="M112 270 Q150 300 188 270 L176 258 L124 258 Z" fill="${c.skin}"/>`;
  } else if (c.outfit === 'vest') {
    body = `<path d="M10 360 C20 290 70 262 150 258 C230 262 280 290 290 360 Z" fill="${c.shirt}"/>` +
      `<path d="M95 268 L135 360 L60 360 Z" fill="${c.suit}"/><path d="M205 268 L165 360 L240 360 Z" fill="${c.suit}"/>` +
      `<path d="M130 258 L150 280 L170 258" fill="none" stroke="#111" stroke-width="5"/>`;
  } else if (c.outfit === 'loud') {
    body += `<path d="M118 258 L150 300 L182 258 Z" fill="${c.shirt}"/>`;
    for (let i = 0; i < 9; i++) body += `<circle cx="${40 + i * 28}" cy="${310 + (i % 3) * 16}" r="7" fill="#f2d24a" opacity="0.8"/>`;
  }

  // Neck + head
  const head = `
    <path d="M128 205 L128 262 Q150 274 172 262 L172 205 Z" fill="${skinD}"/>
    <ellipse cx="88" cy="160" rx="11" ry="19" fill="${skinD}"/><ellipse cx="212" cy="160" rx="11" ry="19" fill="${skinD}"/>
    <path d="M150 74 C200 74 214 112 214 152 C214 205 186 238 150 238 C114 238 86 205 86 152 C86 112 100 74 150 74 Z" fill="url(#${id}skin)"/>
  `;

  // Face
  let face = `
    <path d="M114 134 Q127 126 140 133" stroke="${shade(c.skin, -60)}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M160 133 Q173 126 186 134" stroke="${shade(c.skin, -60)}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="127" cy="152" rx="10" ry="5.5" fill="#1a1210"/><ellipse cx="173" cy="152" rx="10" ry="5.5" fill="#1a1210"/>
    <circle cx="130" cy="150" r="2" fill="#fff" opacity="0.7"/><circle cx="176" cy="150" r="2" fill="#fff" opacity="0.7"/>
    <path d="M150 158 Q142 180 145 186 Q150 190 158 186" stroke="${skinD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  `;
  const lip = c.lips || shade(c.skin, -45);
  face += has('grin')
    ? `<path d="M128 198 Q150 222 172 198 Z" fill="#fff" stroke="${lip}" stroke-width="5" stroke-linejoin="round"/>`
    : `<path d="M132 202 Q150 196 168 202 Q150 214 132 202 Z" fill="${lip}"/>`;

  // Hair in front
  if (c.hair === 'bald') front += `<ellipse cx="132" cy="98" rx="26" ry="12" fill="#fff" opacity="0.12"/>`;
  if (c.hair === 'curls') {
    for (let i = 0; i < 9; i++) front += `<circle cx="${96 + i * 13.5}" cy="${88 + Math.abs(4 - i) * 5}" r="${18 + (i % 2) * 4}" fill="${shade(c.hairColor, (i % 3) * 9)}"/>`;
  }
  if (c.hair === 'pixie') front += `<path d="M84 150 C78 70 150 52 210 92 C200 102 175 96 150 112 C128 124 104 118 92 150 Z" fill="${c.hairColor}"/>`;
  if (c.hair === 'short') front += `<path d="M88 136 C88 80 212 80 212 136 C200 108 176 98 150 98 C124 98 100 108 88 136 Z" fill="${c.hairColor}"/>`;
  if (c.hair === 'horseshoe') front += `<path d="M86 150 C86 120 96 110 104 106 L104 160 Z" fill="${c.hairColor}"/><path d="M214 150 C214 120 204 110 196 106 L196 160 Z" fill="${c.hairColor}"/><ellipse cx="140" cy="96" rx="30" ry="12" fill="#fff" opacity="0.2"/>`;
  if (c.hair === 'slick') front += `<path d="M86 140 C80 70 220 64 214 140 C206 108 186 92 150 92 C120 92 96 104 86 140 Z" fill="${c.hairColor}"/><path d="M110 88 Q150 76 190 92" stroke="#fff" stroke-width="3" opacity="0.25" fill="none"/>`;
  if (c.hair === 'bob') front += `<path d="M84 150 C80 72 220 72 216 150 C200 112 170 104 140 108 C112 112 96 128 84 150 Z" fill="${c.hairColor}"/>`;
  if (c.hair === 'hightop') front += `<path d="M92 120 L96 30 L204 30 L208 120 C190 100 110 100 92 120 Z" fill="${c.hairColor}"/>`;
  if (c.hair === 'beanie') front += `<path d="M82 130 C80 50 220 50 218 130 Z" fill="${c.hairColor}"/><rect x="80" y="118" width="140" height="22" rx="8" fill="${shade(c.hairColor, -20)}"/>`;
  if (c.hair === 'cap') front += `<path d="M84 122 C84 64 216 64 216 122 Z" fill="${c.hairColor}"/><path d="M80 120 L220 120 L236 136 L72 136 Z" fill="#05070d"/><circle cx="150" cy="98" r="10" fill="#c79a45"/>`;

  // Extras
  if (has('shades')) front += `<path d="M102 142 L144 142 L140 162 Q122 170 106 160 Z" fill="#0a0a0a"/><path d="M156 142 L198 142 L194 160 Q178 170 160 162 Z" fill="#0a0a0a"/><path d="M144 146 L156 146" stroke="#999" stroke-width="3"/><path d="M110 148 L124 146" stroke="#fff" opacity="0.35" stroke-width="3"/>`;
  if (has('goatee')) front += `<path d="M138 214 Q150 240 162 214 Q150 222 138 214 Z" fill="#120c09"/><path d="M134 196 Q150 190 166 196" stroke="#120c09" stroke-width="4" fill="none"/>`;
  if (has('mustache')) front += `<path d="M126 196 Q150 182 174 196 Q160 194 150 198 Q140 194 126 196 Z" fill="${c.mustache}"/>`;
  if (has('hoops')) front += `<circle cx="86" cy="186" r="13" fill="none" stroke="#d4a840" stroke-width="4"/><circle cx="214" cy="186" r="13" fill="none" stroke="#d4a840" stroke-width="4"/>`;
  if (has('hoopL')) front += `<circle cx="86" cy="182" r="9" fill="none" stroke="#d8d8d8" stroke-width="3"/>`;
  if (has('studs')) front += `<circle cx="86" cy="176" r="4" fill="#e8e8e8"/><circle cx="214" cy="176" r="4" fill="#e8e8e8"/>`;
  if (has('hat')) front += `<ellipse cx="150" cy="96" rx="140" ry="26" fill="#f1ede4"/><path d="M94 96 C96 36 204 36 206 96 Z" fill="#f6f2ea"/><rect x="95" y="78" width="110" height="12" fill="#151515"/>`;
  if (has('bowtie')) front += `<path d="M150 262 L124 250 L124 276 Z M150 262 L176 250 L176 276 Z" fill="#111"/><circle cx="150" cy="262" r="6" fill="#111"/>`;
  if (has('sweat')) front += `<path d="M204 112 q6 12 0 16 q-6 -4 0 -16 Z" fill="#bfe6ff" opacity="0.85"/><path d="M98 120 q5 10 0 13 q-5 -3 0 -13 Z" fill="#bfe6ff" opacity="0.7"/>`;
  if (has('pearls')) for (let i = 0; i < 11; i++) front += `<circle cx="${112 + i * 7.6}" cy="${268 + Math.sin((i / 10) * Math.PI) * 20}" r="5" fill="#f4efe6" stroke="#bbb" stroke-width="1"/>`;
  if (has('chain')) front += `<path d="M112 262 Q150 320 188 262" stroke="#e0b53a" stroke-width="7" fill="none" stroke-dasharray="6 3"/>`;
  if (has('foreheadShades')) front += `<path d="M100 118 L146 118 L142 134 L104 134 Z M154 118 L200 118 L196 134 L158 134 Z" fill="#1a1a1a"/><path d="M146 122 L154 122" stroke="#999" stroke-width="3"/>`;
  if (has('badge')) front += `<path d="M206 300 l10 -6 l10 6 l-2 14 l-8 6 l-8 -6 Z" fill="#d4a840" stroke="#7a5a12" stroke-width="2"/>`;
  if (has('ring')) front += `<circle cx="240" cy="340" r="9" fill="#d4a840"/>`;

  return `<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="${id}bg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/></radialGradient>
      <radialGradient id="${id}skin" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="${skinL}"/><stop offset="0.7" stop-color="${c.skin}"/><stop offset="1" stop-color="${skinD}"/></radialGradient>
      <linearGradient id="${id}rim" x1="0" x2="1"><stop offset="0.75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#e2561d" stop-opacity="0.35"/></linearGradient>
    </defs>
    <rect width="300" height="360" fill="url(#${id}bg)"/>
    ${back}${body}${head}${face}${front}
    <rect width="300" height="360" fill="url(#${id}rim)"/>
  </svg>`;
}
