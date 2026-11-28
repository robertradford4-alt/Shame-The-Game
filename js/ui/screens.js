// @ts-check
// Title, results and game-over screens.
import { $, h, fmt } from '../util.js';
import { CONFIG } from '../config.js';
import { titleArt } from '../art/scenes.js';
import { renderHud } from './hud.js';
import { music } from '../audio.js';

function full(...kids) {
  return fullAs('', ...kids);
}

function fullAs(cls, ...kids) {
  clear();
  music.clear();
  music.ambience(null);
  music.set('title', 'main-title');
  const el = h('div', { class: 'screen-full ' + cls, id: 'screen-full' }, h('div', { class: 'bg', html: titleArt() }), ...kids);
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
  const menu = h('div', { class: 'title-menu' });
  if (hasSave) menu.append(h('button', { class: 'btn', onclick: () => { clear(); g.continueGame(); } }, 'Continue'));
  menu.append(h('button', { class: hasSave ? 'btn ghost' : 'btn', onclick: () => { clear(); g.newGame(); } }, 'New case'));
  // the game title is painted into the title art; the menu sits under it
  fullAs('title', h('div', { class: 'title-col' },
    h('div', { class: 'title-case' }, 'The Rodeo Drive Sighting'),
    menu,
    h('p', { class: 'fine' }, 'Click to look, talk and travel. Space or Enter advances dialogue, number keys pick answers, Esc closes windows.'),
  ));
}

export function showResults(g) {
  const s = g.s;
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
      h('h2', {}, 'Case closed'),
      h('div', {}, 'The Rodeo Drive Sighting'),
      h('div', { class: 'grade' }, `Grade ${grade}`),
      h('table', {}, ...rows.map(([a, b]) => h('tr', {}, h('td', {}, a), h('td', {}, String(b))))),
      h('p', { style: { marginTop: '1em', lineHeight: '1.5' } }, fmt('Next: Chapter 2, "Old Friends, New Lies." {angela} left a phone number on a mirror. Somebody else wants it too.')),
    ),
    h('div', { class: 'title-menu', style: { flexDirection: 'row' } },
      h('button', { class: 'btn', onclick: () => { g.clearSave(); clear(); g.newGame(); } }, 'Play again'),
      h('button', { class: 'btn ghost', onclick: () => showTitle(g) }, 'Title'),
    ),
  );
}

export function showGameOver(g) {
  const reasons = {
    burned: fmt("{mendoza}'s crew caught up with you."),
    evicted: 'The landlord changed the locks.',
    pulled: fmt('{sunny} pulled the case.'),
  };
  full(
    h('div', { class: 'title-plate', style: { fontSize: '3.2em' } }, 'Case lost'),
    h('div', { class: 'title-sub' }, reasons[g.s.endReason] || 'It went bad.'),
    h('div', { class: 'title-menu' },
      h('button', { class: 'btn', onclick: () => { clear(); g.s.status = 'playing'; g.retryDay(); } }, `Retry day ${g.s.dayStart ? g.s.dayStart.day : 1}`),
      h('button', { class: 'btn ghost', onclick: () => { g.clearSave(); clear(); g.newGame(); } }, 'Start over'),
    ),
  );
}
