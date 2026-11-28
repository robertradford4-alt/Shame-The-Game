// @ts-check
import { $, h } from '../util.js';

let onCloseFn = null;

/**
 * Show a panel in the modal layer.
 * @param {HTMLElement} panel
 * @param {{onClose?: () => void}} [opts]
 */
export function openModal(panel, opts = {}) {
  const root = $('#modal');
  root.innerHTML = '';
  root.append(panel);
  root.classList.add('on');
  onCloseFn = opts.onClose || null;
}

export function closeModal() {
  const root = $('#modal');
  if (!root.classList.contains('on')) return;
  root.classList.remove('on');
  root.innerHTML = '';
  const fn = onCloseFn;
  onCloseFn = null;
  if (fn) fn();
}

export function isModalOpen() {
  return $('#modal').classList.contains('on');
}

/** Standard panel with a dark header and a close button. */
export function panel({ title, sub = '', cls = '', body, foot = null, closeLabel = 'Close' }) {
  return h('div', { class: `panel ${cls}` },
    h('div', { class: 'panel-head' },
      h('h2', {}, title),
      sub ? h('span', { class: 'sub' }, sub) : null,
      h('button', { class: 'x', onclick: closeModal }, closeLabel),
    ),
    body,
    foot,
  );
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
