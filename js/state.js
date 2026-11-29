// @ts-check
import { CONFIG } from './config.js';

const SAVE_KEY = 'shame-bhh-save-v1';

/**
 * @typedef {Object} State
 * @property {number} [chapter]   1 = The Rodeo Drive Sighting, 2 = The Restaurant Visit
 * @property {number} day
 * @property {number} time         0..3 index into CONFIG.times
 * @property {number} money
 * @property {number} heat
 * @property {string} scene
 * @property {string[]} clues      clue + statement ids, in order found
 * @property {string[]} deductions
 * @property {Record<string, any>} flags
 * @property {Record<string, number>} composure
 * @property {{police:number, street:number, society:number}} rep
 * @property {{who:string, text:string, day:number}[]} log
 * @property {number} theoryFails
 * @property {'playing'|'won'|'lost'} status
 * @property {string} [endReason]
 * @property {any} [dayStart]      snapshot used by "Retry day"
 */

/** @returns {State} */
export function freshState() {
  return {
    day: 1,
    time: 0,
    money: CONFIG.economy.startMoney,
    heat: 0,
    scene: 'office',
    clues: [],
    deductions: [],
    flags: {},
    composure: {},
    rep: { police: 0, street: 0, society: 0 },
    log: [],
    theoryFails: 0,
    status: 'playing',
  };
}

export function snapshot(s) {
  const copy = structuredClone(s);
  delete copy.dayStart;
  return copy;
}

export function save(s) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ }
}

/** @returns {State|null} */
export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
}
