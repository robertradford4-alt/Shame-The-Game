// @ts-check
// City map. Traveling to another location takes one time block.
import { h, fmt } from '../util.js';
import { CONFIG } from '../config.js';
import { openModal, closeModal, panel } from './modal.js';
import { toast } from './toast.js';
import { mapArt } from '../art/scenes.js';

export function openMap(g) {
  const scene = g.case.scenes[g.s.scene];
  if (scene && scene.noTravel) { toast('Not now', fmt(scene.noTravel)); return; }
  const last = CONFIG.times.length - 1;
  const here = g.case.scenes[g.s.scene].location;
  const arrival = Math.min(g.s.time + 1, last);
  const night = g.s.time >= last;

  const wrap = h('div', { style: { position: 'absolute', inset: '0' }, html: mapArt(g.case.map) });
  const svg = wrap.querySelector('svg');
  // fit the whole map in the panel (it is wider than 16:9), so pins and tags near the edges aren't cropped
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.style.overflow = 'visible';
  const NS = 'http://www.w3.org/2000/svg';

  // loc.x / loc.y is the head of the painted pin; its paper tag sits to the right
  for (const loc of g.case.locations) {
    const isHere = loc.id === here;
    const open = isHere || (!night && loc.open(g, arrival));
    const closedText = typeof loc.closedText === 'function' ? loc.closedText(g) : loc.closedText;
    const status = isHere ? 'You are here' : open ? fmt(loc.blurb) : fmt(closedText || 'Closed at that hour');
    const grp = document.createElementNS(NS, 'g');
    grp.setAttribute('class', 'pin' + (open ? '' : ' closed') + (isHere ? ' here' : ''));
    grp.setAttribute('transform', `translate(${loc.x} ${loc.y})`);
    const w = Math.max(220, status.length * 10.5 + 34);
    // a chapter can relabel a painted paper tag: a fresh tag laid over the old one
    const tag = loc.tag
      ? `<g transform="rotate(${loc.tag.rot || 0} ${loc.tag.x} ${loc.tag.y})"><rect x="${loc.tag.x}" y="${loc.tag.y}" width="${loc.tag.w}" height="${loc.tag.h}" rx="5" fill="#e9dcbc" stroke="#7d6a48" stroke-width="2"/>` +
        `<circle cx="${loc.tag.x + 14}" cy="${loc.tag.y + loc.tag.h / 2}" r="4" fill="#5a4a30"/>` +
        `<text x="${loc.tag.x + loc.tag.w / 2 + 8}" y="${loc.tag.y + loc.tag.h / 2 + 7}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="${loc.tag.size || 21}" fill="#2a2118">${fmt(loc.name).toUpperCase()}</text></g>`
      : '';
    // the relabeled tag stays fully opaque even when the place is closed (closed pins are faded)
    if (tag) {
      const t = document.createElementNS(NS, 'g');
      t.setAttribute('transform', `translate(${loc.x} ${loc.y})`);
      t.setAttribute('pointer-events', 'none');
      t.innerHTML = tag;
      svg.append(t);
    }
    // a place with no painted pin on the map gets a drawn one
    const pin = loc.pin
      ? `<line x1="0" y1="4" x2="6" y2="34" stroke="#2a2118" stroke-width="3"/><circle r="15" fill="${loc.pin}" stroke="#2a2118" stroke-width="3"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity="0.5"/>`
      : '';
    // the status line sits under the tag; loc.statusX/statusY move it (e.g. beside a pin near the bottom edge)
    const sy = loc.statusY ?? 58, sx = loc.statusX ?? 44;
    grp.innerHTML = `
      ${pin}
      ${isHere ? '<circle class="here-ring" r="30" fill="none" stroke="#efe4cf" stroke-width="5"/>' : ''}
      ${open ? '' : '<rect x="32" y="-30" width="270" height="84" rx="6" fill="#1a120a" opacity="0.45"/>'}
      <rect x="${sx}" y="${sy}" width="${w}" height="34" rx="4" fill="#0d0b0a" opacity="0.85"/>
      <text x="${sx + 14}" y="${sy + 23}" fill="${isHere ? '#efe4cf' : open ? '#f08a4b' : '#a89880'}" font-family="Segoe UI, sans-serif" font-size="19">${status}</text>
      <rect class="hit" x="-34" y="-44" width="340" height="140" fill="transparent"/>`;
    grp.addEventListener('click', () => {
      if (isHere) { closeModal(); g.go(loc.scene); return; }
      if (night) { toast('Too late', 'Everything worth seeing is closed. Call it a night.'); return; }
      if (!open) { toast(fmt(loc.name), fmt(closedText || 'Closed at that hour.')); return; }
      closeModal();
      g.spend(1);
      g.go(loc.scene);
    });
    svg.append(grp);
  }

  const note = night
    ? "It's late. The only place left to go is home."
    : `Traveling takes one time block. You'd arrive in the ${CONFIG.times[arrival]}.`;
  const foot = h('div', { class: 'map-foot' },
    h('span', { style: { flex: '1' } }, note),
    h('button', { class: 'btn ghost', onclick: () => { closeModal(); g.endDay(); } }, 'Call it a night'),
  );
  openModal(panel({ title: fmt(g.case.city || CONFIG.city), sub: `Day ${g.s.day} · ${g.timeName()}`, cls: 'map', body: h('div', { class: 'panel-body' }, wrap), foot }));
}
