// @ts-check
import { CONFIG } from './config.js';

/** Replace {name} tokens with configured names. */
export function fmt(text) {
  return String(text).replace(/\{(\w+)\}/g, (m, key) => (key in CONFIG.names ? CONFIG.names[key] : m));
}

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Format + escape, then allow *italic* for stage directions. */
export function rich(text) {
  return esc(fmt(text)).replace(/\*([^*]+)\*/g, '<i>$1</i>');
}

/**
 * Tiny element builder.
 * @param {string} tag
 * @param {Record<string, any>} [attrs]
 * @param {...any} kids
 */
export function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

export const $ = (sel, root = document) => /** @type {HTMLElement} */ (root.querySelector(sel));

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
