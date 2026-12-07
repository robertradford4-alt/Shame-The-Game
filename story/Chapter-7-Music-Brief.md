# Chapter 7 music brief: three new room tracks

Three Chapter 7 rooms play music that was written for somewhere else. This brief covers a new track for each. Once they arrive, installing them is a one-line change per room in `js/case7/audio.js`.

| Room | Plays now | Why it needs its own |
|---|---|---|
| Men's Central Jail, visiting room | `interrogation` (the Chapter 1 questioning cue) | The only brand-new room in the chapter that's still on an old track |
| The Pelican Grill | `office-investigation` (the office theme) | The Grill has borrowed the office theme ever since Chapter 2 |
| Wayman's laundromat, "the Castle" | `the-hideout` (the Chapter 4 hideout cue) | That cue belongs to hiding Angela in Chapter 4, not to Wayman's darkroom |

## The rules for every track
- **Format:** WAV (or OGG) at 44.1 or 48 kHz, stereo. Named exactly as below, e.g. `booth-six.wav`.
- **Length:** 40–80 seconds, made to **loop**. The end should flow back into the start with no fade-out and no final hit. The game folds a short crossfade into the loop point.
- **Under dialogue:** these play while people talk, so keep the middle frequencies light. No lead vocals, and no melody that fights the voices.
- **Sound of the series:** the same world as the existing cues: an 80s Los Angeles detective feel (synth bass, drum machine, electric piano, sax or guitar as colour), each with its own instrument or twist.
- **Room sound is separate:** buzzers, dryers and diner noise are already in the ambience files. Leave them out of the music.

## The three tracks

| File | Where it plays | Mood and instruments | Tempo |
|---|---|---|---|
| `booth-six` | The jail visiting room, talking to Mendoza through the glass | Cold and patient. A low synth pad, a slow, dry drum machine, a muted electric piano figure that keeps circling. One clock-like tick or rimshot keeps time: twenty minutes a visit, and the clock is running. Mendoza is in control even in a cell, so it shouldn't sound sad. | Slow, about 70–80 BPM |
| `the-pelican-grill` | The Pelican Grill, Miller's waterfront diner (mornings and afternoons) | Easygoing and a little worn. A jukebox-flavoured shuffle: brushed drums, round bass, Wurlitzer or Hammond organ, a lazy sax line. Coffee refills and a cop who's seen everything. Should sit well behind Miller's grumbling and work in any chapter. | Medium, about 90–100 BPM |
| `the-castle` | Wayman's laundromat and darkroom | Quirky and conspiratorial. Bouncy synth bass, a clicky drum machine, little radio-blip or scanner-like synth accents, a hint of dub echo. Wayman is a paranoid genius with antennas on every flat surface. Fun, not scary. | Medium-up, about 100–110 BPM |

## How to deliver
Put the files in a folder shaped like the earlier deliveries and attach it:

```
Shame-Chapter-7-Room-Music/
  assets/audio/music/booth-six.wav
  assets/audio/music/the-pelican-grill.wav
  assets/audio/music/the-castle.wav
```

WAVs get converted to OGG with `tools/convert_audio.py`. OGGs go straight in.
