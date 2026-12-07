// @ts-check
// The game API. Case data (js/case1, js/case2...) talks to the engine only through `g`.
import { CONFIG } from './config.js';
import * as store from './state.js';
import { sfx, music } from './audio.js';
import { voice } from './voice.js';
import { fmt } from './util.js';
import { CASES } from './cases.js';
import { renderScene } from './ui/scene.js';
import { renderHud } from './ui/hud.js';
import { toast } from './ui/toast.js';
import { bark } from './ui/bark.js';
import { openDialogue, closeDialogue } from './ui/dialogue.js';
import { openCloseup } from './ui/closeup.js';
import { openCasefile } from './ui/casefile.js';
import { openBoard } from './ui/board.js';
import { openComputer } from './ui/computer.js';
import { openMap } from './ui/map.js';
import { openTheory } from './ui/theory.js';
import { playCutscene } from './ui/cutscene.js';
import { closeModal } from './ui/modal.js';
import { showResults, showGameOver, showTitle } from './ui/screens.js';

export const g = {
  /** @type {import('./state.js').State} */
  s: /** @type {any} */ (null),
  /** The chapter being played (Chapter 1 when nothing is loaded yet). */
  get case() { return CASES[(g.s && g.s.chapter) || 1]; },
  config: CONFIG,

  // ---------- queries ----------
  has(id) { return g.s.clues.includes(id); },
  deduced(id) { return g.s.deductions.includes(id); },
  flag(k) { return g.s.flags[k]; },
  timeName() { return CONFIG.times[g.s.time]; },
  /** @param {...string} names */
  at(...names) { return names.includes(g.timeName()); },

  // ---------- changes ----------
  set(k, v = true) { g.s.flags[k] = v; g.commit(); },

  give(id) {
    if (g.has(id)) return false;
    const c = g.case.clues[id];
    g.s.clues.push(id);
    sfx.clue();
    toast(c.kind === 'statement' ? 'Statement logged' : 'Clue found', fmt(c.name));
    g.commit();
    return true;
  },

  deduce(id) {
    if (g.deduced(id)) return;
    g.s.deductions.push(id);
    g.commit();
  },

  heat(n, why = '') {
    if (!n) return;
    g.s.heat = Math.max(0, Math.min(CONFIG.heatMax, g.s.heat + n));
    if (n > 0) { sfx.heat(); toast(`Heat +${n}`, why || `${fmt('{mendoza}')}'s crew is getting closer.`, 'heat'); }
    g.commit();
    if (g.s.heat >= CONFIG.heatMax) g.lose('burned');
  },

  money(n, why = '') {
    g.s.money += n;
    if (n > 0) sfx.cash();
    toast(n >= 0 ? `+$${n}` : `-$${-n}`, why, 'money');
    g.commit();
  },

  rep(kind, n) {
    g.s.rep[kind] += n;
    const names = { police: 'Police', street: 'Street', society: 'High Society' };
    toast(`${names[kind]} reputation ${n > 0 ? '+' : ''}${n}`, '');
    g.commit();
  },

  /** Money rules for this chapter: CONFIG.economy with the chapter's overrides (rentDay null = no rent). */
  econ() { return { ...CONFIG.economy, ...(g.case.economy || {}) }; },

  log(who, text) { g.s.log.push({ who, text, day: g.s.day }); },

  commit() { store.save(g.s); renderHud(g); g.soundtrack(); },

  /** Room music + ambience for where we are, and the danger cue once Heat runs high. */
  soundtrack() {
    if (!g.s || g.s.status !== 'playing') return;
    const a = g.case.audio.scenes[g.s.scene];
    music.set('title', null);
    music.set('scene', a ? (typeof a.music === 'function' ? a.music(g) : a.music) : null);
    music.set('heat', g.s.heat >= g.case.audio.heatMusicAt ? 'high-heat' : null);
    music.ambience(a ? (g.s.time >= 2 ? a.night : a.day) : null);
  },

  // ---------- navigation and views ----------
  go(sceneId) {
    g.s.scene = sceneId;
    g.s.flags['visited:' + sceneId] = true;
    g.commit();
    renderScene(g, sceneId);
  },
  refreshScene() { renderScene(g, g.s.scene, { fade: false }); },
  bark: (text, who = 'shame') => bark(g, text, who),
  talk: (id) => openDialogue(g, id),
  closeup: (id) => openCloseup(g, id),
  casefile: (opts) => openCasefile(g, opts),
  board: () => openBoard(g),
  computer: () => openComputer(g),
  travel: () => openMap(g),
  theory: () => openTheory(g),
  cutscene: (id, then) => playCutscene(g, id, then),

  /** Spend time. Returns true if this ended the day. */
  spend(blocks = 1) {
    g.s.time += blocks;
    if (g.s.time > CONFIG.times.length - 1) {
      g.endDay();
      return true;
    }
    g.commit();
    return false;
  },

  endDay() {
    closeDialogue();
    closeModal();
    g.s.time = CONFIG.times.length - 1;
    playCutscene(g, 'nightfall', () => {
      g.s.day += 1;
      g.s.time = 0;
      g.s.composure = {};
      g.s.scene = g.case.home || 'office';   // a chapter can wake Shame up somewhere else (Chapter 4: the hideout)
      // A chapter can set a deadline: past its last day, it's over
      const dl = g.case.deadline;
      if (dl && g.s.day > dl.day) {
        g.lose(dl.lose || 'deadline');
        return;
      }
      // Rent
      const e = g.econ();
      if (e.rentDay && g.s.day === e.rentDay) {
        if (g.s.money >= e.rent) {
          g.money(-e.rent, 'Rent paid. The landlord almost smiled.');
        } else {
          g.lose('evicted');
          return;
        }
      }
      g.heat(1, 'Another day gone. Word travels.');
      if (g.s.status !== 'playing') return;
      g.s.dayStart = store.snapshot(g.s);
      g.commit();
      g.go(g.case.home || 'office');
      toast(`Day ${g.s.day}`, g.case.homeText || 'Morning at the office.');
    });
  },

  win() {
    sfx.solved();
    g.s.status = 'won';
    g.commit();
    closeDialogue();
    closeModal();
    playCutscene(g, 'closing', () => showResults(g));
  },

  lose(reason) {
    if (g.s.status !== 'playing') return;
    g.s.status = 'lost';
    g.s.endReason = reason;
    store.save(g.s);
    sfx.gameOver();
    setTimeout(() => {
      closeDialogue();
      closeModal();
      playCutscene(g, 'lose_' + reason, () => showGameOver(g));
    }, 400);
  },

  // ---------- lifecycle ----------
  /** @param {number} [chapter] */
  newGame(chapter = 1) {
    g.s = store.freshState();
    g.s.chapter = CASES[chapter] ? chapter : 1;
    Object.assign(g.s, g.case.start || {});
    g.s.dayStart = store.snapshot(g.s);
    store.save(g.s);
    playCutscene(g, 'opening', () => {
      g.go(g.s.scene);
      setTimeout(() => g.bark(g.case.firstBark), 600);
    });
  },

  continueGame() {
    const s = store.load();
    if (!s) return g.newGame();
    g.s = s;
    if (s.status === 'won') return showResults(g);
    if (s.status === 'lost') return showGameOver(g);
    g.commit();
    g.go(s.scene);
  },

  retryDay() {
    const snap = g.s.dayStart;
    if (!snap) return g.newGame();
    g.s = structuredClone(snap);
    g.s.dayStart = store.snapshot(g.s);
    g.commit();
    g.go(g.s.scene);
    toast(`Day ${g.s.day}`, 'Second chance. Make it count.');
  },

  toTitle() { showTitle(g); },
  hasSave() { return !!store.load(); },
  /** The chapter of the saved game (1 with no save): its title art greets you. */
  savedChapter() { const s = store.load(); return (s && s.chapter) || 1; },
  clearSave() { store.clearSave(); },
};

// Debug helper in the browser console: shameDebug.g
// @ts-ignore
window.shameDebug = { g, music, voice };
