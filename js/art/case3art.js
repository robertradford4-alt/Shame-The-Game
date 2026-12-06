// @ts-check
// Chapter 3 art drawn in SVG (1600x900): Ricky's matchbook, the Club Mirage ledger, Wayman's note and bus ticket,
// and the cutscene panels for the border crossing and the rooftop run.
import { VB } from './kit.js';

const HAND = 'font-family="Segoe Print, Bradley Hand, Comic Sans MS, cursive"';
const TYPE = 'font-family="Courier New, Courier, monospace"';
const DISPLAY = 'font-family="Oswald, Impact, sans-serif"';

const shadow = (id) => `<filter id="${id}" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="8" dy="14" stdDeviation="12" flood-opacity="0.6"/></filter>`;

/** Wet asphalt with a puddle reflecting a streetlight. */
function asphalt(id) {
  return `<defs>
    <radialGradient id="${id}Bg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#2a2c30"/><stop offset="1" stop-color="#08090a"/></radialGradient>
    <radialGradient id="${id}Pud" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#3b4a66"/><stop offset="0.6" stop-color="#121822"/><stop offset="1" stop-color="#0b0d10" stop-opacity="0"/></radialGradient>
    <filter id="${id}Grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0.25"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/></filter>
    ${shadow(id + 'Sh')}
  </defs>
  <rect width="1600" height="900" fill="url(#${id}Bg)"/>
  <rect width="1600" height="900" fill="#666" filter="url(#${id}Grain)"/>
  <ellipse cx="760" cy="470" rx="620" ry="300" fill="url(#${id}Pud)"/>
  <ellipse cx="560" cy="330" rx="90" ry="26" fill="#f2d79a" opacity="0.18"/>`;
}

/** Ricky's Club Mirage matchbook, open in a puddle, "Bay 9" in pencil inside. */
export function matchbookArt() {
  return `<svg ${VB}>${asphalt('mb')}
    <g transform="rotate(-10 800 470)" filter="url(#mbSh)">
      <rect x="420" y="300" width="380" height="320" rx="10" fill="#8a1456"/>
      <rect x="420" y="300" width="380" height="320" rx="10" fill="none" stroke="#c9a24a" stroke-width="6"/>
      <text x="610" y="420" text-anchor="middle" ${DISPLAY} font-size="64" letter-spacing="6" fill="#f3c6e0">MIRAGE</text>
      <text x="610" y="470" text-anchor="middle" ${DISPLAY} font-size="22" letter-spacing="10" fill="#c9a24a">CLUB · SUNSET STRIP</text>
      <path d="M610 520 l18 30 h-36 Z" fill="#c9a24a"/>
      <rect x="800" y="300" width="400" height="320" rx="6" fill="#efe6d4"/>
      <rect x="800" y="300" width="400" height="34" fill="#5e1040"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect x="${830 + i * 34}" y="560" width="18" height="70" rx="4" fill="#d8c9a8"/><circle cx="${839 + i * 34}" cy="560" r="10" fill="#7a1a1a"/>`).join('')}
      <text x="1000" y="470" text-anchor="middle" ${HAND} font-size="92" fill="#3a3a3a" transform="rotate(-5 1000 470)">Bay 9</text>
      <path d="M880 500 q120 22 240 -4" stroke="#3a3a3a" stroke-width="4" fill="none"/>
    </g>
    <rect width="1600" height="900" fill="#1b2a44" opacity="0.12"/>
  </svg>`;
}

/** The clipboard on the crates behind Club Mirage. */
export function ledgerArt() {
  const rows = [
    ['WED', 'Linens, 40 cs. Bar napkins, 12 cs.', 'D.'],
    ['THU', 'Ice. Limes. "Package" for upstairs.', 'D.'],
    ['FRI', 'BOAT PICKUP, PIER 9, SLIP 9, MIDNIGHT', 'S.'],
    ['SAT', 'Linens, 40 cs.', 'D.'],
    ['SUN', '', ''],
  ];
  const lines = rows.map(([d, t, s], i) => {
    const y = 330 + i * 78;
    const hot = d === 'FRI';
    return `<text x="520" y="${y}" ${TYPE} font-size="28" font-weight="bold" fill="#1d1a16">${d}</text>
      <text x="610" y="${y}" ${HAND} font-size="${hot ? 32 : 28}" fill="${hot ? '#7a1220' : '#233a8a'}">${t.replace(/&/g, '&amp;')}</text>
      <text x="1110" y="${y}" ${HAND} font-size="30" fill="#233a8a">${s}</text>
      <line x1="500" y1="${y + 22}" x2="1150" y2="${y + 22}" stroke="#b9c7d6" stroke-width="2"/>`;
  }).join('');
  return `<svg ${VB}>
    <defs><radialGradient id="ldBg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#5a3a26"/><stop offset="1" stop-color="#1a0f08"/></radialGradient>${shadow('ldSh')}</defs>
    <rect width="1600" height="900" fill="url(#ldBg)"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="0" y="${i * 100}" width="1600" height="6" fill="#2a1a10" opacity="0.6"/>`).join('')}
    <g transform="rotate(4 800 450)" filter="url(#ldSh)">
      <rect x="460" y="130" width="720" height="700" rx="18" fill="#6b4220"/>
      <rect x="490" y="200" width="660" height="600" fill="#f1ede2"/>
      <rect x="720" y="110" width="200" height="70" rx="12" fill="#b8b8b8"/><rect x="745" y="135" width="150" height="20" rx="8" fill="#7a7a7a"/>
      <text x="820" y="260" text-anchor="middle" ${TYPE} font-size="30" font-weight="bold" fill="#1d1a16">MIRAGE · DELIVERIES</text>
      ${lines}
      <ellipse cx="830" cy="487" rx="330" ry="38" fill="none" stroke="#c42a2a" stroke-width="4" opacity="0.7"/>
    </g>
  </svg>`;
}

/** Wayman's note, stuck in the porthole of the Lucky Static. */
export function noteArt() {
  return `<svg ${VB}>
    <defs><radialGradient id="ntBg" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#d9d5ca"/><stop offset="1" stop-color="#77746c"/></radialGradient>
      <radialGradient id="ntGlass" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#28344a"/><stop offset="1" stop-color="#05070c"/></radialGradient>${shadow('ntSh')}</defs>
    <rect width="1600" height="900" fill="url(#ntBg)"/>
    <circle cx="800" cy="450" r="380" fill="#c8c8c8" stroke="#8a8a8a" stroke-width="24"/>
    <circle cx="800" cy="450" r="330" fill="url(#ntGlass)"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<circle cx="${800 + 355 * Math.cos(a)}" cy="${450 + 355 * Math.sin(a)}" r="12" fill="#6a6a6a"/>`; }).join('')}
    <g transform="rotate(-7 800 450)" filter="url(#ntSh)">
      <rect x="560" y="270" width="480" height="360" fill="#f6f1e2"/>
      ${Array.from({ length: 7 }, (_, i) => `<line x1="575" y1="${330 + i * 44}" x2="1025" y2="${330 + i * 44}" stroke="#bccde0" stroke-width="2"/>`).join('')}
      <text x="600" y="345" ${HAND} font-size="40" fill="#1d2a6a">Fleur -</text>
      <text x="600" y="410" ${HAND} font-size="34" fill="#1d2a6a">I'm sorry.</text>
      <text x="600" y="470" ${HAND} font-size="34" fill="#1d2a6a">I'll bring them to you.</text>
      <text x="600" y="540" ${HAND} font-size="44" fill="#1d2a6a">Faro, Saturday.</text>
      <text x="930" y="605" ${HAND} font-size="36" fill="#1d2a6a">- W</text>
      <circle cx="640" cy="290" r="10" fill="#c9b27a"/>
    </g>
    <path d="M520 190 q200 -60 380 -30" stroke="#fff" stroke-width="18" opacity="0.08" fill="none"/>
  </svg>`;
}

/** The bus ticket stub on the cockpit bench. */
export function ticketArt() {
  return `<svg ${VB}>
    <defs><pattern id="tkCush" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#1d3247"/><path d="M0 30 h60 M30 0 v60" stroke="#162638" stroke-width="4"/></pattern>${shadow('tkSh')}</defs>
    <rect width="1600" height="900" fill="url(#tkCush)"/>
    <rect width="1600" height="900" fill="#000" opacity="0.25"/>
    <g transform="rotate(12 800 450)" filter="url(#tkSh)">
      <path d="M440 310 H1160 V590 H440 Z" fill="#f2ead2"/>
      <path d="M1000 310 V590" stroke="#a89a78" stroke-width="4" stroke-dasharray="10 10"/>
      <rect x="440" y="310" width="720" height="60" fill="#1f5a8a"/>
      <text x="470" y="352" ${DISPLAY} font-size="34" letter-spacing="6" fill="#f2ead2">COAST LINES</text>
      <text x="1140" y="352" text-anchor="end" ${TYPE} font-size="24" fill="#f2ead2">No. 044917</text>
      <text x="470" y="420" ${TYPE} font-size="26" fill="#1d1a16">FROM  SAN DIEGO, CA</text>
      <text x="470" y="462" ${TYPE} font-size="26" fill="#1d1a16">TO    SAN YSIDRO (BORDER)</text>
      <text x="470" y="520" ${TYPE} font-size="34" font-weight="bold" fill="#7a1220">ONE WAY</text>
      <text x="470" y="566" ${TYPE} font-size="24" fill="#1d1a16">THU · 6:15 PM · SEAT 22</text>
      <text x="1080" y="470" text-anchor="middle" ${TYPE} font-size="26" fill="#1d1a16" transform="rotate(-90 1080 470)">ADULT · $4.10</text>
      <circle cx="760" cy="520" r="40" fill="none" stroke="#7a1220" stroke-width="4" opacity="0.6"/>
      <text x="760" y="528" text-anchor="middle" ${TYPE} font-size="18" fill="#7a1220" opacity="0.7">USED</text>
    </g>
  </svg>`;
}

/** San Ysidro at dusk: the painted border crossing. */
export function borderArt() {
  return '<img src="assets/scenes/case3/border.webp" alt="" draggable="false">';
}

/** Shame and Angela running across the roof under the El Faro sign (painted). */
export function rooftopArt() {
  return '<img src="assets/scenes/case3/rooftop.webp" alt="" draggable="false">';
}
