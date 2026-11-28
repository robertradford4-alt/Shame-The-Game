// @ts-check
// Close-up inspection of an object, with its own hidden hotspots.
import { h, rich, fmt } from '../util.js';
import { openModal, closeModal, panel } from './modal.js';
import { voice } from '../voice.js';

export function openCloseup(g, id) {
  const cu = g.case.closeups[id];
  if (!cu) throw new Error('Unknown close-up ' + id);
  const caption = h('div', { class: 'caption' });
  const setCaption = (text) => { caption.innerHTML = rich(text); voice.say('shame', text); };
  const api = { caption: setCaption, close: closeModal, refresh: () => draw() };

  const frame = h('div', { style: { position: 'relative', width: 'min(100cqw, calc(100cqh * 16 / 9))', aspectRatio: '16 / 9' } });
  const art = h('div', { class: 'art', style: { display: 'flex', alignItems: 'center', justifyContent: 'center', containerType: 'size' } }, frame);

  function draw() {
    frame.innerHTML = cu.art(g);
    const spots = h('div', { class: 'hotspots' });
    for (const hs of cu.hotspots || []) {
      if (hs.if && !hs.if(g)) continue;
      const el = h('div', {
        class: `hotspot ${hs.kind || 'look'}`,
        title: fmt(hs.label || ''),
        style: { left: (hs.x / 1600) * 100 + '%', top: (hs.y / 900) * 100 + '%', width: (hs.w / 1600) * 100 + '%', height: (hs.h / 900) * 100 + '%' },
      });
      el.addEventListener('click', (e) => { e.stopPropagation(); hs.do(g, api); });
      spots.append(el);
    }
    frame.append(spots);
  }

  draw();
  setCaption(typeof cu.text === 'function' ? cu.text(g) : cu.text);
  const body = h('div', { style: { flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0' } }, art, caption);
  openModal(panel({ title: fmt(cu.title), sub: 'Close-up', cls: 'closeup', body }), {
    onClose: () => { voice.stop(); if (g.s.status === 'playing') g.refreshScene(); },
  });
  if (cu.onOpen) cu.onOpen(g, api);
}
