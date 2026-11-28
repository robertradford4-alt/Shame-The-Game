// @ts-check
import { h, fmt, rich } from '../util.js';
import { openModal, closeModal, panel } from './modal.js';

/**
 * @param {any} g
 * @param {{pick?: boolean, title?: string, onPick?: (id: string) => void, tab?: string}} [opts]
 */
export function openCasefile(g, opts = {}) {
  const tabs = opts.pick ? ['Evidence'] : ['Case', 'Evidence', 'Deductions', 'Conversations'];
  let tab = opts.tab || (opts.pick ? 'Evidence' : 'Case');
  const body = h('div', { class: 'panel-body' });
  const tabBar = h('div', { class: 'tabs' });

  function card(id) {
    const c = g.case.clues[id];
    const el = h('div', { class: `card ${c.kind || 'clue'}${opts.pick ? ' pickable' : ''}` },
      h('span', { class: 'id' }, id),
      h('div', { class: 'kind' }, c.kind === 'statement' ? 'Statement' : 'Evidence'),
      h('h4', {}, fmt(c.name)),
      h('p', { html: rich(c.desc) }),
    );
    if (opts.pick) el.addEventListener('click', () => { closeModal(); opts.onPick && opts.onPick(id); });
    return el;
  }

  function draw() {
    tabBar.innerHTML = '';
    for (const t of tabs) {
      tabBar.append(h('button', { class: t === tab ? 'on' : '', onclick: () => { tab = t; draw(); } }, t));
    }
    body.innerHTML = '';
    if (tab === 'Case') {
      body.append(h('p', { style: { fontSize: '1.1em', lineHeight: '1.5', marginTop: '0' }, html: rich(g.case.summary) }));
      for (const o of g.case.objectives(g)) {
        body.append(h('div', { class: 'objective' + (o.done ? ' done' : ''), html: rich(o.text) }));
      }
    } else if (tab === 'Evidence') {
      const ids = g.s.clues;
      if (!ids.length) body.append(h('p', { class: 'empty' }, 'Nothing yet. Go look at things.'));
      const grid = h('div', { class: 'cards' });
      // Evidence first, then statements
      [...ids].sort((a, b) => (g.case.clues[a].kind === 'statement' ? 1 : 0) - (g.case.clues[b].kind === 'statement' ? 1 : 0))
        .forEach((id) => grid.append(card(id)));
      body.append(grid);
    } else if (tab === 'Deductions') {
      if (!g.s.deductions.length) body.append(h('p', { class: 'empty' }, 'No deductions yet. Pin clues together on the board at the office.'));
      for (const id of g.s.deductions) {
        const d = g.case.deductions[id];
        body.append(h('div', { class: 'objective done', style: { textDecoration: 'none', color: 'inherit' } },
          h('b', {}, fmt(d.question)), h('br'), h('span', { html: rich(d.result) })));
      }
    } else if (tab === 'Conversations') {
      const entries = g.s.log.filter((l) => l.who !== 'narr').slice(-120).reverse();
      if (!entries.length) body.append(h('p', { class: 'empty' }, 'No conversations yet.'));
      for (const l of entries) {
        const p = g.case.people[l.who];
        body.append(h('p', { class: 'log-entry' }, h('b', {}, `Day ${l.day} · ${fmt(p ? p.name : l.who)}: `), l.text));
      }
    }
  }

  draw();
  const wrap = h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', minHeight: '0' } }, tabBar, body);
  openModal(panel({ title: opts.title || 'Case file', sub: opts.pick ? 'Pick one' : fmt(g.case.title), body: wrap, closeLabel: opts.pick ? 'Cancel' : 'Close' }));
}
