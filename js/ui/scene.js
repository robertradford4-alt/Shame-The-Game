// @ts-check
// First-person scene view: layered art with mouse parallax and hidden hotspots.
import { $, h, fmt } from '../util.js';
import { isModalOpen } from './modal.js';
import { hideBark } from './bark.js';

const W = 1600;
const H = 900;
// How far each layer slides with the mouse (fraction of stage width). Hotspots ride on the mid layer.
const DEPTH = { back: 0.006, mid: 0.014, front: 0.02 };

let pointer = { x: 0, y: 0 };

export function renderScene(g, sceneId, { fade = true } = {}) {
  const sc = g.case.scenes[sceneId];
  if (!sc) throw new Error('Unknown scene ' + sceneId);
  const root = $('#scene');
  root.innerHTML = '';
  root.className = fade ? 'scene-fade' : '';
  hideBark();

  const art = sc.art(g);
  const layers = {};
  for (const key of /** @type {const} */ (['back', 'mid', 'front'])) {
    if (!art[key]) continue;
    const layer = h('div', { class: `layer ${key}`, 'data-depth': DEPTH[key], html: art[key] });
    layers[key] = layer;
    root.append(layer);
  }

  // Hotspots ride on the mid layer so they move with the objects they cover.
  const hotHost = layers.mid || layers.back;
  const spots = h('div', { class: 'hotspots' });
  hotHost.append(spots);
  for (const hs of sc.hotspots) {
    if (hs.if && !hs.if(g)) continue;
    const el = h('div', {
      class: `hotspot ${hs.kind || 'look'}`,
      style: {
        left: (hs.x / W) * 100 + '%',
        top: (hs.y / H) * 100 + '%',
        width: (hs.w / W) * 100 + '%',
        height: (hs.h / H) * 100 + '%',
        // people stand in front of furniture, so their click areas win where they overlap
        zIndex: hs.kind === 'talk' || hs.person ? '2' : '1',
      },
      'data-id': hs.id,
    });
    el.addEventListener('mouseenter', () => showLabel(typeof hs.label === 'function' ? hs.label(g) : hs.label));
    el.addEventListener('mouseleave', hideLabel);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      hideLabel();
      if (g.s.status !== 'playing') return;
      hs.do(g);
    });
    spots.append(el);
  }

  for (const fx of art.fx || []) root.append(h('div', { class: fx }));
  root.append(h('div', { class: 'vignette' }));
  applyParallax();

  if (sc.onEnter) setTimeout(() => sc.onEnter(g), 350);
}

function showLabel(text) {
  const el = $('#hover-label');
  el.textContent = fmt(text || '');
  el.classList.toggle('on', !!text);
}
function hideLabel() { $('#hover-label').classList.remove('on'); }

function applyParallax() {
  const stage = $('#stage');
  const w = stage.clientWidth;
  for (const layer of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('#scene .layer'))) {
    const d = Number(layer.dataset.depth || 0);
    layer.style.transform = `translate(${-pointer.x * d * w}px, ${-pointer.y * d * w * 0.6}px)`;
  }
}

const stage = $('#stage');
stage.addEventListener('mousemove', (e) => {
  const r = stage.getBoundingClientRect();
  pointer = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
  const label = $('#hover-label');
  if (label.classList.contains('on')) {
    label.style.left = Math.min(e.clientX - r.left + 18, r.width - label.offsetWidth - 8) + 'px';
    label.style.top = e.clientY - r.top + 22 + 'px';
  }
  if (!isModalOpen()) applyParallax();
});

// Ctrl+Shift+D outlines hotspots while building scenes.
document.addEventListener('keydown', (e) => {
  if (e.key === 'd' && e.ctrlKey && e.shiftKey) $('#stage').classList.toggle('debug');
});
