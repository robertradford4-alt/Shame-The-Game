# Chapter 7, "Closing Argument": art and sound

Chapter 7 is playable and voiced. Two new rooms use drawn SVG stand-ins, the rest reuse painted rooms, and all of the music and room sound is borrowed from earlier chapters. This is the list for a painted and scored pass.

## Scenes (`assets/scenes/<place>/`, 1600x900)
| Place | Status | Needed |
|---|---|---|
| Men's Central Jail, visiting room | Drawn stand-in (`jail/day.svg`, `jail/front.svg`) | One painting: the glass partition, a phone on the wall, a clock, "BOOTH 6". A separate front layer for the glass and counter, so Mendoza sits behind it. |
| The Belcourt roof garden at midnight | Drawn stand-in (`roof/night.svg`) | One night painting: a lit pool, white lanterns, empty quartet chairs, a melting ice lion holding a key, the city below, a service door on the right. |
| Office (tossed) | Reuses `officeTossed` from Chapter 4 | Nothing. |
| Office, Peaches, the Grill, the Bell house, Valentin & Co., the laundromat, the Belcourt lobby | Painted (earlier chapters) | Nothing. |

Map: `assets/ui/map-ch4.webp`. Club Mirage is relabeled "The Bell house", Pier 9 is relabeled "Men's Central Jail", and the Belcourt has a drawn gold pin. A painted Chapter 7 map would add the jail and Belcourt pins and tags.

## Characters
- **Harlan Voss** has a portrait (`characters/voss/portrait.webp`) but no standing figure. On the roof he's a blocky drawn stand-in. He needs a standing pose in a tuxedo, with a champagne glass, and the portrait moods `amused`, `cold`, `angry`, `cornered`.
- Silk uses `enforcer1`, Tomás uses El Mudo, and Deacon uses the Peaches T-shirt. Nothing new is needed.

## Cutscene panels (drawn stand-ins in `js/case7/cutscenes.js`)
| Panel | Shows |
|---|---|
| `lax` | LAX arrivals: Silk at the foot of the escalator with a "MR. SHAME" sign |
| `voss-office` | Voss's glass office at night: moving boxes, an empty desk, the check |
| `roof-arrival` | Voss at the rail, champagne, the last guests leaving |
| `tomas-speaks` | Tomás facing Voss by the pool, Angela behind him |
| `wire` | Shame opening the red valet vest to show the wire |
| `arrest` | Miller and the uniforms coming through the service door |
| `rail` | Tomás and Angela at the rail, the city lights |
| `pelican` | The wooden pelican on Peaches' desk, next to her yogurt |

The roof and office panels use the rooms with figures placed in them, which works until painted panels arrive.

## Music (all borrowed)
- Office: `office-investigation`. Peaches: `peaches-piano`. The Grill: `office-investigation`. The jail: `interrogation`. The Bell house: `the-twelfth-stone`. Valentin: `valentin-and-co`. The laundromat: `the-hideout`. The lobby: `belcourt`. The roof: `mendoza-theme`.
- Cutscenes: `mendoza-theme` (opening and losses), `the-exchange` (the roof), `happy-ending` (from Tomás at the rail through the closing).
- **Wanted:** a Voss theme for the roof (cool, expensive, a jazz quartet that slowly goes wrong), and a closing-credits track for the last chapter.

## Ambience (all borrowed)
`office-day`/`office-night`, `peaches-bar`, `pelican-grill`, `security-office` (the jail), `bell-house-day`/`night`, `valentin-and-co-day`/`night`, `laundromat`, `belcourt-lobby-day`/`night`, `valet-stand-night` (the roof).

**Wanted:** `jail-visiting` (buzzers, a far-off door, phone static) and `roof-night` (wind, a distant city, the pool filter, a champagne glass).

## Sound effects
| Sound | Where it plays |
|---|---|
| `door-close` | The tossed office in the opening, the jail, the service door in the arrest |
| `phone-ring` | Ortega's call and the Malibu call in the closing |

**Wanted:** `wire-tape` (tape tearing as the vest opens), `elevator-ding` (the slow service elevator), `champagne-cork`.

## Voices
Every line is recorded with the existing cast voices: Voss (Bill), Silk (Daniel), Nico (Will), Tomás (Clyde), Diane (Alice), the anchor (Laura), Ortega (Giovanni), plus the regulars.
