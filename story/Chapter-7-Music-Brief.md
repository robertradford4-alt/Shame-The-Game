# New music to make

These are the places where the game plays a track that was written for somewhere else. Each new track replaces a borrowed one, and installing it is a one-line change in that chapter's `js/caseN/audio.js`. Start with "Must have" and stop wherever you like: anything not made keeps its current track.

## The rules for every track
- **Format:** WAV (or OGG) at 44.1 or 48 kHz, stereo, named exactly as in the tables, e.g. `booth-six.wav`.
- **Room tracks:** 40–80 seconds, made to **loop**. The end flows back into the start with no fade-out and no final hit.
- **Cutscene tracks:** 60–120 seconds. They can have a shape (build, peak, settle), but should still loop cleanly in case a scene runs long.
- **Under dialogue:** almost everything plays while people talk. Keep the middle frequencies light: no lead vocals, and no busy melody fighting the voices.
- **Sound of the series:** 80s Los Angeles detective (synth bass, drum machine, electric piano, sax or guitar as colour), each track with its own instrument or twist.
- **Room sound is separate:** buzzers, dryers, crowds and traffic are already in the ambience files. Leave them out of the music.

## Must have: Chapter 7 rooms (all three installed, December 2026)
| File | Where it plays | Replaces | Mood and instruments | Tempo |
|---|---|---|---|---|
| `booth-six` | Ch7 jail visiting room, Mendoza behind the glass | `interrogation` | Cold and patient. Low synth pad, slow dry drum machine, a muted electric piano figure that keeps circling, one clock-like tick: twenty minutes a visit. Mendoza is in control even in a cell, so not sad. | 70–80 BPM |
| `the-pelican-grill` | The Pelican Grill, Miller's diner (Ch2, 3, 4, 5, 7) | `office-investigation` | Easygoing and worn. Jukebox shuffle: brushed drums, round bass, Wurlitzer or Hammond organ, a lazy sax. Coffee refills and a cop who's seen everything. | 90–100 BPM |
| `the-castle` | Wayman's laundromat and darkroom (Ch5, 7) | `the-hideout` | Quirky and conspiratorial. Bouncy synth bass, clicky drum machine, radio-blip and scanner-like synth accents, a hint of dub echo. Paranoid genius, fun, not scary. | 100–110 BPM |

## Should have: Chapter 7 story moments
| File | Where it plays | Replaces | Mood and instruments | Tempo |
|---|---|---|---|---|
| `the-offer` | Ch7 opening: Silk at LAX, then Voss sliding the $250,000 check across his desk | `mendoza-theme` | Smooth and menacing. Starts like an expensive lounge track (Rhodes, soft sax), then a low synth note creeps in under it when Voss says "how many friends a lawyer makes in thirty years". | 80–90 BPM |
| `one-sentence-too-many` | Ch7 reveal on the roof: Tomás speaks, Voss slips, Shame shows the wire, Miller arrests Voss | `the-exchange` | Tension that turns. Sparse pulses and held strings while Tomás talks, a hard stop for "...You should have hit the rocks", then a confident drum-and-bass groove for the wire and the arrest. Hands off to `happy-ending` at the rail. | 90 → 110 BPM |
| `case-closed-wrong` | Every game over in every chapter (losses all play `mendoza-theme` now) | `mendoza-theme` | Short and deflated. A slow, bluesy descending line on sax or guitar over a fading pad. Not villain music: the feeling of the case slipping away. 30–60 seconds is enough. | 60–70 BPM |

## Nice to have: earlier chapters
| File | Where it plays | Replaces | Mood and instruments | Tempo |
|---|---|---|---|---|
| `the-stairwell` | Ch1 Belcourt service stairwell, where Marcus Bell died | `office-investigation` | Hushed crime scene. Echoing electric piano, a heartbeat-like kick, a distant synth drone. | 70 BPM |
| `security-office` | Ch1 Belcourt security office, tapes and logbooks | `office-investigation` | Procedural and nosy. Ticking hi-hats, a tape-machine wobble on the keys, a curious bass line. | 95 BPM |
| `back-alley` | Ch3 alley behind Peaches | `waymans-spot` | Street-level noir. Wet-sounding reverb, a lonely muted trumpet or sax, slow funk bass. | 80 BPM |
| `cartagena-nights` | Ch6 plaza and docks (they share `the-walled-city` with Casa Marisol) | `the-walled-city` | The same world as `the-walled-city` but livelier: cumbia or bolero rhythm on 80s synths, guitar, light percussion. | 95–105 BPM |

## How to deliver
Put the files in a folder shaped like the earlier deliveries and attach it (any subset is fine):

```
Shame-New-Music/
  assets/audio/music/booth-six.wav
  assets/audio/music/the-pelican-grill.wav
  ...
```

WAVs get converted to OGG with `tools/convert_audio.py`. OGGs go straight in.
