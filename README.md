# Shame: Beverly Hills Heat — the complete game, Chapters 1 to 7

**Play it in a browser:** https://robertradford4-alt.github.io/Shame-The-Game/

A first-person, Nancy Drew–style detective game. It runs in any modern browser with no build step and no installs.

- **Chapter 1 (Case 1), "The Rodeo Drive Sighting."** The vertical slice from the design doc.
- **Chapter 2, "The Restaurant Visit."** Two weeks later. Detective Miller, a tossed Malibu beach house, a missing Wayman, a photo of Angela in Tijuana, and Ricky at a waterfront bar called Peaches.
- **Chapter 3, "Cantina El Faro."** The same night. Mendoza's men Silk and Deacon give Shame until Sunday to return "all twelve pieces." Four days, a deadline on the HUD, Wayman's boat at Pier 9, Club Mirage's back door, and a drive to Tijuana to find Angela.
- **Chapter 4, "The Exchange."** Back in Los Angeles, hiding at Wayman's Laundromat. Mendoza has Peaches and wants all twelve stones at Valentin & Co. by Wednesday midnight. Wayman runs the hints and the computer, the wall of string is the board, Silk meets Shame alone at Pier 9, and the finale swaps Angela's paste for the real stones so Miller can arrest Mendoza.
- **Chapter 5, "The Twelfth Stone."** Five days later. Mendoza is in custody, and the twelfth Marisol stone is hidden in Shame's office. Miller needs it by Thursday's hearing; Marcus Bell's widow, Diane, deserves it. The finale is at the Roxbury ballfield.
- **Chapter 6, "The Walled City."** Cartagena. Captain Ortega arrests Angela and plans to fly her to Los Angeles on Voss's paperwork, and a mute man called El Mudo turns out to be her brother Tomás, alive. A torn photograph points to Harlan Voss.
- **Chapter 7, "Closing Argument."** The finale, back in Beverly Hills. Three days until Voss's plane leaves. Shame builds the case, wears a wire under a valet vest, and confronts Voss at his farewell party on the Belcourt roof.

The title screen lists every chapter. Finishing a chapter offers the next one. There is one save slot; starting a chapter replaces it (the game asks first).

## Run it

```powershell
python serve.py
```

Then open http://localhost:8777. (`serve.py` is Python's built-in web server with caching turned off, so edits show up on reload.)

## Publish it

Every push to `main` publishes the game to GitHub Pages: `.github/workflows/pages.yml` runs `tools/build_web.py`, which copies only what players need (`index.html`, `css/`, `js/`, `assets/`, about 150 MB) and leaves out the Blender scenes, scripts, voice takes and tools. One-time setup on github.com: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Free Pages needs a public repository.

To try the build locally, run `python tools/build_web.py` and serve `dist/` (for example `python -m http.server 8780 --directory dist`).

## How to play

- Click things in a scene to look, talk, or go. The cursor changes over anything worth checking.
- **Case file** holds evidence, statements, deductions, and every conversation.
- **Board** (at the office) is where you string two cards together to answer a question.
- **Travel** takes one time block. A day has Morning, Afternoon, Evening and Night. Some people are only around at certain times.
- In interrogations, pick an approach (Charm, Pressure, Bluff) and use **Evidence** to catch a lie. Pressure wears down composure, and at zero they walk out for the day.
- Call Sunny from the office phone with a theory: who, how and why. Each part needs a deduction from the board behind it.
- Watch Heat. At 10, Mendoza's crew catches up with you. Rent ($600) is due on day 7.

Keys: Space/Enter advances dialogue, 1–9 picks an answer, Esc closes windows. Ctrl+Shift+D outlines hotspots (for building scenes).
Progress saves automatically in the browser.

## Where things live

| Path | What it is |
| --- | --- |
| `js/config.js` | Title and every character name. Rename the game here. |
| `js/case1/` | Everything specific to Case 1: clues, scenes and hotspots, dialogue, close-ups, cutscenes, deductions, theory, hints |
| `js/case2/` | Chapter 2, same shape. It starts at the Pelican Grill with $1,540 and no rent due, and ends when Ricky talks |
| `js/case3/` | Chapter 3. Starts at Peaches the night Chapter 2 ends, with $1,500 and a Sunday deadline; ends at Cantina El Faro |
| `js/case4/` | Chapter 4. Starts at Wayman's Laundromat (the `home` scene: each morning starts there) with a Wednesday deadline; ends at Valentin & Co. after hours |
| `js/case5/`, `js/case6/`, `js/case7/` | Chapters 5 to 7, same shape. Scripts are in `story/Chapter-N-Script.md`; art and sound lists in `story/Chapter-N-Sound-and-Art-List.md` |
| `tools/build_web.py` | Builds the playable web version (game files only) into `dist/` |
| `js/cases.js` | The list of chapters. Add a chapter folder and list it here |
| `js/ui/` | The engine: scene view with parallax, dialogue, case file, board, computer, map, theory, cutscenes |
| `js/art/` | Placeholder art (SVG). Each scene is split into back / mid / front layers so Blender renders can replace them one-for-one |
| `js/game.js` | The `g` API that case data uses (give a clue, add heat, travel, etc.) |

A new chapter is a new folder like `js/case2/` with the same shape, listed in `js/cases.js`. A chapter can set `start` (scene, money, heat), `economy` (`rentDay: null` turns rent off), relabel a painted map tag with `tag` on a location, and draw a pin for a place the painted map lacks with `pin: '<colour>'`. `deadline: {day, title, label, lose}` puts a countdown on the HUD and loses the chapter on waking after that day. A scene with `noTravel` blocks the map, and `boardDone` replaces the line the board shows when every question is answered.

## Blender scenes

Rendered scenes are built by scripts in `blender/`. Each script builds the set from scratch, saves a `.blend` you can open and tweak, renders the layers with Cycles, and writes `js/renders/<scene>.js` with the click areas. Objects tagged with a `hotspot` property are projected through the game camera, so the clickable areas always match the render.

```powershell
& "D:\Blender Files\blender.exe" --background --factory-startup --python blender/build_office.py -- --samples 128
```

Add `--preview` for a fast half-size draft (about 20 seconds). The full render is about 95 seconds on the GTX 1660.

Each scene renders a `back` layer (the set) and usually a `front` layer (furniture nearest the camera, with transparency). Characters stand between the two, placed by marks in the Blender scene. Rooms with windows have day and night versions (Morning and Afternoon use day); windowless rooms have one version. `blender/common.py` holds the shared materials, geometry helpers, render passes and click-area export, so a new scene script only describes its set.

| Scene | Script | Versions | Notes |
| --- | --- | --- | --- |
| Office | `build_office.py` | day, night | Peaches between room and desks |
| Belcourt lobby | `build_lobby.py` | day, night | Nico behind the concierge desk; the man by the door at Heat 4+ |
| Valet stand | `build_valet.py` | day, night | Dez behind the podium; rain overlay at night |
| Service stairs | `build_stairwell.py` | one | Daniels; evidence crate in front |
| Security office | `build_security.py` | one | Pruitt beside the desk |
| Room 1114 | `build_room1114.py` | day, night, tossed | The glass is its own overlay and disappears once taken; "tossed" is used in the closing cutscene |
| Valentin & Co. | `build_valentin.py` | day, night | Celeste behind the counter; Rodeo Drive through the storefront |
| Wayman's spot | `build_wayman.py` | one | Wayman seated on a crate; TV and basket in front. Chapter 2 uses it empty |
| The Pelican Grill | `build_grill.py` | day, night | Chapter 2. Miller in the booth across the table; the table and Angela's photo in front |
| Peaches (bar) | `build_peaches.py` | one | Chapter 2. Bartender behind the bar, Ricky at the far end; the bar and stools in front |
| Behind Peaches (alley) | `build_alley.py` | one | Chapter 3. Pay phone, dumpster, the matchbook in a puddle |
| Club Mirage, staff door | `build_mirage.py` | one | Chapter 3. Deacon by the door, linen truck, delivery ledger |
| Pier 9 | `build_pier.py` | one | Chapter 3. The *Lucky Static* at slip 9 |
| Cantina El Faro, upstairs | `build_cantina.py` | one | Chapter 3. Angela by the window; the table and her velvet pouch in front |

### Close-ups

`build_closeups.py` builds every clue close-up as its own small tabletop set: the stairwell scuffs, Marcus Bell's belongings, Pruitt's log, the champagne glass, Nico's drawer, the rent notice, Sunny's photo and the 1114 mirror. Each one writes `assets/scenes/cu_<name>/` and `js/renders/cu_<name>.js`, and the click areas come from tagged objects, the same as the rooms. Render one or a few with `--only`:

```powershell
& "D:\Blender Files\blender.exe" --background --factory-startup --python blender/build_closeups.py -- --only glass,log --samples 128
```

The photo on Sunny's desk uses `blender/tex/photo_rodeo.png`, built from the valet render and Angela's walk by `python blender/make_photo_texture.py`. The mirror is rendered clean; the lipstick note is drawn over it in the game so it uses Shame's configured name.

Render everything:

```powershell
foreach ($s in "office","lobby","valet","stairwell","security","room1114","valentin","wayman") { & "D:\Blender Files\blender.exe" --background --factory-startup --python "blender/build_$s.py" -- --samples 128 }
```

## Characters

Painted character art lives in `assets/characters/<who>/`:

| File | Used for |
| --- | --- |
| `stand.webp` | Full body, transparent. Stands on the Blender mark in each scene, dimmed to the room's light, with a contact shadow and a slow idle breath |
| `portrait.webp` | Dialogue, barks and cutscene cards (5:6) |
| `portrait-<mood>.webp` | Expressions: `neutral`, `angry`, `happy`, `surprised`, plus special shots (`getout`, `confess`, `phone`, `performing`, `folded`, `ring`). See below for when each shows |
| `idle-1..4.webp` | Idle loop, played ping-pong in scenes. All frames share one canvas with the feet aligned |
| `walk-1..N.webp` | Side-view walk cycle for cutscenes |
| `scene.webp` | A full-frame 16:9 shot used as a cutscene panel (Mendoza's game-over) |

Which face shows in dialogue (`js/ui/dialogue.js`, `moodFor`):

1. A mood written on the line: `['pruitt', 'Get out.', 'angry']`.
2. Their reaction to Shame's last move, for one line: Pressure → `angry`, Charm → `happy`, Bluff or the right evidence → `surprised`, storming out → their cornered face.
3. How it's going: at 40% composure or less they show their cornered face (Pruitt `getout`, Nico `confess`, everyone else `angry`). Nico keeps `confess` after he cracks.
4. Otherwise their default portrait (Sunny's is the phone shot).

After adding or changing files, regenerate the list the game reads (`js/art/characters.js`). This needs Pillow (`pip install pillow`):

```powershell
python tools/character_assets.py .
```

Anyone without art falls back to the drawn figure. `js/art/sprites.js` holds the casting (`CAST`, e.g. swap `nico: 'nico-alt'` to use the other concierge) and placement tweaks (`PLACE`).

## Sound

Music, room ambience and stingers live in `assets/audio/` as OGG. `js/case1/audio.js` says which music and ambience play in each room (day and night) and during each cutscene. A cutscene panel can switch themes with `music: 'angela-theme'`.

Music is chosen by priority: cutscene theme, then interrogation (any conversation with a composure meter), then the deduction board, then the High Heat cue (Heat 6 or more), then the room's music, then the title theme. Changes crossfade, and room sound dips during cutscenes. Stingers play on a clue found, a correct deduction, a wrong call, case solved and game over, and the music dips under them. Players set master, music, room sound and effects volume from the HUD's **Sound** button. The settings are saved in the browser.

To convert new WAV deliveries, run the converter. It needs `pip install soundfile numpy`. Loops get a short crossfade folded in so they repeat without a click.

```powershell
python tools/convert_audio.py "H:\[AetheriaCreative- Body Objects-Custom\Robert Aka Robbstarr"
```

## Voice acting

`node tools/voice_script.mjs` writes the recording script to `voice/Case-1/` (`node tools/voice_script.mjs 2` writes Chapter 2's to `voice/Case-2/`): `all-lines.csv`, one sheet per actor (`shame.csv`, `peaches.csv`, ...) and a `README.md` with delivery specs for the actors. Every spoken line is in it: dialogue, the choices Shame says, his remarks when you click things, close-up captions and cutscene lines. Narration goes to Shame's actor.

Each line's ID comes from its speaker and text (see `js/voice-id.js`). Change a line's words and it gets a new ID, so re-run the script after edits and re-record just the changed lines. Character names are spoken in the recordings, so settle names before recording.

Actors deliver WAVs named by line ID (`pruitt-0nxm7jg.wav`). Convert them with:

```powershell
python tools/convert_audio.py --voice "path\to\the\wavs"
```

That trims each line, evens out loudness across actors, writes `assets/audio/voice/<id>.ogg` and lists the files in `js/voice/manifest.js`. The game plays a line's recording when it comes up, dips the music under it and stops it when the player clicks on. Lines with no recording stay text-only, so voices can arrive a few at a time. The **Voices** slider is in the Sound panel. In the browser console, `shameDebug.voice.unrecorded()` lists the lines you've heard this session that still have no recording.

To make a temporary voice track with ElevenLabs instead, `tools/elevenlabs_voice.py` voices the whole script on Flash v2.5. Each character's voice is set in `VOICES` at the top of the file, and the key is read from the `ELEVENLABS_API_KEY` environment variable. `--plan` shows the credit cost without spending anything, and `--test` makes one short line per character. A plain run makes everything still missing and converts it into the game. Takes are kept in `voice/Case-1/takes/`, so re-running never pays twice. Add `--case 2` or `--case 3` for the later chapters (each new character has a voice in `VOICES`).

## Status

- **Complete.** All seven chapters are playable from the title menu, and finishing one offers the next. There is one save slot.
- **Art.** Every location, map, character and cutscene panel is painted or rendered, and each chapter has its own title screen.
- **Voice.** Every line in all seven chapters is voiced with ElevenLabs.
- **Sound.** Every room and story moment has music written for it (a few rooms share a chapter theme), and all music is leveled to the same loudness (-22.5 dBFS RMS). Room sound and effects are in `assets/audio/`.
- **Peaches' computer** runs searches but has no minigame.

## Tech notes vs. the design doc

The doc planned TypeScript + Vite + PixiJS + Ink. This slice uses plain JavaScript modules (with JSDoc type checks), DOM/SVG layers, and a small built-in dialogue format instead. That means no build tools, and the folder path's square brackets don't trip up a bundler.
The case data is plain objects, so moving to TypeScript, PixiJS, or Ink later is a contained change.
