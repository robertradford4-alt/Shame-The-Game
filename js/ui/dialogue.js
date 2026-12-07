// @ts-check
// Interrogation and dialogue.
// A conversation is { who, composure?, start, nodes, closed?, wrongPresent? }.
// A line is [who, text, mood?]; mood picks a portrait expression (neutral, angry, happy, surprised, ...).
// A node is { lines?, do?, after?, choices?, present?, next?, end?, onClose? } or a function (g) => node.
// A choice is { text, tag?, if?, once?, pressure?, do?, to, silent? }.
import { $, h, rich, fmt } from '../util.js';
import { portrait } from '../art/portraits.js';
import { sfx, music } from '../audio.js';
import { openCasefile } from './casefile.js';
import { voice } from '../voice.js';

/** @type {null | {g:any, conv:any, id:string, nodeId?:string, onClose?:Function, typing?:boolean, skip?:Function, advance?:Function}} */
let cur = null;

const TAGS = { charm: 'Charm', pressure: 'Pressure', bluff: 'Bluff', money: '$', present: 'Evidence' };

export function openDialogue(g, id) {
  const conv = g.case.conversations[id];
  if (!conv) throw new Error('Unknown conversation ' + id);
  if (g.s.flags['walk:' + id] === g.s.day) {
    g.bark(conv.closed || "They're done talking to me today. I pushed too hard.");
    return;
  }
  cur = { g, conv, id };
  if (conv.composure && g.s.composure[id] == null) g.s.composure[id] = conv.composure;
  // anyone with a composure meter is being interrogated, unless the conversation names its own music (null = none)
  const dm = 'music' in conv ? conv.music : conv.composure ? 'interrogation' : null;
  if (dm) music.set('dialogue', dm);
  const root = $('#dialogue');
  root.innerHTML = '';
  root.append(
    h('div', { class: 'dlg-portrait', html: portrait(conv.who) }),
    h('div', { class: 'composure' }),
    h('div', { class: 'dlg-body' },
      h('div', { class: 'dlg-name' }),
      h('div', { class: 'dlg-text' }),
      h('div', { class: 'dlg-more' }),
      h('div', { class: 'dlg-choices' }),
    ),
  );
  root.classList.add('on');
  $('#scene').style.pointerEvents = 'none';
  $('#hud').style.pointerEvents = 'none';
  renderComposure();
  const start = typeof conv.start === 'function' ? conv.start(g) : conv.start;
  enter(start);
}

export function closeDialogue() {
  if (!cur) return;
  const { g, onClose } = cur;
  cur = null;
  voice.stop();
  music.set('dialogue', null);
  $('#dialogue').classList.remove('on');
  $('#dialogue').innerHTML = '';
  $('#scene').style.pointerEvents = '';
  $('#hud').style.pointerEvents = '';
  if (g.s.status === 'playing') {
    g.refreshScene();
    if (onClose) setTimeout(() => onClose(g), 150);
  }
}

async function enter(nodeId) {
  if (!cur) return;
  const { g, conv } = cur;
  if (!nodeId || nodeId === 'END') return closeDialogue();
  let node = conv.nodes[nodeId];
  if (!node) { console.error('Missing dialogue node', nodeId); return closeDialogue(); }
  if (typeof node === 'function') node = node(g);
  cur.nodeId = nodeId;
  if (node.onClose) cur.onClose = node.onClose;
  if (node.do) node.do(g);
  if (!cur || g.s.status !== 'playing') return closeDialogue();
  const lines = typeof node.lines === 'function' ? node.lines(g) : node.lines || [];
  for (const [i, [who, text, mood]] of lines.entries()) {
    if (!cur) return;
    // a node can cue sound on a line: sounds = one-shot effects, stings = musical hits, stopMusic = the room's
    // music cuts out on that line (it comes back when the scene refreshes)
    if (node.stopMusic === i) music.set('scene', null);
    if (node.sounds && node.sounds[i]) sfx.play(node.sounds[i]);
    if (node.stings && node.stings[i]) music.sting(node.stings[i]);
    await showLine(who, text, mood);
  }
  if (!cur) return;
  if (node.after) node.after(g);
  if (!cur || g.s.status !== 'playing') return closeDialogue();
  if (node.choices || node.present) return showChoices(node, nodeId);
  const next = typeof node.next === 'function' ? node.next(g) : node.next;
  if (next) return enter(next);
  if (node.end) return closeDialogue();
  return enter(conv.nodes.hub ? 'hub' : 'END');
}

/** The face each person makes when cornered, or storming out. Anyone not listed just looks angry. */
const CORNERED = { pruitt: 'getout', nico: 'confess', 'nico-alt': 'confess', ricky: 'wary', bartender: 'firm' };

/**
 * Expression to show for a line. An authored mood wins; then the reaction to Shame's last move
 * (consumed by their next line); then how the interrogation is going overall.
 */
function moodFor(g, conv, who, authored, consume = false) {
  if (authored) return authored;
  if (cur && cur.beat && who === conv.who) {
    const beat = cur.beat === 'walkout' ? (CORNERED[who] || 'angry') : cur.beat;
    if (consume) cur.beat = undefined;
    return beat;
  }
  if (who === 'nico' && g.flag('nico_confessed')) return 'confess';
  if (conv.who === who && conv.composure && cur) {
    const c = g.s.composure[cur.id];
    if (c != null && c <= conv.composure * 0.4) return CORNERED[who] || 'angry';
  }
  return undefined;
}

/** Speakers who write instead of talking (Chapter 6: El Mudo's slate). Their lines are never voiced. */
const SLATE = new Set(['mudo']);

function showLine(who, text, authored) {
  return new Promise((resolve) => {
    if (!cur) return resolve(undefined);
    const { g, conv } = cur;
    const person = g.case.people[who] || { name: '' };
    const isShame = who === 'shame';
    const nameEl = $('.dlg-name');
    nameEl.className = 'dlg-name' + (isShame ? ' shame' : '');
    nameEl.innerHTML = '';
    if (who !== 'narr') nameEl.append(fmt(person.name), person.title ? h('small', {}, fmt(person.title)) : '');
    const pic = $('.dlg-portrait');
    const mood = moodFor(g, conv, who, authored, true);
    if (!isShame && who !== 'narr' && pic.dataset.key !== who + ':' + mood) {
      pic.innerHTML = portrait(who, mood);
      pic.dataset.who = who;
      pic.dataset.key = who + ':' + mood;
    } else if (!pic.dataset.who) {
      pic.dataset.who = conv.who;
    }
    pic.classList.toggle('shame-speaking', isShame);
    $('.dlg-choices').innerHTML = '';
    $('.dlg-more').textContent = '';
    const textEl = $('.dlg-text');
    textEl.className = 'dlg-text' + (isShame ? ' shame' : '') + (SLATE.has(who) ? ' slate' : '');
    if (SLATE.has(who)) { voice.stop(); sfx.play('chalk'); } else voice.say(who, text);
    const full = rich(text);
    const plain = fmt(text).replace(/\*/g, '');
    g.log(who, plain);

    let i = 0;
    cur.typing = true;
    const step = () => {
      if (!cur || !cur.typing) return;
      i += 2;
      textEl.textContent = plain.slice(0, i);
      if (i % 6 === 0) sfx.type();
      if (i >= plain.length) finishTyping();
      else setTimeout(step, 14);
    };
    const finishTyping = () => {
      if (!cur) return;
      cur.typing = false;
      textEl.innerHTML = full;
      $('.dlg-more').textContent = 'Click to continue';
    };
    cur.skip = finishTyping;
    cur.advance = () => { if (cur) { cur.advance = undefined; } voice.stop(); resolve(undefined); };
    step();
  });
}

function showChoices(node, nodeId) {
  if (!cur) return;
  const { g, conv, id } = cur;
  cur.advance = undefined;
  $('.dlg-more').textContent = '';
  const box = $('.dlg-choices');
  box.innerHTML = '';
  const choices = typeof node.choices === 'function' ? node.choices(g) : node.choices || [];
  let n = 0;
  choices.forEach((c, idx) => {
    if (c.if && !c.if(g)) return;
    const key = `seen:${id}:${nodeId}:${idx}`;
    if (c.once && g.s.flags[key]) return;
    n++;
    const btn = h('button', { class: 'choice' + (g.s.flags[key] ? ' seen' : ''), 'data-n': n },
      c.tag ? h('span', { class: `tag ${c.tag}` }, TAGS[c.tag] || c.tag) : null,
      h('span', { html: rich(c.text) }),
    );
    btn.addEventListener('click', (e) => { e.stopPropagation(); choose(c, key); });
    box.append(btn);
  });
  if (node.present) {
    n++;
    const btn = h('button', { class: 'choice', 'data-n': n },
      h('span', { class: 'tag present' }, TAGS.present),
      h('span', {}, fmt(node.presentText || 'Present evidence that contradicts them')));
    btn.addEventListener('click', (e) => { e.stopPropagation(); present(node, nodeId); });
    box.append(btn);
  }
  if (!n) closeDialogue();
  // keep `conv` referenced for linting
  void conv;
}

async function choose(c, key) {
  if (!cur) return;
  const { g, conv, id } = cur;
  sfx.click();
  g.s.flags[key] = true;
  $('.dlg-choices').innerHTML = '';
  if (!c.silent) await showLine('shame', c.say || c.text);
  if (!cur) return;
  // how they take it shows on their face for the next line
  cur.beat = c.pressure || c.tag === 'pressure' ? 'angry' : c.tag === 'charm' ? 'happy' : c.tag === 'bluff' ? 'surprised' : undefined;
  if (c.do) c.do(g);
  if (c.pressure && conv.composure) {
    g.s.composure[id] = Math.max(0, (g.s.composure[id] ?? conv.composure) - c.pressure);
    renderComposure();
    if (g.s.composure[id] <= 0) return walkout();
  }
  const to = typeof c.to === 'function' ? c.to(g) : c.to;
  enter(to || 'hub');
}

function present(node, nodeId) {
  if (!cur) return;
  const { g } = cur;
  openCasefile(g, {
    pick: true,
    title: 'Present evidence',
    onPick: async (clueId) => {
      if (!cur) return;
      const { conv, id } = cur;
      const clue = g.case.clues[clueId];
      await showLine('shame', `*Shows the ${clue.kind === 'statement' ? 'statement' : 'evidence'}: ${clue.name}.*`);
      if (!cur) return;
      const target = node.present[clueId];
      if (target) { sfx.crack(); cur.beat = 'surprised'; return enter(target); }
      sfx.wrong();
      await showLine(conv.who, conv.wrongPresent || "And what's that supposed to prove?");
      if (!cur) return;
      if (conv.composure) {
        g.s.composure[id] = Math.max(0, (g.s.composure[id] ?? conv.composure) - 1);
        renderComposure();
        if (g.s.composure[id] <= 0) return walkout();
      }
      enter(nodeId);
    },
  });
}

async function walkout() {
  if (!cur) return;
  const { g, conv, id } = cur;
  g.s.flags['walk:' + id] = g.s.day;
  sfx.wrong();
  cur.beat = 'walkout';
  if (conv.nodes.walkout) return enter('walkout');
  await showLine(conv.who, "We're done here.");
  closeDialogue();
}

function renderComposure() {
  if (!cur) return;
  const { g, conv, id } = cur;
  // the interrogated face follows their composure, even between spoken lines
  const pic = $('.dlg-portrait');
  const mood = moodFor(g, conv, conv.who);
  if (pic && (!pic.dataset.who || pic.dataset.who === conv.who) && pic.dataset.key !== conv.who + ':' + mood) {
    pic.innerHTML = portrait(conv.who, mood);
    pic.dataset.who = conv.who;
    pic.dataset.key = conv.who + ':' + mood;
  }
  const el = $('.composure');
  el.innerHTML = '';
  if (!conv.composure) return;
  el.append('Composure');
  const v = g.s.composure[id] ?? conv.composure;
  for (let i = 0; i < conv.composure; i++) el.append(h('i', { class: i < v ? 'on' : '' }));
}

$('#dialogue').addEventListener('click', () => {
  if (!cur) return;
  if (cur.typing && cur.skip) return cur.skip();
  if (cur.advance) cur.advance();
});

document.addEventListener('keydown', (e) => {
  if (!cur || $('#modal').classList.contains('on')) return;
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (cur.typing && cur.skip) cur.skip();
    else if (cur.advance) cur.advance();
  } else if (/^[1-9]$/.test(e.key)) {
    const btn = /** @type {HTMLElement|null} */ (document.querySelector(`.dlg-choices [data-n="${e.key}"]`));
    if (btn) btn.click();
  }
});
