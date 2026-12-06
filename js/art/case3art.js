// @ts-check
// Chapter 3 art drawn in SVG (1600x900): Ricky's matchbook, the Club Mirage ledger, Wayman's note and bus ticket,
// and the cutscene panels for the border crossing and the rooftop run.
import { VB } from './kit.js';
import { art } from './sprites.js';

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

/** San Ysidro at dusk: three lanes of brake lights and the booths. */
export function borderArt() {
  const cars = [];
  for (let lane = 0; lane < 3; lane++) {
    for (let k = 0; k < 7; k++) {
      const y = 860 - k * 70 - lane * 6;
      const s = 1 - k * 0.11;
      const x = 800 + (lane - 1) * 330 * s;
      cars.push(`<g transform="translate(${x} ${y}) scale(${s})">
        <rect x="-110" y="-60" width="220" height="70" rx="16" fill="#111"/>
        <rect x="-80" y="-100" width="160" height="50" rx="14" fill="#161616"/>
        <rect x="-100" y="-40" width="40" height="16" rx="5" fill="#ff2a1a"/><rect x="60" y="-40" width="40" height="16" rx="5" fill="#ff2a1a"/>
        <ellipse cx="-80" cy="-32" rx="60" ry="22" fill="#ff2a1a" opacity="0.18"/><ellipse cx="80" cy="-32" rx="60" ry="22" fill="#ff2a1a" opacity="0.18"/>
      </g>`);
    }
  }
  return `<svg ${VB}>
    <defs><linearGradient id="bdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1030"/><stop offset="0.5" stop-color="#6a2a4a"/><stop offset="0.75" stop-color="#d0643a"/><stop offset="1" stop-color="#2a1a20"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#bdSky)"/>
    <path d="M0 470 L200 440 L360 460 L560 420 L760 450 L980 410 L1200 445 L1400 425 L1600 450 V560 H0 Z" fill="#2a1520" opacity="0.9"/>
    <rect x="200" y="300" width="1200" height="60" fill="#1a1a22"/>
    <text x="800" y="344" text-anchor="middle" ${DISPLAY} font-size="40" letter-spacing="14" fill="#f2d79a">MEXICO · SAN YSIDRO</text>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${260 + i * 200}" y="360" width="22" height="140" fill="#1a1a22"/><rect x="${230 + i * 200}" y="420" width="80" height="80" fill="#22222c"/><rect x="${245 + i * 200}" y="435" width="50" height="25" fill="#f2d79a" opacity="0.7"/>`).join('')}
    <rect x="0" y="500" width="1600" height="400" fill="#141016"/>
    ${cars.reverse().join('')}
    <rect width="1600" height="900" fill="#ff6a3a" opacity="0.06"/>
  </svg>`;
}

/** Rooftops of Avenida Revolución at night: Angela and Shame running, Wayman's car below with its horn stuck. */
export function rooftopArt() {
  const a = art('angela');
  const her = a && a.walk && a.walk[2] ? `<image href="${a.walk[2].src}" x="760" y="330" width="${330 * a.walk[2].w / a.walk[2].h}" height="330" preserveAspectRatio="xMidYMax meet" style="filter:brightness(0.55) saturate(0.8)"/>` : '';
  const s = art('shame');
  const him = s && s.walk && s.walk[3] ? `<image href="${s.walk[3].src}" x="560" y="300" width="${360 * s.walk[3].w / s.walk[3].h}" height="360" preserveAspectRatio="xMidYMax meet" style="filter:brightness(0.5) saturate(0.8)"/>` : '';
  return `<svg ${VB}>
    <defs><linearGradient id="rfSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05040c"/><stop offset="1" stop-color="#2a1030"/></linearGradient>
      <radialGradient id="rfNeon" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff4a9a" stop-opacity="0.5"/><stop offset="1" stop-color="#ff4a9a" stop-opacity="0"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#rfSky)"/>
    ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 263) % 1600}" cy="${(i * 97) % 300}" r="${i % 3 ? 1.2 : 2}" fill="#fff" opacity="0.5"/>`).join('')}
    <path d="M0 520 H180 V470 H420 V540 H700 V500 H1000 V560 H1240 V480 H1600 V900 H0 Z" fill="#0b0810"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${40 + i * 112}" y="${600 + (i % 3) * 40}" width="34" height="46" fill="#f2b04a" opacity="${0.25 + (i % 4) * 0.12}"/>`).join('')}
    <ellipse cx="1250" cy="420" rx="300" ry="160" fill="url(#rfNeon)"/>
    <text x="1250" y="440" text-anchor="middle" ${DISPLAY} font-size="80" letter-spacing="10" fill="#ff7ab8">EL FARO</text>
    <path d="M1440 470 l25 -110 l25 110 Z" fill="none" stroke="#6aff9a" stroke-width="6"/>
    <path d="M0 660 H1600" stroke="#1a1420" stroke-width="10"/>
    ${him}${her}
    <g transform="translate(330 820)">
      <rect x="-150" y="-70" width="300" height="80" rx="20" fill="#3a2a1a"/>
      <rect x="-100" y="-120" width="190" height="60" rx="18" fill="#2a1e14"/>
      <ellipse cx="160" cy="-30" rx="140" ry="40" fill="#fff2a8" opacity="0.25"/>
      <circle cx="140" cy="-30" r="14" fill="#fff2a8"/>
      <text x="-40" y="-150" ${HAND} font-size="40" fill="#f2d79a" transform="rotate(-8 -40 -150)">BEEP BEEP BEEEEP</text>
    </g>
  </svg>`;
}
