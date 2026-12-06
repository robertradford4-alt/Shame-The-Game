// @ts-check
import { $, h, fmt } from '../util.js';
import { CONFIG } from '../config.js';
import { isMuted } from '../audio.js';
import { openSound } from './sound.js';

export function renderHud(g) {
  const s = g.s;
  const root = $('#hud');
  root.innerHTML = '';
  if (!s || s.status !== 'playing') return;
  const sc = g.case.scenes[s.scene];
  const inOffice = sc && sc.location === 'office';

  const heat = h('div', { class: 'heat', title: `Heat ${s.heat}/${CONFIG.heatMax}` });
  for (let i = 0; i < CONFIG.heatMax; i++) heat.append(h('i', { class: i < s.heat ? 'on' : '' }));

  const dots = h('div', { class: 'time-dots' });
  CONFIG.times.forEach((_, i) => dots.append(h('i', { class: i <= s.time ? 'on' : '' })));

  const e = g.econ();
  const rentIn = e.rentDay ? e.rentDay - s.day : 0;

  const items = [
    h('div', { class: 'hud-chip' }, h('b', {}, `Day ${s.day}`), CONFIG.times[s.time], dots),
    h('div', { class: 'hud-chip' }, fmt(sc ? sc.name : '')),
    e.rentDay
      ? h('div', { class: 'hud-chip', title: `Rent $${e.rent} due on day ${e.rentDay}` }, h('b', {}, `$${s.money}`), rentIn > 0 ? `rent in ${rentIn}d` : 'rent due')
      : h('div', { class: 'hud-chip', title: 'Money' }, h('b', {}, `$${s.money}`)),
    g.case.deadline
      ? h('div', { class: 'hud-chip deadline', title: fmt(g.case.deadline.title || 'Deadline') },
        h('b', {}, g.case.deadline.day - s.day > 0 ? `${g.case.deadline.day - s.day + 1}d` : 'Last day'), fmt(g.case.deadline.label || 'left'))
      : null,
    h('div', { class: 'hud-chip' }, 'Heat', heat),
    h('div', { class: 'hud-spacer' }),
    h('button', { class: 'hud-btn', onclick: () => g.casefile() }, 'Case file'),
    inOffice ? h('button', { class: 'hud-btn', onclick: () => g.board() }, 'Board') : null,
    h('button', { class: 'hud-btn hot', onclick: () => g.travel() }, s.time >= CONFIG.times.length - 1 ? 'Call it a night' : 'Travel'),
    h('button', { class: 'hud-btn', title: 'Music, ambience and effects volume', onclick: () => openSound(() => renderHud(g)) }, isMuted() ? 'Sound off' : 'Sound'),
  ];
  root.append(...items.filter(Boolean));
}
