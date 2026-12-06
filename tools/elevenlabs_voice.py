"""Voice every line of the Case 1 recording script with ElevenLabs, then put the takes in the game.

Run from the game folder (shame-beverly-hills-heat), after setting your key once with
    setx ELEVENLABS_API_KEY "your-key"      (then open a new terminal)

    python tools/elevenlabs_voice.py --plan        what would be made and what it costs. No credits used.
    python tools/elevenlabs_voice.py --test        one short line per character, to approve the voices
    python tools/elevenlabs_voice.py               everything still missing (stops before going over --budget)
    python tools/elevenlabs_voice.py --only peaches,sunny
    python tools/elevenlabs_voice.py --redo shame-143l25x,dez-0abc123    make these lines again
    python tools/elevenlabs_voice.py --case 2 --plan                      Chapter 2's script (voice/Case-2/)

Takes are saved as voice/Case-<n>/takes/<line id>.mp3 (kept, so nothing is paid for twice), then converted into
assets/audio/voice/ with tools/convert_audio.py --voice. Lines that already play in the game are skipped.
Uses only the Python standard library for the API calls; the conversion step needs:  pip install soundfile numpy
"""
import csv
import json
import re
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CASE_N = sys.argv[sys.argv.index('--case') + 1] if '--case' in sys.argv else '1'
SCRIPT = os.path.join(ROOT, 'voice', f'Case-{CASE_N}', 'all-lines.csv')
TAKES = os.path.join(ROOT, 'voice', f'Case-{CASE_N}', 'takes')
IN_GAME = os.path.join(ROOT, 'assets', 'audio', 'voice')

MODEL = 'eleven_flash_v2_5'
CREDITS_PER_CHAR = 0.5          # Flash v2.5; check your plan's price per character
# Line IDs start with the speaker key; narration is Shame's inner voice.
VOICES = {
    'shame':   'CwhRBWXzGAHq8TQ4Fs17',   # Roger
    'narr':    'CwhRBWXzGAHq8TQ4Fs17',   # Roger (Shame's narration)
    'peaches': 'cgSgspJ2msm6clMCkdW9',   # Jessica
    'sunny':   'pqHfZKP75CvOlQylNhV4',   # Bill
    'pruitt':  'N2lVS1w4EtoT3dr4eOWO',   # Callum
    'nico':    'bIHbv24MWmeRgasZH58o',   # Will
    'celeste': 'EXAVITQu4vr4xnSDxMaL',   # Sarah
    'dez':     'TX3LPaxmHKxFdv7VOQHJ',   # Liam
    'daniels': 'cjVigY5qzO86Huf0OWal',   # Eric
    'wayman':  'iP95p4xoKVk53GoZ742B',   # Chris
    'mendoza': 'pNInz6obpgDQGcFmaJgB',   # Adam
    # Chapter 2
    'miller':  'nPczCjzI2devNBz1zQrb',   # Brian: weary detective
    'ricky':   'yoZ06aMxZJJ28mfd3POQ',   # Sam: raspy, young, scared
    'bartender': 'XrExE9yKIg1WjnnlVkGX', # Matilda: warm, steady bar owner (she runs Peaches)
    # Chapter 3
    'lorraine': 'XrExE9yKIg1WjnnlVkGX',  # Matilda: the bartender, now with a name
    'angela':  '9BWtsMINqrJLrRacOk9x',   # Aria: low, husky, never quite telling the truth
    'silk':    'onwK4e9ZLuTAKqWW03F9',   # Daniel: smooth, quiet, polite
    'deacon':  'JBFqnCBsd6RMkjVDRZzb',   # George: deep, slow
    'operator': 'SAz9YHcvj6GT2YYXdXww',  # River: the answering service recording
    # Chapter 5
    'diane':   'Xb7hH8MSUJpSbSDYk0k2',   # Alice: clear, warm, no-nonsense (a schoolteacher)
    'voss':    'pqHfZKP75CvOlQylNhV4',   # Bill: older, smooth (Sunny is not in Chapter 5)
    'anchor':  'FGY2WhTYpPnrIDTdsKH5',   # Laura: the Channel 12 anchor
    # Chapter 6 (Cartagena)
    'ortega':  'zcAOhNBS3c14rBihAFp1',   # Giovanni: warm, accented, a smile in every line
    'ines':    'pFZP5JQG7iQjIQuC4Bku',   # Lily: older, quick, sharp, warm underneath
    'tomas':   '2EiwWnXFnvU5JabPnv8n',   # Clyde: a ruined rasp (Tomás has only a few lines)
    'fisherman': 'N2lVS1w4EtoT3dr4eOWO', # Callum: one line on the docks (Pruitt is not in Chapter 6)
}
SPEECH = {'stability': 0.45, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True}
THOUGHT = {'stability': 0.6, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True}   # calmer inner voice


def arg(name):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else None


def load_lines():
    with open(SCRIPT, encoding='utf-8-sig') as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        r['who'] = r['Line ID'].split('-')[0]
    return rows


ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = {2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty'}


def say_clock(m):
    """'9:05 PM' -> 'nine oh five P.M.' (the voices stumble over digits with colons, worst at the start of a line)."""
    hh, mm, ampm = int(m.group(1)), int(m.group(2)), m.group(3)
    words = ONES[hh] if hh < 20 else 'twenty ' + ONES[hh - 20]
    if mm == 0:
        words += " o'clock" if not ampm else ''
    elif mm < 10:
        words += ' oh ' + ONES[mm]
    elif mm < 20:
        words += ' ' + ONES[mm]
    else:
        words += ' ' + TENS[mm // 10] + ('-' + ONES[mm % 10] if mm % 10 else '')
    if ampm:
        words += ' ' + ('P.M.' if ampm.upper().startswith('P') else 'A.M.')
    return words


def speakable(text):
    return re.sub(r'\b(\d{1,2}):(\d{2})(?:\s*([AaPp]\.?[Mm]\.?))?', say_clock, text)


def tts(key, voice_id, text, settings, dst):
    text = speakable(text)
    body = json.dumps({'text': text, 'model_id': MODEL, 'voice_settings': settings}).encode()
    url = f'https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128'
    for attempt in range(5):
        req = urllib.request.Request(url, data=body, method='POST',
                                     headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
        try:
            with urllib.request.urlopen(req, timeout=120) as res:
                data = res.read()
            with open(dst + '.part', 'wb') as f:
                f.write(data)
            os.replace(dst + '.part', dst)
            return
        except urllib.error.HTTPError as e:
            detail = e.read().decode(errors='replace')[:300]
            if e.code in (429, 500, 502, 503) and attempt < 4:
                time.sleep(4 * (attempt + 1))       # busy: wait and try again
                continue
            raise SystemExit(f'ElevenLabs said {e.code} for {os.path.basename(dst)}: {detail}')
        except urllib.error.URLError as e:
            if attempt < 4:
                time.sleep(4 * (attempt + 1))
                continue
            raise SystemExit(f'Could not reach ElevenLabs: {e.reason}')


def main():
    rows = load_lines()
    only = set((arg('--only') or '').split(',')) - {''}
    redo = set((arg('--redo') or '').split(',')) - {''}
    budget = float(arg('--budget') or 8000)
    test = '--test' in sys.argv

    if test:
        # the shortest real line for each character
        pick = {}
        for r in rows:
            w = r['who']
            if w == 'narr':
                continue
            if w not in pick or len(r['Line to record']) < len(pick[w]['Line to record']):
                if len(r['Line to record']) >= 12:
                    pick[w] = r
        todo = list(pick.values())
    else:
        have = {f[:-4] for f in os.listdir(IN_GAME) if f.endswith('.ogg')} if os.path.isdir(IN_GAME) else set()
        todo = [r for r in rows
                if (not only or r['who'] in only or (r['who'] == 'narr' and 'shame' in only))
                and (r['Line ID'] in redo or r['Line ID'] not in have)]
    os.makedirs(TAKES, exist_ok=True)
    fresh = [r for r in todo if r['Line ID'] in redo or not os.path.exists(os.path.join(TAKES, r['Line ID'] + '.mp3'))]
    chars = sum(len(r['Line to record']) for r in fresh)
    cost = chars * CREDITS_PER_CHAR
    missing_voice = sorted({r['who'] for r in fresh if r['who'] not in VOICES})
    print(f'{len(todo)} lines to place in the game, {len(fresh)} still to generate: {chars} characters, about {cost:.0f} credits on {MODEL}')
    by = {}
    for r in fresh:
        by[r['who']] = by.get(r['who'], 0) + len(r['Line to record'])
    for w, n in sorted(by.items(), key=lambda x: -x[1]):
        print(f'  {w:9s} {n:6d} chars')
    if missing_voice:
        raise SystemExit(f'No voice set for: {", ".join(missing_voice)} (add them to VOICES in this file)')
    if '--plan' in sys.argv:
        return
    if cost > budget:
        raise SystemExit(f'That is more than the --budget of {budget:.0f} credits. Use --only to do a few characters, or raise --budget.')
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key:
        raise SystemExit('ELEVENLABS_API_KEY is not set. Run: setx ELEVENLABS_API_KEY "your-key"  and open a new terminal.')

    for i, r in enumerate(fresh, 1):
        dst = os.path.join(TAKES, r['Line ID'] + '.mp3')
        settings = THOUGHT if r['Direction'] else SPEECH
        print(f'[{i}/{len(fresh)}] {r["Line ID"]}  {r["Line to record"][:60]}')
        tts(key, VOICES[r['who']], r['Line to record'], settings, dst)

    if test:
        print(f'\nTest takes are in {TAKES}. Listen, change any voice in VOICES, then run without --test.')
        return
    # into the game: convert every take that isn't playing yet
    print('\nConverting takes into the game...')
    try:
        subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'convert_audio.py'), '--voice', TAKES], check=True)
    except subprocess.CalledProcessError:
        raise SystemExit('Conversion failed. Install the converter needs with:  pip install soundfile numpy  then run:\n'
                         f'  python tools/convert_audio.py --voice "{TAKES}"')


if __name__ == '__main__':
    main()
