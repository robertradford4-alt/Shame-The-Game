// Builds the voice recording script for a case from its source files.
//
//     node tools/voice_script.mjs            (Case 1, from js/case1/)
//     node tools/voice_script.mjs 2          (Chapter 2, from js/case2/)
//
// Writes voice/Case-<n>/:
//   all-lines.csv        every spoken line (opens in Excel / Google Sheets)
//   <role>.csv           one sheet per actor role, in story order
//   README.md            delivery specs for the actors
//
// A spoken line is: a dialogue line ['who', 'text'], a choice Shame says (say: / text:), a remark g.bark('...'),
// a close-up caption, or the case's first bark. File names are the line IDs from js/voice-id.js; the game plays
// assets/audio/voice/<id>.ogg when it exists.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const CASE_N = process.argv[2] || '1';
const CASE_DIR = path.join(ROOT, 'js', 'case' + CASE_N);
const OUT = path.join(ROOT, 'voice', 'Case-' + CASE_N);
const { voiceId, spokenText, isThought } = await import(pathToFileURL(path.join(ROOT, 'js', 'voice-id.js')).href);
const { fmt } = await import(pathToFileURL(path.join(ROOT, 'js', 'util.js')).href);
const { CONFIG } = await import(pathToFileURL(path.join(ROOT, 'js', 'config.js')).href);

// Lines built from variables: every value they can take, so each version gets recorded.
const VARIANTS = [
  { firstName: () => CONFIG.names.shameFull.split(' ')[0], rentLeft: 1 },
  { firstName: () => CONFIG.names.shameFull.split(' ')[0], rentLeft: 2 },
];

// Who voices what. Narration is Shame's inner voice, so his actor records it.
const ROLES = { narr: 'shame' };
const ORDER = ['conversations.js', 'cutscenes.js', 'scenes.js', 'closeups.js', 'case.js'];

const STR = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g;

function values(lit) {
  if (lit[0] !== '`') return [Function(`return ${lit}`)()];
  if (!lit.includes('${')) return [lit.slice(1, -1)];
  const out = new Set();
  for (const scope of VARIANTS) {
    try { out.add(Function('scope', `with (scope) { return ${lit}; }`)(scope)); } catch { /* needs runtime values */ }
  }
  return [...out];
}

const lines = new Map();      // id -> entry
let order = 0;

// Speakers who only write (Chapter 6: El Mudo's slate) are never recorded.
const SILENT = new Set(['mudo']);

function add(who, raw, context, file) {
  if (SILENT.has(who)) return;
  if (typeof raw !== 'string' || /^[A-Za-z0-9_]+$/.test(raw.trim())) return;   // bare words like C1 or pruitt are ids; "No." is speech
  if (!spokenText(raw)) return;
  const id = voiceId(who, raw);
  if (lines.has(id)) { lines.get(id).contexts.add(context); return; }
  lines.set(id, { id, who, raw, file, contexts: new Set([context]), order: order++ });
}

for (const file of ORDER) {
  const src = fs.readFileSync(path.join(CASE_DIR, file), 'utf8');
  const rows = src.split('\n');
  let section = '';
  let node = '';
  let label = '';
  let convWho = '';
  let pickWho = '';            // inside ['who', pick(g, [ 'line', 'line', ... ]): one of several versions plays
  rows.forEach((row, n) => {
    let m;
    if ((m = row.match(/^ {2}(\w+): [{(\[]/)) || (m = row.match(/^ {2}(\w+): \(\w*\) =>/))) { section = m[1]; node = ''; label = ''; }
    if ((m = row.match(/^ {4}(\w+): [{(\[]/)) || (m = row.match(/^ {6}(\w+): (?:\(g\) => )?[{(\[]/))) node = m[1];
    if ((m = row.match(/label: '([^']+)'/))) label = m[1];
    if ((m = row.match(/^ {4}who: '(\w+)'/))) convWho = m[1];
    const context = [file.replace('.js', ''), section, node, label].filter(Boolean).join(' / ');
    const pk = row.match(/\[\s*'(\w+)',\s*pick\(g,\s*\[\s*$/);
    if (pk) pickWho = pk[1];
    else if (pickWho && !/^\s*(['"`])/.test(row)) pickWho = '';
    const prev = (rows[n - 1] || '').trim();
    for (const hit of row.matchAll(STR)) {
      const lit = hit[0];
      const before = row.slice(0, hit.index);
      let who = null;
      let mm;
      if ((mm = before.match(/\[\s*'(\w+)',\s*$/)) || (mm = prev.match(/^\[\s*'(\w+)',$/) && before.trim() === '' ? prev.match(/^\[\s*'(\w+)',$/) : null)) who = mm[1];
      else if (/\.bark\(\s*$/.test(before)) {
        const after = row.slice(hit.index + lit.length).match(/^\s*,\s*'(\w+)'/);
        who = after ? after[1] : 'shame';
      } else if (/caption\(\s*$/.test(before)) who = 'shame';
      else if (/firstVisit\(\s*g,\s*'[^']*',\s*$/.test(before)) who = 'shame';             // a remark on arriving somewhere
      else if (/firstBark:\s*$/.test(before)) who = 'shame';
      else if (file === 'conversations.js' && /\bsay:\s*$/.test(before)) who = 'shame';
      else if (file === 'conversations.js' && /\btext:\s*$/.test(before) && !/\bsay:/.test(row)) who = 'shame';
      else if (file === 'conversations.js' && /\bclosed:\s*$/.test(before)) who = 'shame';          // shown as Shame's remark
      else if (file === 'conversations.js' && /\bwrongPresent:\s*$/.test(before)) who = convWho;
      else if (file === 'closeups.js' && /^\s*text:/.test(row)) who = 'shame';
      if (!who && pickWho) who = pickWho;
      if (!who) continue;
      for (const v of values(lit)) add(who, v, context, file);
    }
  });
}

// ---------------------------------------------------------------- write the sheets
const people = (await import(pathToFileURL(path.join(CASE_DIR, 'case.js')).href)).CASE.people;
const nameOf = (who) => fmt((people[who] && people[who].name) || (who === 'narr' ? 'Narration (Shame)' : who));
const csv = (v) => `"${String(v).replace(/"/g, '""')}"`;
const header = ['Line ID', 'File to deliver', 'Character', 'Direction', 'Line to record', 'Where it plays', 'As shown on screen'];
const rowOf = (e) => [
  e.id, `${e.id}.wav`, nameOf(e.who),
  isThought(e.raw) ? (e.who === 'narr' ? 'Narration: noir inner voice, close to the mic' : 'Thought: inner voice, close to the mic') : '',
  fmt(spokenText(e.raw)), [...e.contexts].join(' | '), fmt(e.raw),
].map(csv).join(',');

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.csv')) fs.unlinkSync(path.join(OUT, f));
const all = [...lines.values()].sort((a, b) => a.order - b.order);
const BOM = '﻿';   // so Excel reads the file as UTF-8
fs.writeFileSync(path.join(OUT, 'all-lines.csv'), BOM + [header.map(csv).join(','), ...all.map(rowOf)].join('\r\n'));
const byRole = {};
for (const e of all) (byRole[ROLES[e.who] || e.who] ||= []).push(e);
const summary = [];
for (const [role, list] of Object.entries(byRole).sort((a, b) => b[1].length - a[1].length)) {
  const words = list.reduce((n, e) => n + spokenText(e.raw).split(/\s+/).length, 0);
  const file = `${role}.csv`;
  fs.writeFileSync(path.join(OUT, file), BOM + [header.map(csv).join(','), ...list.map(rowOf)].join('\r\n'));
  summary.push({ role: nameOf(role), file, lines: list.length, words, minutes: Math.max(1, Math.round(words / 150)) });
}

const totalWords = summary.reduce((n, s) => n + s.words, 0);
fs.writeFileSync(path.join(OUT, 'README.md'), `# ${fmt(CONFIG.title)}: ${fmt(CONFIG.subtitle)} · ${CASE_N === '1' ? 'Case 1' : 'Chapter ' + CASE_N} voice recording

${all.length} lines, about ${totalWords} words (roughly ${Math.round(totalWords / 150)} minutes of finished audio).
Generated by \`node tools/voice_script.mjs\` on ${new Date().toISOString().slice(0, 10)}. Re-run it after any script change: edited lines get new IDs.

| Role | Sheet | Lines | Words | About |
| --- | --- | ---: | ---: | ---: |
${summary.map((s) => `| ${s.role} | ${s.file} | ${s.lines} | ${s.words} | ${s.minutes} min |`).join('\n')}

## For the actors

- Each row is one line. Record it and save it as the name in **File to deliver** (for example \`pruitt-0k3m9xq.wav\`). One line per file.
- **Line to record** is what you say. **As shown on screen** is the same line as the player reads it; text in \`*stars*\` is a thought or narration.
- **Direction** marks thoughts and narration: closer to the mic, quieter, inside Shame's head.
- **Where it plays** says the scene and conversation, so you know what's happening.
- Format: WAV, 48 kHz, 24-bit, mono. Dry room: no music, no effects, no reverb. Keep the same mic distance every session.
- Leave about a quarter second of silence before and after each line. One clean take; for comedy lines, send an alternate as \`<id>-alt.wav\`.
- Shame Investigations is a comedy-noir. Play it straight and dry; the jokes land harder that way.

## Getting recordings into the game

Put the WAVs in a folder and run:

    python tools/convert_audio.py --voice "<folder with the WAVs>"

They become \`assets/audio/voice/<id>.ogg\`, and the game plays each one when its line comes up. Lines without a recording stay text-only, so you can add voices a few at a time.
`);
console.log(`${all.length} lines, ${totalWords} words -> ${path.relative(ROOT, OUT)}`);
for (const s of summary) console.log(`  ${s.role.padEnd(28)} ${String(s.lines).padStart(4)} lines ${String(s.words).padStart(6)} words  ${s.file}`);
