// @ts-check
// Placeholder scene art. Each scene returns { back, mid, front?, fx? } layers for parallax.
// Hotspot rectangles in js/case1/scenes.js use the same 1600x900 coordinates.
import { svg, sky, lin, rad, skyline, figure, note, shade, palm, PEOPLE_FIG as P, VB } from './kit.js';

// ---------------------------------------------------------------- Office
export function officeArt(t, { peaches = true } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#ofWall)"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 100}" y="0" width="4" height="900" fill="#000" opacity="0.18"/>`).join('')}
    <rect x="0" y="520" width="1600" height="380" fill="#1d130d"/>
    <rect x="0" y="515" width="1600" height="10" fill="#3a2516"/>
    <!-- window -->
    <rect x="712" y="102" width="336" height="376" fill="#1a110b"/>
    ${skyline(724, 114, 312, 352, t, 3)}
    ${Array.from({ length: 11 }, (_, i) => `<rect x="724" y="${118 + i * 32}" width="312" height="9" fill="#2a1d14" opacity="${t >= 2 ? 0.85 : 0.55}"/>`).join('')}
    <rect x="876" y="114" width="8" height="352" fill="#1a110b"/>
    <!-- door -->
    <rect x="520" y="168" width="172" height="352" fill="#2c1c11"/>
    <rect x="536" y="186" width="140" height="170" fill="#b9b19b" opacity="0.55"/>
    <text x="606" y="262" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="22" fill="#1a1410" transform="scale(-1 1) translate(-1212 0)">SHAME</text>
    <text x="606" y="290" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="13" fill="#1a1410" transform="scale(-1 1) translate(-1212 0)">INVESTIGATIONS</text>
    <circle cx="672" cy="380" r="8" fill="#c79a45"/>
    <!-- corkboard -->
    <rect x="112" y="172" width="376" height="316" fill="#3a2516"/>
    <rect x="124" y="184" width="352" height="292" fill="#9a6b3f"/>
    ${note(146, 206, 90, 70, ['MARCUS', 'BELL'], { rot: -4, size: 14 })}
    ${note(262, 200, 100, 80, ['BELCOURT', '9:40 PM'], { rot: 3, size: 14 })}
    ${note(378, 214, 80, 96, ['?'], { rot: -2, size: 40, fill: '#f6d36a' })}
    ${note(170, 330, 120, 90, ['RODEO DR', 'WHITE HAT'], { rot: 2, size: 14 })}
    ${note(318, 340, 120, 100, ['MENDOZA?'], { rot: -3, size: 16, fill: '#f0c3b0' })}
    <path d="M190 226 Q260 300 312 228 M312 228 Q360 320 380 380 M230 372 Q300 420 378 382" stroke="#c0262d" stroke-width="3" fill="none"/>
    <!-- lamp glow -->
    <rect width="1600" height="900" fill="url(#ofGlow)"/>
  `, lin('ofWall', [[0, '#3b2a1e'], [0.6, '#24170f'], [1, '#160e09']]) + rad('ofGlow', [[0, '#ffb35c', 0.25], [1, '#000', 0]], '45%', '70%', '45%'));

  const mid = svg(`
    ${peaches ? figure(1190, 690, 0.86, P.peaches) : ''}
    <!-- Peaches' desk + computer -->
    <rect x="1040" y="590" width="540" height="40" fill="#4a2f1c"/>
    <rect x="1060" y="630" width="500" height="270" fill="#2e1d12"/>
    <rect x="1300" y="452" width="210" height="150" rx="10" fill="#cfc6ae"/>
    <rect x="1318" y="468" width="174" height="112" fill="#0c1a10"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="1330" y="${480 + i * 18}" width="${60 + ((i * 37) % 90)}" height="6" fill="#8cf5a0" opacity="0.8"/>`).join('')}
    <rect x="1370" y="602" width="70" height="18" fill="#b5ab92"/>
    <rect x="1310" y="620" width="190" height="20" rx="4" fill="#d9d0b8"/>
    <!-- Shame's desk -->
    <path d="M260 600 L1010 600 L1060 900 L210 900 Z" fill="#3b2516"/>
    <rect x="250" y="586" width="770" height="22" fill="#5a3a22"/>
    <!-- lamp -->
    <path d="M330 586 L352 470 L372 586 Z" fill="#1b1b1b"/><path d="M300 470 L410 470 L380 420 L330 420 Z" fill="#2d5a3a"/>
    <!-- phone -->
    <rect x="612" y="556" width="116" height="36" rx="8" fill="#141414"/><path d="M606 552 Q670 520 734 552 L726 566 Q670 544 614 566 Z" fill="#1d1d1d"/>
    <!-- rent notice -->
    ${note(428, 596, 118, 70, ['FINAL NOTICE', 'RENT $600'], { rot: -6, size: 13, fill: '#f3ead6', color: '#9a1d12' })}
    <!-- photo -->
    <g transform="rotate(5 840 630)"><rect x="782" y="590" width="116" height="84" fill="#f3ecdc"/><rect x="790" y="598" width="100" height="60" fill="#3a3a44"/>
      <ellipse cx="840" cy="612" rx="26" ry="6" fill="#f2eee6"/><rect x="832" y="612" width="16" height="40" fill="#f2eee6"/></g>
    <!-- whiskey + ashtray -->
    <rect x="930" y="552" width="28" height="40" fill="#c97b2a" opacity="0.7"/><ellipse cx="500" cy="590" rx="30" ry="8" fill="#222"/>
  `);

  return { back, mid, fx: t >= 2 ? ['rain'] : [] };
}

// ---------------------------------------------------------------- Hotel lobby
export function lobbyArt(t, { nico = true, lurker = false } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#lbWall)"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 200 - 40}" y="0" width="60" height="560" fill="#e9dcc0" opacity="0.06"/>`).join('')}
    <path d="M0 560 L1600 560 L1600 900 L0 900 Z" fill="url(#lbFloor)"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${800 + (i - 6) * 40} 560 L${800 + (i - 6) * 260} 900" stroke="#000" stroke-opacity="0.15"/>`).join('')}
    <!-- entrance -->
    <rect x="656" y="236" width="248" height="330" fill="#14100c"/>
    ${skyline(668, 248, 224, 310, t, 7)}
    <rect x="776" y="248" width="8" height="310" fill="#c79a45"/>
    <path d="M640 236 L920 236 L900 200 L660 200 Z" fill="#c79a45"/>
    <text x="780" y="226" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="22" letter-spacing="6" fill="#1a1208">BELCOURT</text>
    <!-- chandelier -->
    <circle cx="800" cy="90" r="70" fill="url(#lbChand)"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${740 + i * 15} 60 L${740 + i * 15} ${120 + (i % 3) * 12}" stroke="#f7e3b0" stroke-width="3"/>`).join('')}
    <!-- security door -->
    <rect x="958" y="296" width="134" height="270" fill="#3a2a1c"/><rect x="972" y="316" width="106" height="40" fill="#20160e"/>
    <text x="1025" y="343" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="18" fill="#c79a45">SECURITY</text>
    <circle cx="1076" cy="440" r="6" fill="#c79a45"/>
    <!-- elevators -->
    <rect x="1150" y="212" width="250" height="356" fill="#2b2015"/>
    <rect x="1164" y="236" width="106" height="332" fill="url(#lbBrass)"/><rect x="1280" y="236" width="106" height="332" fill="url(#lbBrass)"/>
    <path d="M1185 222 a90 30 0 0 1 180 0" fill="none" stroke="#c79a45" stroke-width="4"/>
    <!-- service stairs -->
    <rect x="1424" y="300" width="104" height="268" fill="#3d3a35"/>
    <rect x="1434" y="316" width="84" height="26" fill="#a3221d"/><text x="1476" y="335" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="14" fill="#fff">STAIRS</text>
    <rect x="1446" y="380" width="60" height="8" fill="#555"/>
    <rect width="1600" height="900" fill="url(#lbGlow)"/>
  `, lin('lbWall', [[0, '#5b4630'], [1, '#2e2216']]) + lin('lbFloor', [[0, '#2a2018'], [1, '#0f0b08']]) +
    rad('lbChand', [[0, '#fff3cf', 0.9], [0.5, '#f2c46a', 0.4], [1, '#000', 0]]) + lin('lbBrass', [[0, '#8a6a32'], [0.5, '#d9b467'], [1, '#6a4f22']], false) +
    rad('lbGlow', [[0, '#ffd27a', 0.18], [1, '#000', 0]], '50%', '10%', '70%'));

  const mid = svg(`
    ${lurker ? figure(880, 600, 0.72, P.thug) + `<rect x="836" y="370" width="90" height="60" fill="#e8e1cf"/>` : ''}
    ${nico ? figure(360, 640, 0.8, P.nico) : ''}
    <!-- concierge desk -->
    <path d="M120 520 L640 520 L640 560 L120 560 Z" fill="#c79a45"/>
    <rect x="130" y="560" width="500" height="250" fill="#3e2a18"/>
    ${Array.from({ length: 5 }, (_, i) => `<rect x="${150 + i * 96}" y="580" width="80" height="210" fill="none" stroke="#c79a45" stroke-opacity="0.45" stroke-width="3"/>`).join('')}
    <rect x="200" y="502" width="60" height="20" fill="#d9c9a8"/><rect x="520" y="498" width="44" height="24" fill="#111"/>
    <text x="380" y="546" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="18" letter-spacing="3" fill="#2a1d10">CONCIERGE</text>
    <!-- fountain -->
    <ellipse cx="800" cy="760" rx="190" ry="40" fill="#3b4a52"/><ellipse cx="800" cy="752" rx="170" ry="30" fill="#6c8fa0" opacity="0.7"/>
    <rect x="788" y="640" width="24" height="110" fill="#c9c1ad"/><ellipse cx="800" cy="640" rx="60" ry="14" fill="#c9c1ad"/>
    <!-- planters -->
    ${palm(1130, 880, 0.75, '#1f3a26')}${palm(120, 900, 0.8, '#1f3a26')}
  `);

  return { back, mid };
}

// ---------------------------------------------------------------- Service stairwell
export function stairwellArt({ daniels = true, bagOpen = false } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#swWall)"/>
    <!-- stairs going up -->
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${560 + i * 18} ${640 - i * 46} L${1100 - i * 10} ${640 - i * 46} L${1100 - i * 10} ${612 - i * 46} L${560 + i * 18} ${612 - i * 46} Z" fill="${i % 2 ? '#7d7a72' : '#8b877e'}"/><rect x="${560 + i * 18}" y="${640 - i * 46}" width="${540 - i * 28}" height="18" fill="#5a5750"/>`).join('')}
    <!-- railing -->
    <path d="M540 600 L760 170" stroke="#a3221d" stroke-width="10"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${560 + i * 26} ${560 - i * 50} L${560 + i * 26} ${640 - i * 50}" stroke="#7a1a15" stroke-width="5"/>`).join('')}
    <!-- landing -->
    <rect x="0" y="640" width="1600" height="260" fill="#5b5850"/>
    <!-- fluorescent -->
    <rect x="700" y="40" width="260" height="18" rx="6" fill="#eaf6ff" class="flicker"/>
    <rect width="1600" height="900" fill="url(#swLight)"/>
    <!-- door back to lobby -->
    <rect x="34" y="214" width="160" height="430" fill="#4a4a46"/><rect x="50" y="240" width="128" height="60" fill="#22221f"/>
    <text x="114" y="278" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="18" fill="#c9c1ad">LOBBY</text>
    <rect x="160" y="420" width="18" height="40" fill="#c9c1ad"/>
    <!-- scuffs -->
    <path d="M760 560 Q790 520 812 470 M800 566 Q832 520 850 474" stroke="#111" stroke-width="5" opacity="0.65" fill="none" stroke-linecap="round" stroke-dasharray="20 10"/>
  `, lin('swWall', [[0, '#4d5a5a'], [1, '#2a302f']]) + rad('swLight', [[0, '#d9f1ff', 0.28], [1, '#000', 0]], '52%', '0%', '80%'));

  const mid = svg(`
    <!-- chalk outline -->
    <path d="M640 760 q30 -40 90 -30 q40 -40 80 0 q50 -10 70 20 q60 0 70 30 q-40 30 -90 20 q-30 30 -80 10 q-60 20 -100 -10 q-50 0 -40 -40 Z" fill="none" stroke="#f2f2f2" stroke-width="5" opacity="0.8"/>
    <!-- police tape -->
    <path d="M0 520 L1600 470" stroke="#f2cf1d" stroke-width="22"/>
    ${Array.from({ length: 8 }, (_, i) => `<text x="${60 + i * 200}" y="${525 - i * 6.3}" font-family="Oswald, Impact, sans-serif" font-size="15" fill="#111" transform="rotate(-1.8 ${60 + i * 200} 520)">POLICE LINE DO NOT CROSS</text>`).join('')}
    <!-- crate + evidence bag -->
    <rect x="1110" y="620" width="220" height="110" fill="#6b4a2b"/><path d="M1110 650 L1330 650 M1110 690 L1330 690" stroke="#3a2516" stroke-width="4"/>
    <path d="M1140 560 L1300 560 L1316 622 L1124 622 Z" fill="${bagOpen ? '#e9e5d6' : '#c9c3b0'}" opacity="0.95"/>
    <rect x="1150" y="572" width="80" height="22" fill="#a3221d"/><text x="1190" y="589" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="13" fill="#fff">EVIDENCE</text>
    ${daniels ? figure(330, 700, 0.88, P.daniels) : ''}
  `);
  return { back, mid };
}

// ---------------------------------------------------------------- Security office
export function securityArt({ pruitt = true } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#scWall)"/>
    <rect x="0" y="560" width="1600" height="340" fill="#1b1d22"/>
    <!-- monitor wall -->
    <rect x="490" y="104" width="620" height="330" fill="#101215"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const x = 506 + (i % 4) * 150;
      const y = 120 + Math.floor(i / 4) * 102;
      return `<rect x="${x}" y="${y}" width="138" height="90" fill="#1d3a40"/><rect x="${x + 6}" y="${y + 6}" width="126" height="78" fill="url(#scScreen)"/><text x="${x + 10}" y="${y + 20}" font-family="Courier New" font-size="11" fill="#cfeff2">CAM ${String(i + 1).padStart(2, '0')}</text>`;
    }).join('')}
    <!-- door -->
    <rect x="40" y="196" width="164" height="460" fill="#3a2a1c"/><circle cx="184" cy="440" r="7" fill="#c79a45"/>
    <!-- clipboard schedule -->
    ${note(1200, 160, 170, 220, ['ROUNDS', 'MORN  desk', 'AFTN  floors', 'EVE   desk', 'NIGHT desk'], { rot: 2, size: 15 })}
    <rect width="1600" height="900" fill="url(#scGlow)"/>
  `, lin('scWall', [[0, '#2f3640'], [1, '#191c22']]) + lin('scScreen', [[0, '#3c6c74'], [1, '#14262a']]) + rad('scGlow', [[0, '#7fd3e0', 0.15], [1, '#000', 0]], '50%', '30%', '60%'));
  const mid = svg(`
    ${pruitt ? figure(1210, 700, 0.9, P.pruitt) : ''}
    <!-- desk -->
    <rect x="380" y="540" width="840" height="34" fill="#4b5058"/>
    <rect x="400" y="574" width="800" height="300" fill="#2c3036"/>
    <!-- log book -->
    <g transform="rotate(-4 790 560)"><rect x="680" y="520" width="230" height="64" fill="#1f3a6b"/><rect x="690" y="526" width="210" height="52" fill="#e9e4d4"/>
    ${[0, 1, 2].map((i) => `<rect x="700" y="${534 + i * 14}" width="${150 - i * 30}" height="5" fill="#555"/>`).join('')}</g>
    <!-- coffee + flashlight -->
    <rect x="1000" y="500" width="40" height="44" fill="#e9e4d4"/><rect x="460" y="520" width="140" height="22" rx="10" fill="#111"/>
  `);
  return { back, mid };
}

// ---------------------------------------------------------------- Room 1114
export function roomArt(t, { tossed = false, glass = true } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#rmWall)"/>
    <rect x="0" y="600" width="1600" height="300" fill="#4a3a3a"/>
    <!-- window -->
    <rect x="300" y="110" width="320" height="380" fill="#20171a"/>${skyline(312, 122, 296, 356, t, 11)}
    <path d="M300 110 Q240 300 290 520 L230 520 L230 110 Z M620 110 Q680 300 630 520 L690 520 L690 110 Z" fill="#8a3a4a"/>
    <!-- mirror -->
    <rect x="690" y="190" width="220" height="280" rx="110" fill="#c79a45"/><rect x="704" y="204" width="192" height="252" rx="96" fill="url(#rmMirror)"/>
    ${tossed ? `<text x="800" y="320" text-anchor="middle" font-family="Brush Script MT, cursive" font-size="30" fill="#7a1530">555-0142</text>` : ''}
    <!-- closet -->
    <rect x="1290" y="170" width="220" height="470" fill="#2b2020"/>
    <path d="M1310 210 L1490 210" stroke="#999" stroke-width="5"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${1336 + i * 44} 210 l-18 34 l36 0 Z" fill="none" stroke="#bbb" stroke-width="3"/>`).join('')}
    <path d="M1468 244 q8 30 -6 60" stroke="#f2eee6" stroke-width="6" fill="none"/>
    <!-- door -->
    <rect x="30" y="200" width="160" height="430" fill="#5a3f2a"/><circle cx="170" cy="430" r="7" fill="#c79a45"/>
    <rect width="1600" height="900" fill="url(#rmGlow)"/>
  `, lin('rmWall', [[0, '#6b4d4f'], [1, '#3d2b2c']]) + lin('rmMirror', [[0, '#cfd9df'], [1, '#6f7c84']]) + rad('rmGlow', [[0, '#ffbf80', 0.2], [1, '#000', 0]], '50%', '40%', '60%'));
  const mid = svg(`
    <!-- bed -->
    <rect x="880" y="520" width="560" height="60" fill="#5a2533"/>
    <path d="M860 580 L1460 580 L1500 820 L820 820 Z" fill="${tossed ? '#d9cdbd' : '#efe6d6'}"/>
    <rect x="900" y="540" width="160" height="50" rx="20" fill="#fff"/><rect x="1080" y="540" width="160" height="50" rx="20" fill="#fff"/>
    ${tossed ? `<path d="M900 620 L1100 700 L1300 640 L1420 760" stroke="#8a7a6a" stroke-width="6" fill="none"/><rect x="1000" y="720" width="160" height="60" fill="#3a3a3a" transform="rotate(-12 1080 750)"/>` : ''}
    <!-- side table -->
    <rect x="280" y="560" width="200" height="22" fill="#3a2a1c"/><rect x="300" y="582" width="160" height="180" fill="#2c1f14"/>
    <rect x="360" y="500" width="54" height="60" fill="#c0c7cc"/><path d="M372 500 L382 450 L392 500 Z" fill="#1c3a1c"/>
    ${glass ? `<path d="M318 520 L346 520 L338 548 L326 548 Z" fill="#e8f1f5" opacity="0.8"/><rect x="330" y="548" width="4" height="12" fill="#e8f1f5"/><path d="M320 524 l8 0" stroke="#6a1830" stroke-width="4"/>` : ''}
    ${tossed ? `<rect x="560" y="700" width="120" height="80" fill="#f2eee6" transform="rotate(20 620 740)"/><rect x="1200" y="740" width="90" height="30" fill="#111" transform="rotate(-30 1245 755)"/>` : ''}
  `);
  return { back, mid };
}

// ---------------------------------------------------------------- Valet stand (outside the Belcourt)
export function valetArt(t, { dez = true } = {}) {
  const [top, bottom] = sky(t);
  const back = svg(`
    <rect width="1600" height="900" fill="url(#vlSky)"/>
    ${skyline(0, 160, 1600, 380, t, 19)}
    <rect x="0" y="540" width="1600" height="360" fill="#1b1b1e"/>
    <path d="M0 640 L1600 640" stroke="#efe4cf" stroke-width="4" stroke-dasharray="40 30" opacity="0.4"/>
    <!-- hotel facade -->
    <rect x="1040" y="120" width="560" height="460" fill="#c9b48c"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${1070 + (i % 4) * 130}" y="${150 + Math.floor(i / 4) * 90}" width="70" height="60" fill="${t >= 2 ? '#f2c46a' : '#6a7f95'}" opacity="0.85"/>`).join('')}
    <rect x="1190" y="380" width="220" height="200" fill="#1a120a"/>
    <rect x="1200" y="392" width="200" height="188" fill="${t >= 2 ? '#f2c46a' : '#3a3024'}" opacity="0.6"/>
    <path d="M1140 360 L1460 360 L1500 400 L1100 400 Z" fill="#7a1a15"/>
    <text x="1300" y="388" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="24" letter-spacing="6" fill="#f2e6c8">BELCOURT</text>
  `, lin('vlSky', [[0, top], [1, bottom]]));
  const mid = svg(`
    <!-- car -->
    <g transform="translate(140 540)"><path d="M0 120 L40 40 Q80 0 200 0 L340 0 Q420 0 470 60 L560 80 Q600 90 600 130 L600 170 L0 170 Z" fill="#7a0f12"/>
      <path d="M70 60 L110 14 L320 14 L380 60 Z" fill="#1d2a36"/><circle cx="130" cy="170" r="44" fill="#111"/><circle cx="130" cy="170" r="20" fill="#888"/>
      <circle cx="480" cy="170" r="44" fill="#111"/><circle cx="480" cy="170" r="20" fill="#888"/><rect x="560" y="110" width="40" height="16" fill="#ffe7a1"/></g>
    ${dez ? figure(820, 720, 0.86, P.dez) : ''}
    <!-- podium -->
    <rect x="900" y="560" width="150" height="190" fill="#3a2516"/><rect x="890" y="540" width="170" height="26" fill="#c79a45"/>
    <text x="975" y="620" text-anchor="middle" font-family="Oswald, Impact, sans-serif" font-size="22" fill="#c79a45">VALET</text>
    ${!dez ? note(918, 650, 114, 50, ['BACK AT', '6 PM'], { size: 14 }) : ''}
  `);
  return { back, mid, fx: t === 3 ? ['rain'] : [] };
}

// ---------------------------------------------------------------- Valentin & Co.
export function showroomArt({ celeste = true } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#srWall)"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 220}" y="0" width="6" height="560" fill="#c79a45" opacity="0.4"/>`).join('')}
    <rect x="0" y="560" width="1600" height="340" fill="url(#srFloor)"/>
    <text x="800" y="120" text-anchor="middle" font-family="Didot, Georgia, serif" font-size="64" letter-spacing="14" fill="#2a2420">VALENTIN &amp; CO.</text>
    <text x="800" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="20" letter-spacing="8" fill="#8a7550">RODEO DRIVE · SINCE 1962</text>
    <!-- private door -->
    <rect x="1340" y="240" width="170" height="380" fill="#e8dfcd"/><rect x="1356" y="260" width="138" height="40" fill="#2a2420"/>
    <text x="1425" y="287" text-anchor="middle" font-family="Georgia, serif" font-size="18" letter-spacing="4" fill="#e8dfcd">PRIVATE</text>
    <circle cx="1490" cy="440" r="7" fill="#c79a45"/>
    <!-- wall display -->
    <rect x="160" y="210" width="300" height="220" fill="#1a1614"/>
    <path d="M220 280 Q310 380 400 280" stroke="#f2eee6" stroke-width="6" fill="none"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${226 + i * 21}" cy="${284 + Math.sin((i / 8) * Math.PI) * 92}" r="7" fill="#e8f4ff"/>`).join('')}
    <circle cx="310" cy="384" r="14" fill="#bfe3ff"/>
    <rect width="1600" height="900" fill="url(#srGlow)"/>
  `, lin('srWall', [[0, '#f3ecde'], [1, '#d8ccb4']]) + lin('srFloor', [[0, '#e0d6c2'], [1, '#a8987a']]) + rad('srGlow', [[0, '#fff', 0.35], [1, '#fff', 0]], '50%', '20%', '60%'));
  const mid = svg(`
    ${celeste ? figure(800, 640, 0.84, P.celeste) : ''}
    <!-- counter -->
    <rect x="520" y="560" width="560" height="200" fill="#1a1614"/><rect x="510" y="540" width="580" height="24" fill="#c79a45"/>
    <rect x="540" y="580" width="520" height="80" fill="#2a3640" opacity="0.8"/>
    ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${590 + i * 100}" cy="620" r="9" fill="#e8f4ff"/>`).join('')}
    <!-- display case left -->
    <rect x="180" y="520" width="360" height="40" fill="#c8e2ee" opacity="0.6"/><rect x="190" y="560" width="340" height="190" fill="#2a2420"/>
    ${[0, 1, 2].map((i) => `<path d="M${240 + i * 100} 545 l12 -16 l12 16 l-12 10 Z" fill="#e8f4ff"/>`).join('')}
  `);
  return { back, mid };
}

// ---------------------------------------------------------------- Wayman's back room
export function waymanArt({ wayman = true } = {}) {
  const back = svg(`
    <rect width="1600" height="900" fill="url(#wyWall)"/>
    <rect x="0" y="600" width="1600" height="300" fill="#2a2620"/>
    ${Array.from({ length: 5 }, (_, i) => `<g transform="translate(${80 + i * 130} 380)"><rect width="120" height="200" rx="8" fill="#d9d4c4"/><circle cx="60" cy="110" r="44" fill="#4a5a64"/><circle cx="60" cy="110" r="32" fill="#7f99a8"/><rect x="10" y="12" width="100" height="22" fill="#b8b2a2"/></g>`).join('')}
    <!-- foil window -->
    <rect x="1180" y="130" width="280" height="220" fill="url(#wyFoil)"/>
    <path d="M1180 130 L1460 350 M1460 130 L1180 350" stroke="#888" stroke-width="2" opacity="0.5"/>
    <!-- poster -->
    ${note(880, 160, 200, 250, ['THEY', 'ARE', 'LISTENING'], { size: 34, font: 'Oswald, Impact, sans-serif', fill: '#f2d24a', rot: 3 })}
    <!-- bulb -->
    <path d="M800 0 L800 90" stroke="#111" stroke-width="3"/><circle cx="800" cy="104" r="16" fill="#ffe9a8"/>
    <rect width="1600" height="900" fill="url(#wyGlow)"/>
  `, lin('wyWall', [[0, '#3c4a3e'], [1, '#1d241e']]) + lin('wyFoil', [[0, '#e8e8e8'], [0.5, '#9a9a9a'], [1, '#dcdcdc']], false) + rad('wyGlow', [[0, '#ffd98a', 0.3], [1, '#000', 0]], '50%', '12%', '65%'));
  const mid = svg(`
    <!-- couch -->
    <rect x="1040" y="560" width="480" height="160" rx="30" fill="#6a2a5a"/><rect x="1040" y="500" width="480" height="90" rx="30" fill="#7a3a6a"/>
    ${wayman ? figure(900, 720, 0.86, { ...P.wayman, seated: true }) : ''}
    <rect x="820" y="640" width="160" height="90" fill="#6b4a2b"/>
    <!-- laundry basket -->
    <rect x="560" y="640" width="160" height="110" rx="10" fill="#3a6aa0"/><circle cx="640" cy="640" r="40" fill="#e8e1cf"/>
  `);
  return { back, mid };
}

// ---------------------------------------------------------------- Map
/** The city map (painted art). Pins are part of the picture; js/ui/map.js lays click areas over them. */
export function mapArt(src = 'assets/ui/map.webp') {
  return `<svg ${VB}><image href="${src}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/></svg>`;
}

// ---------------------------------------------------------------- Title background
/** Title art for a chapter (assets/ui/title-ch<N>.webp), falling back to the main title art until a chapter has its own. */
export function titleArt(chapter = 1) {
  return `<img src="assets/ui/title-ch${chapter}.webp" data-chapter="${chapter}" alt="" draggable="false" onerror="this.onerror=null;this.src='assets/ui/title.webp'">`;
}

// ---------------------------------------------------------------- Cutscene panels
export function photoArt() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#1a1410"/>
    <g transform="rotate(-3 800 450)">
      <rect x="380" y="90" width="840" height="700" fill="#f3ecdc"/>
      <rect x="420" y="130" width="760" height="560" fill="#2b2f3a"/>
      ${skyline(420, 130, 760, 300, 1, 5)}
      <rect x="420" y="430" width="760" height="260" fill="#5a5a5a"/>
      ${figure(820, 680, 0.9, P.angela)}
      <text x="800" y="750" text-anchor="middle" font-family="Brush Script MT, cursive" font-size="42" fill="#3a2a1c">Rodeo Dr. · 2 days ago</text>
    </g>
  </svg>`;
}

export function portraitPanel(portraitSvg, bgA = '#2a1a12', bgB = '#000') {
  if (portraitSvg.startsWith('<img')) {
    // painted portrait: a framed card on the same backdrop
    return `<svg ${VB}><defs>${rad('ppBg', [[0, bgA], [1, bgB]], '50%', '40%', '70%')}</defs><rect width="1600" height="900" fill="url(#ppBg)"/></svg>` +
      portraitSvg.replace('class="portrait-img"', 'class="cs-portrait"');
  }
  return `<svg ${VB}>
    <defs>${rad('ppBg', [[0, bgA], [1, bgB]], '50%', '40%', '70%')}</defs>
    <rect width="1600" height="900" fill="url(#ppBg)"/>
    <g transform="translate(560 90) scale(1.6)">${portraitSvg.replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>
  </svg>`;
}

export function nightArt() {
  // The user's painted night skyline (assets/scenes/sky/night.webp).
  return '<img src="assets/scenes/sky/night.webp" alt="" draggable="false">';
}

export function chaseArt() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#0a0303"/>
    ${skyline(0, 200, 1600, 520, 3, 91)}
    <rect x="0" y="700" width="1600" height="200" fill="#111"/>
    ${figure(500, 760, 1, P.thug)}${figure(760, 770, 1.05, P.thug)}${figure(1050, 760, 1, P.thug)}
    <rect width="1600" height="900" fill="#a3221d" opacity="0.18"/>
  </svg>`;
}

export { shade };
