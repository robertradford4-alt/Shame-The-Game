# Title screens, one per chapter

The title screen shows the art for the chapter in your saved game, or Chapter 1 if there's no save. Hovering a chapter button crossfades to that chapter's art. Moving off the menu fades back. The results and game-over screens show the chapter's art faded behind them.

Any chapter without its own art keeps using the current `assets/ui/title.webp`, so these can arrive one at a time.

## The rules for every title image
- **File:** `assets/ui/title-ch<N>.webp`, at 1672x941 (or 1600x900), the same as `title.webp`.
- **Paint in:** the "SHAME / BEVERLY HILLS HEAT" logo in the same place as the current title, and under it a small plate: **CHAPTER N · NAME**. That plate replaces "CASE 1".
- **Keep it clear:** leave the left side, from about 10% to 45% across and from 46% down to the bottom, dark and quiet. The chapter menu sits there.
- **Shame:** in every image, in the same pose and spot (right side, three-quarter back view, as in the current title), so the set feels like one series. Only the world behind him changes.

## The seven images
| File | Chapter | What's behind Shame |
|---|---|---|
| `title-ch1.webp` | 1 · The Rodeo Drive Sighting | Rodeo Drive at night, the Belcourt hotel lit up, a single diamond glinting on the pavement. (The current `title.webp` can simply become this one, with the plate changed.) |
| `title-ch2.webp` | 2 · The Restaurant Visit | The Mirage restaurant's neon sign, a window booth with two wine glasses, rain on Wilshire. |
| `title-ch3.webp` | 3 · Cantina El Faro | The cantina's lighthouse sign, a red door, the pier fading into fog. |
| `title-ch4.webp` | 4 · The Exchange | Pier 9 at midnight, fog, a briefcase on the boards under one hanging bulb, Peaches' pink matchbook beside it. |
| `title-ch5.webp` | 5 · The Twelfth Stone | The Roxbury Little League field at night, the light towers just switching on, one stone glinting on home plate. |
| `title-ch6.webp` | 6 · The Walled City | Cartagena's walls by moonlight, the San Ignacio sentry box, thirteen wooden pelicans in a row, the Caribbean behind. Shame in his coat even in the heat. |
| `title-ch7.webp` | 7 · Closing Argument | The Belcourt roof at night, lanterns and a lit pool, a melting ice lion, the whole of Beverly Hills below, and a red stone signet ring on the rail. |
