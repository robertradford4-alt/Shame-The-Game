# Chapter 5, "The Twelfth Stone": art and sound still needed

Chapter 5 is fully playable now, with stand-ins wherever new art or sound is missing. Drop a finished file in at the path shown, and it replaces the stand-in. If a path changes (for example, a PNG instead of WebP), tell Claude and it will update the code.

Scenes are 1600x900 (or 1920x1080, which scales down). Night versions are used for Evening and Night.

## Scenes

| # | What | Where it goes | Stand-in now | Notes |
|---|---|---|---|---|
| 1 | **The Bell house, afternoon** | `assets/scenes/bell/day.webp` | drawn `day.svg` | Living room with a front window looking onto the porch: a bike on its side by the steps, a boy's glove on the railing. Inside: a couch, Legos on the rug, spelling tests on the coffee table, a framed team photo (Marcus with the Roxbury Bulldogs), the front door. Leave room in the middle for Diane to stand. |
| 2 | **The Bell house, evening** | `assets/scenes/bell/night.webp` | drawn `night.svg` | Same room, with a lamp on and the street dark. |
| 3 | **Roxbury Little League field, lights OFF** | `assets/scenes/field/dark.webp` | drawn `dark.svg` | Night. Small ballfield behind an elementary school. The home dugout on the left with a metal locker labeled "M. BELL", a chain-link backstop, bleachers on the right, dark light towers. Leave the dugout front open (Mendoza and Ricky stand there). |
| 4 | **Roxbury field, lights ON** | `assets/scenes/field/lit.webp` | drawn `lit.svg` | Same shot and same camera, with the towers blazing and the grass bright green. |

## Characters

| # | Who | Files | Notes |
|---|---|---|---|
| 5 | **Diane Bell** | `assets/characters/diane/stand.webp`, `portrait.webp`, `portrait-neutral.webp`, `portrait-sad.webp`, `portrait-angry.webp`, `portrait-surprised.webp`, `portrait-happy.webp` | About 39, fourth-grade teacher, cardigan, reading glasses on a chain, tired and sharp. Full body, head to toe. |
| 6 | **Harlan Voss** | `assets/characters/voss/portrait.webp` | Sixties, silver hair, expensive gray suit, a smile like a closing argument. One portrait (on TV). |
| 7 | **Channel 12 anchor** (optional) | `assets/characters/anchor/portrait.webp` | Only shows as a name card right now; a portrait is optional. |
| 8 | **Deacon in a too-small Peaches T-shirt** (nice to have) | `assets/characters/enforcer2/stand-peaches.webp` | Right now he wears his coat. |

After adding character art, run `python tools/character_assets.py .` (Claude does this).

## Cutscene panels (nice to have, 1600x900)

| # | Panel | Where it goes | Stand-in now |
|---|---|---|---|
| 9 | The little TV on the office filing cabinet: Channel 12, the courthouse steps, Mendoza in a cream suit beside a silver-haired lawyer | `assets/scenes/case5/tv-bail.webp` | drawn TV |
| 10 | The same TV, Voss alone on the steps (closing) | `assets/scenes/case5/tv-held.webp` | drawn TV |
| 11 | Mendoza sitting in Shame's chair, Peaches holding a stapler | `assets/scenes/case5/chair.webp` | office render with Mendoza seated |
| 12 | The stone in the strawberry yogurt cup | `assets/scenes/case5/yogurt.webp` | none (dialogue only) |
| 13 | The Hartwell & Lowe claim file, "Daughter: Angela Marisol" circled in red lipstick | `assets/scenes/case5/file.webp` | drawn file |
| 14 | The Cartagena postcard (walled city on the sea, lipstick kiss) | `assets/scenes/case5/postcard.webp` | drawn postcard |
| 15 | Diane in the client chair with a Roxbury Bulldogs cap (closing) | `assets/scenes/case5/cap.webp` | office render with Diane |

## Music (`assets/audio/music/`, .ogg)

| # | Track | Stand-in now | Notes |
|---|---|---|---|
| 16 | `the-twelfth-stone.ogg` | `angela-theme` | Chapter 5 theme for the Bell house: slow and sad, with a little hope in it. Loops. |
| 17 | `lights-on.ogg` | `the-exchange` | Ballfield finale: builds in the dark and lands when the lights come on. |

## Ambience (`assets/audio/ambience/`, .ogg, loops)

| # | File | Stand-in now | Notes |
|---|---|---|---|
| 18 | `bell-house-day.ogg` | `room-1114-day` | Quiet street, sprinklers, a dog two houses down, kids' TV inside. |
| 19 | `bell-house-night.ogg` | `room-1114-night` | Same street at night, crickets, a TV low. |
| 20 | `ballfield-night.ogg` | `alley-night` | Crickets, wind on chain-link, a far-off freeway. |

## Sound effects (`assets/audio/sfx/`, .ogg, short)

| # | File | Stand-in now | Where |
|---|---|---|---|
| 21 | `stadium-lights.ogg` | `door-close` | Deep clunk, then a hum, three times (lights coming on). |
| 22 | `locker-open.ogg` | `dryer-door` | Mendoza opens Marcus's locker. |
| 23 | `fridge-door.ogg` | `dryer-door` | The office fridge, and the stone coming out of the yogurt. |
| 24 | `tv-click.ogg` | none | The office TV clicking on (opening). |

Mendoza's cuffs reuse `handcuffs`.

## Voices

Recorded with ElevenLabs: Diane Bell (Alice), Harlan Voss (Bill; Sunny isn't in this chapter), and the Channel 12 anchor (Laura). Everyone else uses their usual voice. If you want different voices for Diane or Voss, say which and Claude will re-record just their lines.
