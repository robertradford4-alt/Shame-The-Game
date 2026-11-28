// @ts-check
// Voice line IDs, shared by the game (js/voice.js) and the recording-script tool (tools/voice_script.mjs).
// A line's ID comes from its speaker and its text as written in the case files (with {name} tokens, before
// names are filled in). Change the words and the ID changes, so you can see which lines need re-recording.

/** FNV-1a, 32-bit, as 7 base-36 characters. */
function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).padStart(7, '0');
}

/**
 * @param {string} who speaker key (shame, peaches, narr, ...)
 * @param {string} raw the line as written in the case data
 */
export function voiceId(who, raw) {
  return `${who}-${hash(`${who}|${String(raw).trim()}`)}`;
}

/** What the actor actually says: no stage directions like *(Click things...)*, no italics markers. */
export function spokenText(raw) {
  return String(raw).replace(/\*\([^)]*\)\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
}

/** Lines wrapped entirely in *...* are Shame's inner voice (or narration) rather than speech. */
export function isThought(raw) {
  const t = String(raw).replace(/\*\([^)]*\)\*/g, '').trim();
  return /^\*[^*]+\*$/.test(t);
}
