// @ts-check
// Title, results and game-over screens.
import { $, h, fmt } from '../util.js';
import { CONFIG } from '../config.js';
import { titleArt } from '../art/scenes.js';
import { renderHud } from './hud.js';
import { music } from '../audio.js';
import { CASES } from '../cases.js';

/** Which chapter's title art the next full screen shows. */
let artChapter = 1;

/** Crossfade the title art to another chapter's (hovering a chapter button). */
function swapTitleArt(n) {
  const bg = document.querySelector('#screen-full .bg');
  if (!bg) return;
  const imgs = bg.querySelectorAll('img');
  const top = imgs[imgs.length - 1];
  if (top && top.dataset.chapter === String(n)) return;
  bg.insertAdjacentHTML('beforeend', titleArt(n));
  const img = /** @type {HTMLImageElement} */ (bg.lastElementChild);
  img.classList.add('fading');
  // read layout once so the browser sees opacity 0 first, then the transition runs
  const show = () => { void img.offsetWidth; img.classList.remove('fading'); };
  if (img.complete) show(); else img.addEventListener('load', show, { once: true });
  // older layers go once the new one has faded in
  setTimeout(() => { for (const old of imgs) if (old !== img && old.parentNode && bg.lastElementChild === img) old.remove(); }, 700);
}

function full(...kids) {
  return fullAs('', ...kids);
}

function fullAs(cls, ...kids) {
  clear();
  music.clear();
  music.ambience(null);
  music.set('title', 'main-title');
  const el = h('div', { class: 'screen-full ' + cls, id: 'screen-full' }, h('div', { class: 'bg', html: titleArt(artChapter) }), ...kids);
  $('#stage').append(el);
  renderHud({ s: null });
  return el;
}

export function clear() {
  const old = document.getElementById('screen-full');
  if (old) old.remove();
}

export function showTitle(g) {
  const hasSave = g.hasSave();
  artChapter = g.savedChapter();
  const home = artChapter;
  const menu = h('div', { class: 'title-menu' });
  if (hasSave) menu.append(h('button', { class: 'btn', onclick: () => { clear(); g.continueGame(); } }, 'Continue'));
  // one button per chapter; starting one replaces the saved game
  for (const [n, c] of Object.entries(CASES)) {
    menu.append(h('button', {
      class: hasSave || n !== '1' ? 'btn ghost' : 'btn',
      onmouseenter: () => swapTitleArt(n),
      onfocus: () => swapTitleArt(n),
      onclick: () => {
        if (hasSave && !confirm(`Start Chapter ${n}? Your saved game will be replaced.`)) return;
        clear();
        g.newGame(Number(n));
      },
    }, `Chapter ${n} · ${c.name}`));
  }
  menu.addEventListener('mouseleave', () => swapTitleArt(home));
  // the game title is painted into the title art; the menu sits under it
  fullAs('title', h('div', { class: 'title-col' },
    menu,
    h('p', { class: 'fine' }, 'Click to look, talk and travel. Space or Enter advances dialogue, number keys pick answers, Esc closes windows.'),
  ));
}

export function showResults(g) {
  const s = g.s;
  artChapter = s.chapter || 1;
  const grade = s.theoryFails === 0 && s.day <= 3 ? 'A' : s.theoryFails <= 1 && s.day <= 4 ? 'B' : 'C';
  const rows = [
    ['Days on the case', s.day],
    ['Money in the bank', `$${s.money}`],
    ['Heat', `${s.heat} / ${CONFIG.heatMax}`],
    ['Wrong calls to ' + fmt('{sunny}'), s.theoryFails],
    ['Clues and statements found', `${s.clues.length} / ${Object.keys(g.case.clues).length}`],
    ['Reputation (police · street · society)', `${s.rep.police} · ${s.rep.street} · ${s.rep.society}`],
  ];
  full(
    h('div', { class: 'results' },
      h('h2', {}, g.case.closedTitle || 'Case closed'),
      h('div', {}, g.case.name),
      h('div', { class: 'grade' }, `Grade ${grade}`),
      h('table', {}, ...rows.map(([a, b]) => h('tr', {}, h('td', {}, a), h('td', {}, String(b))))),
      g.case.nextText ? h('p', { style: { marginTop: '1em', lineHeight: '1.5' } }, fmt(g.case.nextText)) : null,
    ),
    h('div', { class: 'title-menu', style: { flexDirection: 'row' } },
      CASES[(s.chapter || 1) + 1]
        ? h('button', { class: 'btn', onclick: () => { clear(); g.newGame((s.chapter || 1) + 1); } }, `Play Chapter ${(s.chapter || 1) + 1}`)
        : null,
      h('button', { class: 'btn ghost', onclick: () => { g.clearSave(); clear(); g.newGame(s.chapter || 1); } }, 'Play again'),
      h('button', { class: 'btn ghost', onclick: () => showTitle(g) }, 'Title'),
    ),
  );
}

export function showGameOver(g) {
  artChapter = g.s.chapter || 1;
  const reasons = {
    burned: fmt("{mendoza}'s crew caught up with you."),
    evicted: 'The landlord changed the locks.',
    pulled: fmt('{sunny} pulled the case.'),
  };
  full(
    h('div', { class: 'title-plate', style: { fontSize: '3.2em' } }, 'Case lost'),
    h('div', { class: 'title-sub' }, fmt((g.case.loseText && g.case.loseText[g.s.endReason]) || reasons[g.s.endReason] || 'It went bad.')),
    h('div', { class: 'title-menu' },
      h('button', { class: 'btn', onclick: () => { clear(); g.s.status = 'playing'; g.retryDay(); } }, `Retry day ${g.s.dayStart ? g.s.dayStart.day : 1}`),
      h('button', { class: 'btn ghost', onclick: () => { g.clearSave(); clear(); g.newGame(g.s.chapter || 1); } }, 'Start over'),
    ),
  );
}
