// @ts-check
// Chapter 2 close-up art drawn in SVG (1600x900): Miller's case file, the Tijuana photo,
// Wayman's bar napkin and the key from machine number three.
import { VB } from './kit.js';
import { art } from './sprites.js';

const TYPE = 'font-family="Courier New, Courier, monospace"';
const HAND = 'font-family="Segoe Print, Bradley Hand, Comic Sans MS, cursive"';

/** A formica tabletop to lay things on. */
function table(id) {
  return `<defs>
    <radialGradient id="${id}Tbl" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#c9c1ad"/><stop offset="1" stop-color="#6f675a"/></radialGradient>
    <filter id="${id}Sh" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="10" dy="16" stdDeviation="14" flood-opacity="0.55"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#${id}Tbl)"/>`;
}

/** Miller's case file on the beach house: a typed forensics sheet on a manila folder. */
export function fileArt() {
  const lines = [
    'BEACH HOUSE · 2214 PELICAN WAY · MALIBU',
    'REPORTED AS: BURGLARY',
    '',
    'POINT OF ENTRY ........ NONE FOUND',
    'LOCKS ................. INTACT, NOT PICKED',
    'INTERIOR .............. TOSSED. ALL ROOMS.',
    '  - drawers pulled, mattresses cut open',
    '  - floor vent covers removed',
    '  - wall safe open, EMPTY (opened by combination)',
    'LEFT BEHIND ........... cash $1,100 (kitchen drawer)',
    '                        silverware, TV, stereo',
    'PRINTS ................ wiped. Gloves.',
    '',
    'NOTES: professional. Looking for something specific.',
  ];
  const text = lines.map((l, i) => `<text x="470" y="${232 + i * 40}" ${TYPE} font-size="25" fill="#1d1a16">${l.replace(/&/g, '&amp;')}</text>`).join('');
  return `<svg ${VB}>${table('fl')}
    <g transform="rotate(-3 800 450)" filter="url(#flSh)">
      <path d="M330 120 L700 120 L730 150 L1290 150 L1290 840 L330 840 Z" fill="#c9a55e"/>
      <rect x="420" y="140" width="800" height="680" fill="#efe9da"/>
      <rect x="420" y="140" width="800" height="680" fill="none" stroke="#cfc6b0" stroke-width="2"/>
      <text x="470" y="196" ${TYPE} font-size="30" font-weight="bold" fill="#1d1a16">L.A.P.D. · FORENSICS SUMMARY</text>
      ${text}
      <text x="980" y="790" ${HAND} font-size="30" fill="#233a8a" transform="rotate(-6 980 790)">- Miller</text>
      <rect x="860" y="700" width="330" height="70" fill="none" stroke="#a3221d" stroke-width="5" transform="rotate(-8 1025 735)"/>
      <text x="1025" y="748" ${TYPE} font-size="34" font-weight="bold" fill="#a3221d" text-anchor="middle" transform="rotate(-8 1025 735)">NOT A ROBBERY?</text>
    </g>
  </svg>`;
}

/** The long-lens photo from Tijuana: grainy, black and white, Angela stepping out of a cantina. */
export function tijuanaArt() {
  const a = art('angela');
  const src = a && (a.stand && a.stand.src || a.stand);
  const her = src
    ? `<image href="${src}" x="930" y="250" width="250" height="520" preserveAspectRatio="xMidYMax meet"/>`
    : `<rect x="1010" y="300" width="90" height="460" rx="40" fill="#222"/>`;
  return `<svg ${VB}>${table('tj')}
    <defs>
      <filter id="tjGrain"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="table" tableValues="0 0.18"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/></filter>
      <filter id="tjMono"><feColorMatrix type="saturate" values="0"/><feGaussianBlur stdDeviation="1.6"/>
        <feComponentTransfer><feFuncR type="linear" slope="1.25" intercept="-0.08"/><feFuncG type="linear" slope="1.25" intercept="-0.08"/><feFuncB type="linear" slope="1.25" intercept="-0.08"/></feComponentTransfer></filter>
      <clipPath id="tjClip"><rect x="380" y="150" width="840" height="600"/></clipPath>
    </defs>
    <g transform="rotate(2.5 800 450)" filter="url(#tjSh)">
      <rect x="350" y="120" width="900" height="700" fill="#f1ede2"/>
      <g clip-path="url(#tjClip)">
        <g filter="url(#tjMono)">
          <rect x="380" y="150" width="840" height="600" fill="#9a9a9a"/>
          <rect x="380" y="150" width="840" height="140" fill="#c4c4c4"/>
          <rect x="380" y="640" width="840" height="110" fill="#707070"/>
          <rect x="500" y="300" width="700" height="345" fill="#7c7c7c"/>
          <rect x="560" y="360" width="190" height="285" fill="#303030"/>
          <rect x="930" y="330" width="250" height="315" fill="#e2e2e2"/>
          <rect x="530" y="250" width="460" height="70" fill="#2a2a2a"/>
          <text x="760" y="300" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="46" letter-spacing="6" fill="#f0f0f0">CANTINA EL FARO</text>
          <rect x="790" y="390" width="110" height="100" fill="#585858"/>
          ${her}
        </g>
        <rect x="380" y="150" width="840" height="600" fill="#888" filter="url(#tjGrain)"/>
      </g>
      <text x="400" y="795" ${HAND} font-size="28" fill="#333">TJ · Av. Revolución · 3 days ago</text>
    </g>
  </svg>`;
}

/** A Peaches bar napkin from Wayman's back room, with a meeting written on it. */
export function napkinArt() {
  return `<svg ${VB}>
    <defs><radialGradient id="nkBg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#3a3f3a"/><stop offset="1" stop-color="#0d0f0d"/></radialGradient>
      <filter id="nkSh"><feDropShadow dx="8" dy="14" stdDeviation="12" flood-opacity="0.6"/></filter></defs>
    <rect width="1600" height="900" fill="url(#nkBg)"/>
    <g transform="rotate(-6 800 450)" filter="url(#nkSh)">
      <rect x="480" y="160" width="640" height="600" fill="#f3efe6"/>
      <rect x="510" y="190" width="580" height="540" fill="none" stroke="#e3d9c6" stroke-width="3" stroke-dasharray="6 8"/>
      <circle cx="800" cy="300" r="62" fill="none" stroke="#e0743c" stroke-width="7"/>
      <path d="M800 238 q22 -40 50 -30" fill="none" stroke="#3fa34d" stroke-width="7"/>
      <text x="800" y="420" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="64" fill="#e0743c">Peaches</text>
      <text x="800" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="6" fill="#9a8a70">ON THE WATERFRONT</text>
      <text x="610" y="580" ${HAND} font-size="54" fill="#1d2a6a" transform="rotate(-4 610 580)">R.</text>
      <text x="700" y="590" ${HAND} font-size="46" fill="#1d2a6a" transform="rotate(-4 700 590)">Thurs - 10pm</text>
      <text x="640" y="670" ${HAND} font-size="34" fill="#1d2a6a" transform="rotate(-3 640 670)">bring the money first</text>
      <circle cx="960" cy="640" r="44" fill="#6b4a2a" opacity="0.18"/>
    </g>
  </svg>`;
}

/** The key Wayman taped inside washing machine number three. */
export function keyArt() {
  return `<svg ${VB}>
    <defs><radialGradient id="kyBg" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#9aa0a3"/><stop offset="0.7" stop-color="#55595b"/><stop offset="1" stop-color="#1b1d1e"/></radialGradient>
      <linearGradient id="kyBrass" x1="0" x2="1"><stop offset="0" stop-color="#8a6420"/><stop offset="0.5" stop-color="#e2c070"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
      <filter id="kySh"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-opacity="0.6"/></filter></defs>
    <rect width="1600" height="900" fill="url(#kyBg)"/>
    <circle cx="800" cy="450" r="420" fill="none" stroke="#2a2c2d" stroke-width="40" opacity="0.5"/>
    <rect x="560" y="330" width="220" height="60" fill="#c8c2a8" opacity="0.85" transform="rotate(-12 670 360)"/>
    <g filter="url(#kySh)" transform="rotate(-12 800 450)">
      <circle cx="600" cy="450" r="70" fill="url(#kyBrass)"/><circle cx="600" cy="450" r="24" fill="#55595b"/>
      <rect x="660" y="430" width="380" height="40" fill="url(#kyBrass)"/>
      <path d="M940 470 l0 40 l25 0 l0 -20 l25 0 l0 25 l25 0 l0 -45 Z" fill="url(#kyBrass)"/>
      <path d="M530 450 q-60 -10 -90 40" fill="none" stroke="#7a6a50" stroke-width="5"/>
      <rect x="300" y="470" width="200" height="110" rx="10" fill="#f1e9d0" transform="rotate(14 400 525)"/>
      <circle cx="330" cy="490" r="9" fill="#55595b" transform="rotate(14 400 525)"/>
      <text x="410" y="530" text-anchor="middle" ${HAND} font-size="32" fill="#1d2a6a" transform="rotate(14 400 525)">Malibu</text>
      <text x="410" y="566" text-anchor="middle" ${HAND} font-size="22" fill="#1d2a6a" transform="rotate(14 400 525)">2214 Pelican</text>
    </g>
  </svg>`;
}
