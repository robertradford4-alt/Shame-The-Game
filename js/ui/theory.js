// @ts-check
// Present a theory to Sunny: who, how, why. Each part must be right AND backed by a deduction.
import { h, fmt, rich } from '../util.js';
import { CONFIG } from '../config.js';
import { openModal, closeModal, panel } from './modal.js';
import { sfx } from '../audio.js';

export function openTheory(g) {
  const T = g.case.theory;
  /** @type {Record<string,string|null>} */
  const pick = { who: null, how: null, why: null };
  const body = h('div', { class: 'panel-body' });
  const msg = h('div', { class: 'msg' });
  const go = h('button', { class: 'btn', disabled: true, onclick: submit }, 'Make the call');
  const left = CONFIG.theoryFailsAllowed - g.s.theoryFails;

  function draw() {
    body.innerHTML = '';
    for (const part of /** @type {const} */ (['who', 'how', 'why'])) {
      const col = h('div', {}, h('h3', {}, T.labels[part]));
      for (const o of T[part]) {
        col.append(h('button', {
          class: 'opt' + (pick[part] === o.id ? ' on' : ''),
          onclick: () => { pick[part] = o.id; sfx.click(); draw(); },
          html: rich(o.label),
        }));
      }
      body.append(col);
    }
    const ready = pick.who && pick.how && pick.why;
    go.toggleAttribute('disabled', !ready);
    msg.innerHTML = rich(ready
      ? `Sure about this? ${left > 0 ? `{sunny} will give you ${left} more wrong call${left === 1 ? '' : 's'} before he pulls the case.` : 'One more miss and {sunny} pulls the case.'}`
      : 'Pick who did it, how, and why. Each part needs a deduction from the board to back it.');
  }

  function submit() {
    const parts = /** @type {const} */ (['who', 'how', 'why']);
    const results = parts.map((p) => ({
      part: p,
      right: pick[p] === T.answer[p],
      backed: T.support[p].every((d) => g.deduced(d)),
    }));
    const solid = results.filter((r) => r.right && r.backed).length;
    if (solid === 3) {
      sfx.crack();
      showReply(T.replies.win, true);
      return;
    }
    sfx.wrongCall();
    g.s.theoryFails += 1;
    const unbacked = results.find((r) => r.right && !r.backed);
    const wrong = results.find((r) => !r.right);
    const lines = [];
    if (solid === 0 && !unbacked) lines.push(T.replies.wrong);
    else lines.push(T.replies.partial);
    if (wrong) lines.push(T.hints[wrong.part]);
    else if (unbacked) lines.push(T.replies.unbacked);
    g.rep('police', -1);
    showReply(lines, false);
  }

  function showReply(lines, won) {
    const box = h('div', { class: 'panel-body', style: { display: 'block', fontSize: '1.25em', lineHeight: '1.55' } });
    for (const l of [].concat(lines)) box.append(h('p', { html: `<b style="font-family:var(--display);letter-spacing:.08em;color:#7a3a16">${fmt('{sunny}').toUpperCase()}:</b> ${rich(l)}` }));
    const btn = h('button', { class: 'btn' }, won ? 'Close the case' : 'Back to work');
    btn.addEventListener('click', () => {
      closeModal();
      if (won) {
        g.money(CONFIG.economy.casePay, `Fee from {sunny}. The lights stay on.`.replace('{sunny}', fmt('{sunny}')));
        g.rep('police', 1);
        g.win();
      } else if (g.s.theoryFails > CONFIG.theoryFailsAllowed) {
        g.lose('pulled');
      } else {
        g.spend(1);
      }
    });
    openModal(panel({ title: 'The call', sub: won ? 'Case closed' : 'Not good enough', cls: 'theory', body: box, foot: h('div', { class: 'theory-foot' }, h('div', { class: 'msg' }), btn) }));
  }

  draw();
  openModal(panel({ title: fmt('Theory for {sunny}'), sub: fmt(g.case.title), cls: 'theory', body, foot: h('div', { class: 'theory-foot' }, msg, go) }));
}
