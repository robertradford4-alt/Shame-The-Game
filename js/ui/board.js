// @ts-check
// Corkboard: pick a question, string two cards together, pin it.
import { h, fmt, rich } from '../util.js';
import { openModal, panel } from './modal.js';
import { sfx, music } from '../audio.js';

const NS = 'http://www.w3.org/2000/svg';

export function openBoard(g) {
  const qs = Object.entries(g.case.deductions).filter(([, d]) => !d.visible || d.visible(g));
  let active = qs.find(([id]) => !g.deduced(id))?.[0] || qs[0]?.[0];
  /** @type {string[]} */
  let picked = [];

  const qCol = h('div', { class: 'questions' });
  const pinboard = h('div', { class: 'pinboard' });
  const strings = document.createElementNS(NS, 'svg');
  strings.setAttribute('class', 'strings');
  const msg = h('div', { class: 'msg' });
  const pinBtn = h('button', { class: 'btn', onclick: tryPin }, 'Pin it');

  function drawQuestions() {
    qCol.innerHTML = '';
    for (const [id, d] of qs) {
      const solved = g.deduced(id);
      qCol.append(h('div', {
        class: 'q' + (id === active ? ' on' : '') + (solved ? ' solved' : ''),
        onclick: () => { active = id; picked = []; drawAll(); },
      },
        h('h4', {}, fmt(d.question)),
        h('p', { html: rich(solved ? d.result : d.hint || 'Link two cards that answer this.') }),
      ));
    }
  }

  function drawCards() {
    pinboard.innerHTML = '';
    pinboard.append(strings);
    if (!g.s.clues.length) pinboard.append(h('p', { class: 'empty', style: { color: '#f3e6cc' } }, 'The board is empty. Go find something.'));
    for (const id of g.s.clues) {
      const c = g.case.clues[id];
      const el = h('div', {
        class: `pin-card ${c.kind || ''}${picked.includes(id) ? ' sel' : ''}`,
        'data-id': id,
        title: fmt(c.desc),
        onclick: () => {
          if (picked.includes(id)) picked = picked.filter((x) => x !== id);
          else picked = [...picked, id].slice(-2);
          sfx.click();
          drawAll();
        },
      }, h('h4', {}, fmt(c.name)), h('div', { html: rich(short(c.desc)) }));
      pinboard.append(el);
    }
    requestAnimationFrame(drawString);
  }

  function drawString() {
    strings.innerHTML = '';
    if (picked.length < 2) return;
    const box = pinboard.getBoundingClientRect();
    const pts = picked.map((id) => {
      const el = pinboard.querySelector(`[data-id="${id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + 4 };
    });
    if (!pts[0] || !pts[1]) return;
    const [a, b] = pts;
    const sag = Math.min(80, Math.abs(a.x - b.x) * 0.15 + 30);
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + sag} ${b.x} ${b.y}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#c0262d');
    path.setAttribute('stroke-width', '3');
    path.setAttribute('stroke-linecap', 'round');
    strings.append(path);
  }

  function drawAll() {
    drawQuestions();
    drawCards();
    const d = g.case.deductions[active];
    if (!d) { msg.textContent = 'No questions yet.'; pinBtn.setAttribute('disabled', ''); return; }
    if (g.deduced(active)) {
      msg.innerHTML = rich(`Solved: ${d.result}`);
      pinBtn.setAttribute('disabled', '');
    } else {
      msg.innerHTML = rich(picked.length < 2 ? `${d.question} Pick two cards.` : 'Two cards strung. Pin it?');
      pinBtn.toggleAttribute('disabled', picked.length < 2);
    }
  }

  function tryPin() {
    const d = g.case.deductions[active];
    if (!d || picked.length < 2) return;
    const ok = d.pairs.some(([x, y]) => picked.includes(x) && picked.includes(y));
    if (ok) {
      sfx.pin();
      g.deduce(active);
      picked = [];
      // A solved question can reveal a new one; then move to the next open question.
      qs.splice(0, qs.length, ...Object.entries(g.case.deductions).filter(([, dd]) => !dd.visible || dd.visible(g)));
      const next = qs.find(([id]) => !g.deduced(id));
      if (next) active = next[0];
      drawAll();
      msg.innerHTML = rich(`Deduction: ${d.result}${next ? '' : ' ' + (g.case.boardDone || 'That\'s every question. Call {sunny}.')}`);
    } else {
      sfx.wrong();
      pinboard.classList.remove('shake');
      void pinboard.offsetWidth;
      pinboard.classList.add('shake');
      msg.innerHTML = rich(d.wrong || "Those two don't connect. The string falls off.");
      picked = [];
      setTimeout(() => { drawQuestions(); drawCards(); }, 450);
    }
  }

  const body = h('div', { class: 'panel-body' }, qCol, pinboard);
  const foot = h('div', { class: 'board-bar' }, msg, pinBtn);
  music.set('board', 'deduction-board');
  openModal(panel({ title: 'Deduction board', sub: fmt(g.case.title), cls: 'board', body, foot }), { onClose: () => music.set('board', null) });
  drawAll();
}

function short(text) {
  const t = fmt(text);
  return t.length > 110 ? t.slice(0, 107) + '…' : t;
}
