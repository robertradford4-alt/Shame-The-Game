// @ts-check
// Close-up art (1600x900). Hotspot rectangles in js/case1/closeups.js match these coordinates.
import { VB, lin, rad, note } from './kit.js';
import { closeupArt } from './rendered.js';

const wrap = (inner, defs = '') => `<svg ${VB}><defs>${defs}</defs>${inner}</svg>`;

export function scuffsArt(found) {
  return wrap(`
    <rect width="1600" height="900" fill="#6f6c64"/>
    ${Array.from({ length: 5 }, (_, i) => `<rect x="0" y="${i * 190}" width="1600" height="150" fill="${i % 2 ? '#8b877e' : '#7d7a72'}"/><rect x="0" y="${i * 190 + 150}" width="1600" height="40" fill="#4d4a44"/>`).join('')}
    <g opacity="0.85" stroke="#151515" stroke-linecap="round" fill="none">
      <path d="M620 880 Q660 700 700 520 Q730 380 760 220 Q780 120 800 20" stroke-width="16" stroke-dasharray="70 30"/>
      <path d="M760 880 Q800 700 840 520 Q870 380 900 220 Q920 120 940 20" stroke-width="16" stroke-dasharray="70 30"/>
    </g>
    ${found ? `<path d="M1100 700 L1100 200" stroke="#e2561d" stroke-width="10"/><path d="M1060 250 L1100 190 L1140 250" fill="none" stroke="#e2561d" stroke-width="10"/><text x="1150" y="460" font-family="Oswald, Impact, sans-serif" font-size="40" fill="#e2561d">UP</text>` : ''}
    <rect width="1600" height="900" fill="url(#cuV)"/>
  `, rad('cuV', [[0.5, '#000', 0], [1, '#000', 0.55]]));
}

export function bagArt({ watch, card }) {
  return wrap(`
    <rect width="1600" height="900" fill="#2a2520"/>
    <path d="M200 100 L1400 100 L1460 820 L140 820 Z" fill="#e9e5d6" opacity="0.92"/>
    <rect x="220" y="120" width="300" height="60" fill="#a3221d"/><text x="370" y="162" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="34" fill="#fff">EVIDENCE</text>
    <text x="1360" y="160" text-anchor="end" font-family="Courier New" font-size="26" fill="#333">BHPD #94-1187 · BELL, M.</text>
    <!-- wallet -->
    <rect x="300" y="300" width="260" height="180" rx="14" fill="#4a2f1c"/><rect x="320" y="320" width="220" height="40" fill="#5c3a22"/>
    <!-- watch -->
    <g transform="translate(820 380)">
      <rect x="-40" y="-190" width="80" height="380" rx="20" fill="#2c2c2c"/>
      <circle r="110" fill="#c9c1ad"/><circle r="94" fill="#f2efe6"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="-3" y="-90" width="6" height="16" fill="#333" transform="rotate(${i * 30})"/>`).join('')}
      <path d="M0 0 L0 -70" stroke="#111" stroke-width="8" transform="rotate(${9 * 30 + 6})"/>
      <path d="M0 0 L0 -84" stroke="#111" stroke-width="5" transform="rotate(${12 * 6})"/>
      <path d="M-70 -50 L20 30 L-10 80 M20 30 L80 -10" stroke="#fff" stroke-width="3" opacity="0.9"/>
      ${watch ? `<text x="0" y="160" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="34" fill="#a3221d">9:12</text>` : ''}
    </g>
    <!-- sock with card -->
    <g transform="translate(1160 560) rotate(-12)">
      <path d="M-120 -160 L40 -160 L40 60 Q40 140 -40 140 L-160 140 Q-200 140 -200 100 Q-200 60 -160 60 L-120 60 Z" fill="#1d1d24"/>
      <rect x="-90" y="-200" width="120" height="76" rx="6" fill="${card ? '#c79a45' : '#b38b3f'}"/>
      <text x="-30" y="-152" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="22" fill="#2a1d10">BELCOURT</text>
    </g>
    <!-- pen + receipt -->
    <rect x="320" y="560" width="200" height="16" rx="8" fill="#1f3a6b"/>
    ${note(300, 620, 220, 120, ['VALENTIN & CO.', 'DELIVERY 9:00 PM', 'SIGN ON RECEIPT'], { size: 15, rot: 4 })}
  `);
}

export function logArt() {
  return wrap(`
    <rect width="1600" height="900" fill="#2c3036"/>
    <rect x="260" y="70" width="1080" height="780" fill="#1f3a6b"/>
    <rect x="290" y="100" width="1020" height="720" fill="#ece7d8"/>
    ${Array.from({ length: 16 }, (_, i) => `<path d="M290 ${170 + i * 40} L1310 ${170 + i * 40}" stroke="#9bb4d6" stroke-width="2"/>`).join('')}
    <path d="M440 100 L440 820" stroke="#d98b8b" stroke-width="3"/>
    <text x="320" y="150" font-family="Courier New" font-size="30" font-weight="bold" fill="#1b2a44">BELCOURT SECURITY — DAILY LOG</text>
    ${[
      ['18:00', 'Shift start. All cameras OK.  — G.P.'],
      ['19:30', 'Floor 4 noise complaint. Resolved.'],
      ['20:50', 'Rm 1114 guest departed (valet).'],
      ['21:05', 'CAMERAS OFFLINE — scheduled maint.'],
      ['21:35', 'Cameras restored.  — G. Pruitt'],
      ['21:40', 'Porter reports body, service stairs.'],
      ['21:44', 'BHPD notified. Scene secured — G.P.'],
    ].map(([t, txt], i) => `<text x="320" y="${206 + i * 80}" font-family="Courier New" font-size="26" fill="#2a2a2a">${t}</text><text x="460" y="${206 + i * 80}" font-family="Brush Script MT, Segoe Script, cursive" font-size="34" fill="${i === 3 || i === 4 ? '#7a1a15' : '#1b2a44'}">${txt}</text>`).join('')}
    <ellipse cx="1150" cy="640" rx="110" ry="60" fill="#6b4a2b" opacity="0.25"/>
  `);
}

export function glassArt() {
  return wrap(`
    <rect width="1600" height="900" fill="url(#glBg)"/>
    <rect x="0" y="640" width="1600" height="260" fill="#2c1f14"/>
    <g transform="translate(800 0)">
      <path d="M-170 140 L170 140 L120 520 Q0 580 -120 520 Z" fill="#e8f1f5" opacity="0.35" stroke="#fff" stroke-width="4"/>
      <path d="M-140 300 L140 300 L118 470 Q0 520 -118 470 Z" fill="#f2d98a" opacity="0.5"/>
      <rect x="-12" y="540" width="24" height="110" fill="#e8f1f5" opacity="0.6"/><ellipse cx="0" cy="655" rx="110" ry="18" fill="#e8f1f5" opacity="0.5"/>
      <path d="M-120 150 Q-80 132 -40 150 Q-80 168 -120 150 Z" fill="#6a1830"/>
      <path d="M-116 158 Q-80 178 -44 158" stroke="#4a0f20" stroke-width="3" fill="none"/>
    </g>
  `, rad('glBg', [[0, '#6b4d4f'], [1, '#1d1314']], '50%', '30%', '80%'));
}

export function envelopeArt() {
  return wrap(`
    <rect width="1600" height="900" fill="#3e2a18"/>
    <rect x="120" y="120" width="1360" height="660" fill="#2c1d10" stroke="#c79a45" stroke-width="6"/>
    <g transform="rotate(-6 720 450)">
      <rect x="420" y="260" width="620" height="360" fill="#e9dcc0"/>
      <path d="M420 260 L730 460 L1040 260" fill="none" stroke="#bda57a" stroke-width="6"/>
      ${[0, 1, 2].map((i) => `<rect x="${480 + i * 14}" y="${200 - i * 8}" width="360" height="150" fill="#8fae86" stroke="#4f6b48" stroke-width="3"/>`).join('')}
      <text x="680" y="290" font-family="Oswald, Impact, sans-serif" font-size="44" fill="#2f4a2a">100</text>
    </g>
    <g transform="translate(1120 560) rotate(10)">
      <rect x="-90" y="-130" width="180" height="260" rx="10" fill="#111"/>
      <text x="0" y="-40" text-anchor="middle" font-family="Brush Script MT, cursive" font-size="54" fill="#e2561d">Club</text>
      <text x="0" y="20" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="38" letter-spacing="4" fill="#e7c6ff">MIRAGE</text>
      <path d="M-60 60 L60 60" stroke="#e2561d" stroke-width="3"/>
    </g>
  `);
}

export function rentArt() {
  return wrap(`
    <rect width="1600" height="900" fill="#3b2516"/>
    ${note(470, 90, 660, 720, ['', '   FINAL NOTICE', '', 'To: Shame Investigations', 'Suite 4, 8812 Wilshire Blvd', '', 'RENT OWED:     $600.00', 'DUE:           DAY 7', '', 'Pay or the locks change.', 'No excuses. No "cases".', 'No sweet talk this time.', '', '       — Mgmt.'], { size: 30, color: '#2a1d10', rot: -2 })}
    <path d="M520 220 L1080 220" stroke="#a3221d" stroke-width="6"/>
  `);
}

export function photoCloseArt() {
  return wrap(`
    <rect width="1600" height="900" fill="#2a1a12"/>
    <g transform="rotate(3 800 450)">
      <rect x="440" y="100" width="720" height="640" fill="#f3ecdc"/>
      <rect x="480" y="140" width="640" height="480" fill="#3a3a44"/>
      <rect x="480" y="440" width="640" height="180" fill="#5a5a5a"/>
      <g transform="translate(800 600) scale(0.8)">
        <ellipse cx="0" cy="-468" rx="78" ry="12" fill="#f6f2ea"/><path d="M-36 -468 C-34 -508 34 -508 36 -468 Z" fill="#f6f2ea"/>
        <ellipse cx="0" cy="-440" rx="40" ry="50" fill="#6e4528"/>
        <path d="M-80 -370 Q0 -395 80 -370 L66 -190 L-66 -190 Z" fill="#f2eee6"/>
        <rect x="-52" y="-210" width="46" height="210" rx="10" fill="#e9e4da"/><rect x="6" y="-210" width="46" height="210" rx="10" fill="#e9e4da"/>
      </g>
      <text x="800" y="700" text-anchor="middle" font-family="Brush Script MT, cursive" font-size="40" fill="#3a2a1c">Rodeo Dr. · 2 days ago</text>
    </g>
  `);
}

/**
 * The bathroom mirror in 1114: the Blender render with the lipstick message written over it,
 * so the name in the note follows CONFIG if Shame is renamed.
 */
export function mirrorArt(firstName = 'Andre') {
  const lip = '#c42a4a';   // bright enough to read against the dark reflection
  const text = (y, size, body) => `<text x="800" y="${y}" text-anchor="middle" font-family="Brush Script MT, Segoe Script, cursive" font-size="${size}" fill="${lip}" filter="url(#lipstick)">${body}</text>`;
  return closeupArt('mirror', [], `<svg ${VB}><defs>
      <filter id="lipstick" x="-10%" y="-30%" width="120%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" result="d"/>
        <feComponentTransfer in="n" result="grain"><feFuncA type="linear" slope="1.4" intercept="-0.35"/></feComponentTransfer>
        <feComposite in="d" in2="grain" operator="out" result="waxy"/>
        <feGaussianBlur in="waxy" stdDeviation="0.4"/>
      </filter></defs>
    <g opacity="0.95" transform="rotate(-3 800 480)">
      ${text(400, 78, '555-0142')}
      ${text(500, 46, "Still can't stay out")}
      ${text(560, 46, `of trouble, ${firstName}.`)}
      <path d="M650 610 Q800 650 950 606" stroke="${lip}" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#lipstick)"/>
    </g></svg>`);
}
