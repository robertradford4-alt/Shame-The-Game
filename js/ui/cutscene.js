// @ts-check
// Motion-comic cutscenes: panels of art with slow camera moves and lines of dialogue.
import { $, h, rich, fmt } from '../util.js';
import { sfx, music } from '../audio.js';
import { voice } from '../voice.js';

export function playCutscene(g, id, then = () => {}) {
  const make = g.case.cutscenes[id];
  if (!make) { then(); return; }
  const panels = make(g);
  const audio = g.case.audio || {};
  music.duckAmbience(true);
  if (audio.cutscenes && audio.cutscenes[id]) music.set('cutscene', audio.cutscenes[id]);
  const root = $('#cutscene');
  root.innerHTML = '';
  root.classList.add('on');
  let p = 0;
  let l = -1;
  let done = false;

  const art = h('div', { class: 'cs-art cs-bars' });
  const caption = h('div', { class: 'cs-caption' });
  const line = h('div', { class: 'cs-line' });
  const skip = h('button', { class: 'cs-skip' }, 'Skip ▸▸');
  root.append(art, caption, line, skip);

  function showPanel() {
    const panel = panels[p];
    if (panel.music !== undefined) music.set('cutscene', panel.music);   // a panel can switch the theme
    if (panel.silence) { music.set('cutscene', null); music.set('scene', null); }   // the room's music drops out (back on the next scene refresh)
    if (panel.stopStings) music.stopStings();   // e.g. a build cut off by its hit
    art.innerHTML = '';
    art.append(h('div', { html: panel.art }));
    caption.style.display = panel.caption ? '' : 'none';
    caption.textContent = fmt(panel.caption || '');
    l = -1;
    nextLine();
  }

  function nextLine() {
    const panel = panels[p];
    l += 1;
    if (l >= (panel.lines || []).length) {
      if (l === 0 && !(panel.lines || []).length) { line.innerHTML = ''; return; }
      p += 1;
      if (p >= panels.length) return finish();
      sfx.click();
      return showPanel();
    }
    const [who, text] = panel.lines[l];
    if (panel.sounds && panel.sounds[l]) sfx.play(panel.sounds[l]);
    if (panel.stings && panel.stings[l]) music.sting(panel.stings[l]);
    voice.say(who, text);
    const person = g.case.people[who];
    line.innerHTML = (who === 'narr' || !person ? '' : `<b>${fmt(person.name)}</b>`) + rich(text);
    g.log(who, fmt(text).replace(/\*/g, ''));
  }

  function advance() {
    if (done) return;
    const panel = panels[p];
    if (!(panel.lines || []).length) {
      p += 1;
      if (p >= panels.length) return finish();
      return showPanel();
    }
    nextLine();
  }

  function finish() {
    if (done) return;
    done = true;
    voice.stop();
    music.set('cutscene', null);
    music.duckAmbience(false);
    root.classList.remove('on');
    root.innerHTML = '';
    root.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKey);
    then();
  }

  const onClick = (e) => { if (e.target === skip) return finish(); advance(); };
  const onKey = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); } if (e.key === 'Escape') finish(); };
  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  showPanel();
}
