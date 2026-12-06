// @ts-check
// Peaches' computer: records searches that cost time and turn up clues.
import { h, fmt } from '../util.js';
import { openModal, closeModal, panel } from './modal.js';
import { sfx } from '../audio.js';

export function openComputer(g) {
  const list = h('div');
  const screen = h('div', { class: 'screen cursor-blink' });
  let busy = false;

  function drawList() {
    list.innerHTML = '';
    const searches = g.case.searches.filter((s) => !s.if || s.if(g));
    for (const s of searches) {
      const done = !!g.s.flags['search:' + s.id];
      const btn = h('button', { class: 'search', disabled: busy || done },
        `> ${fmt(s.label)}`,
        h('small', {}, done ? 'Done. Results in your case file.' : `${fmt(s.desc)} · takes 1 time block`));
      btn.addEventListener('click', () => run(s));
      list.append(btn);
    }
    const locked = g.case.searches.length - searches.length;
    if (locked > 0) list.append(h('p', { style: { color: '#5aa36a' } }, `${locked} more search${locked > 1 ? 'es' : ''} will open up as you find leads.`));
  }

  async function run(s) {
    if (busy) return;
    busy = true;
    drawList();
    screen.textContent = '';
    const lines = [`PEACHES-NET v2.1 :: QUERY "${fmt(s.label).toUpperCase()}"`, '', ...s.result(g).map(fmt)];
    for (const line of lines) {
      for (let i = 0; i < line.length; i += 2) {
        screen.textContent += line.slice(i, i + 2);
        if (i % 8 === 0) sfx.type();
        await new Promise((r) => setTimeout(r, 12));
      }
      screen.textContent += '\n';
      await new Promise((r) => setTimeout(r, 140));
    }
    g.s.flags['search:' + s.id] = true;
    if (s.give) g.give(s.give);
    if (s.do) s.do(g);
    busy = false;
    const endedDay = g.spend(1);
    if (!endedDay) drawList();
  }

  screen.textContent = fmt(g.case.computerIntro);
  drawList();
  const body = h('div', { class: 'panel-body' }, list, screen);
  openModal(panel({ title: fmt(g.case.computerTitle || "{peaches}'s computer"), sub: 'Records · phones · plates', cls: 'computer', body }));
  void closeModal;
}
