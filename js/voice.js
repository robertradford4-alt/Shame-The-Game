// @ts-check
// Voice acting: when a line comes up, play its recording if there is one (assets/audio/voice/<id>.ogg).
// Which recordings exist comes from js/voice/manifest.js, written by tools/convert_audio.py --voice.
// Lines without a recording stay text-only, so voices can be added a few at a time.
import { voiceId } from './voice-id.js';
import { VOICE } from './voice/manifest.js';
import { speak, hush } from './audio.js';

const unrecorded = new Map();
let last = null;

export const voice = {
  /** Speak a line as written in the case data (before names are filled in). */
  say(who, raw) {
    if (!raw) return;
    const id = voiceId(who, raw);
    if (!VOICE.has(id)) { unrecorded.set(id, `${who}: ${String(raw).slice(0, 80)}`); hush(); return; }
    last = id;
    speak(`assets/audio/voice/${id}.ogg`);
  },
  /** The last recorded line played (console check). */
  last() { return last; },
  stop() { hush(); },
  /** Lines heard this session that have no recording yet (console: shameDebug.voice.unrecorded()). */
  unrecorded() { return Object.fromEntries(unrecorded); },
  /** How many recorded lines the game knows about. */
  count() { return VOICE.size; },
};
