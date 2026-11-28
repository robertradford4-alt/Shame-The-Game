// @ts-check
// One-line comments (mostly Shame's) when you look at things.
import { $, h, rich, fmt } from '../util.js';
import { portrait } from '../art/portraits.js';
import { voice } from '../voice.js';

let timer = 0;

export function bark(g, text, who = 'shame') {
  const root = $('#bark');
  const person = g.case.people[who] || { name: who };
  root.innerHTML = '';
  root.append(
    h('div', { class: 'mini', html: portrait(who) }),
    h('div', {},
      h('div', { class: 'who' }, fmt(person.name)),
      h('div', { class: 'txt', html: rich(text) }),
    ),
  );
  root.classList.remove('on');
  void root.offsetWidth;
  root.classList.add('on');
  g.log(who, fmt(text));
  voice.say(who, text);
  clearTimeout(timer);
  const words = String(text).split(/\s+/).length;
  timer = window.setTimeout(hideBark, Math.max(3500, words * 330));
}

export function hideBark() {
  $('#bark').classList.remove('on');
}

$('#bark').addEventListener('click', hideBark);
