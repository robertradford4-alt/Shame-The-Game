// @ts-check
// Sound settings: master, music, ambience and effects volume, plus mute. Saved in the browser.
import { h } from '../util.js';
import { openModal, panel } from './modal.js';
import { getVolumes, setVolume, sfx } from '../audio.js';

const ROWS = [
  ['master', 'Master'],
  ['music', 'Music'],
  ['ambience', 'Room sound'],
  ['sfx', 'Effects and stingers'],
  ['voice', 'Voices'],
];

export function openSound(onChange = () => {}) {
  const v = getVolumes();
  const rows = ROWS.map(([key, label]) => {
    const out = h('span', { class: 'vol-val' }, Math.round(v[key] * 100) + '%');
    const input = h('input', { type: 'range', min: '0', max: '100', value: String(Math.round(v[key] * 100)) });
    input.addEventListener('input', () => { setVolume(key, Number(input.value) / 100); out.textContent = input.value + '%'; });
    if (key === 'sfx') input.addEventListener('change', () => sfx.clue());   // hear the level you picked
    return h('label', { class: 'vol-row' }, h('span', {}, label), input, out);
  });
  const mute = h('input', { type: 'checkbox' });
  mute.checked = !!v.muted;
  mute.addEventListener('change', () => { setVolume('muted', mute.checked); onChange(); });
  const body = h('div', { class: 'panel-body sound-body' }, ...rows, h('label', { class: 'vol-row mute' }, mute, h('span', {}, 'Mute everything')));
  openModal(panel({ title: 'Sound', sub: 'Music, room sound and effects', cls: 'sound', body }), { onClose: onChange });
}
