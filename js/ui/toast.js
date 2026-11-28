// @ts-check
import { $, h } from '../util.js';

export function toast(title, text = '', kind = '') {
  const t = h('div', { class: `toast ${kind}` }, h('b', {}, title), text);
  $('#toasts').append(t);
  setTimeout(() => t.remove(), 4000);
}
