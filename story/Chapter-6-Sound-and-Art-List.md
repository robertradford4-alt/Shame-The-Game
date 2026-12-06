# Chapter 6, "The Walled City": art and sound

Chapter 6 is playable now with drawn stand-ins and borrowed sound. Everything below is still wanted. Drop the files in with the names shown, and the stand-ins get swapped out the same way they were for Chapter 5.

## Scenes (1600x900, the same camera as the stand-in)
| What | File | Stand-in now |
|---|---|---|
| Hotel Bóvedas, Room 14, day | `assets/scenes/hotel/day.webp` | `hotel/day.svg` |
| Hotel Bóvedas, Room 14, night | `assets/scenes/hotel/night.webp` | `hotel/night.svg` |
| Casa Marisol courtyard, day | `assets/scenes/casa/day.webp` | `casa/day.svg` |
| Casa Marisol courtyard, moonlight (the opening) | `assets/scenes/casa/night.webp` | `casa/night.svg` |
| Plaza de la Trinidad, day | `assets/scenes/plaza/day.webp` | `plaza/day.svg` |
| Plaza de la Trinidad, evening | `assets/scenes/plaza/night.webp` | `plaza/night.svg` |
| Muelle de los Pegasos (one version) | `assets/scenes/docks/day.webp` | `docks/day.svg` |
| Ortega's office (one version) | `assets/scenes/police/day.webp` | `police/day.svg` |
| San Ignacio walls, sunset | `assets/scenes/walls/evening.webp` | `walls/evening.svg` |
| San Ignacio walls, midnight (the finale) | `assets/scenes/walls/night.webp` | `walls/night.svg` |
| Cartagena map, with pins and tags painted in | `assets/ui/map-ch6.webp` | `map-ch6.svg` (drawn pins) |

Things the hotspots expect to find in each scene (move them in the painting and the rectangles get moved to match):
- **Hotel:** door (left), newspaper on the floor by it, a "LOBBY / INTERNET" sign, a desk with the postcard and the claim file, balcony doors with a man in a straw hat across the street, a black rotary phone on the nightstand, a ceiling fan.
- **Casa Marisol:** front door with police tape (left), the dry fountain, the cistern grate, and three doors off the upper gallery: the study (an empty frame and an open safe), Angela's room, and Tomás's room with a blue tile by the bed.
- **Plaza:** church, kids with a ball, and the juice cart under a striped umbrella with a little wooden bird hanging from it.
- **Docks:** a boat named *Inés*, pelicans on posts, a plank of carved pelicans, dock boys by some crates, and El Mudo's bucket at the end.
- **Police:** portrait of the President, a photo of Ortega with a governor, a statue of the Virgin, a broken air conditioner, a barred hall door marked CALABOZOS.
- **Walls:** the ramp down (left), a cannon slot holding twelve little wooden pelicans, the drop to the sea, the old city behind, a sentry box.

## Characters (`assets/characters/<folder>/`)
| Who | Folder | Files |
|---|---|---|
| Captain Rafael Ortega | `ortega` | `stand.webp`, `portrait.webp`, `portrait-neutral.webp`, `portrait-smiling.webp`, `portrait-angry.webp`, `portrait-surprised.webp`, `portrait-cornered.webp` |
| Doña Inés | `ines` | `stand.webp`, `portrait.webp`, `portrait-warm.webp`, `portrait-sad.webp`, `portrait-sharp.webp`, `portrait-surprised.webp` |
| El Mudo / Tomás | `mudo` | `stand.webp`, `portrait.webp`, `portrait-neutral.webp`, `portrait-wary.webp`, `portrait-sad.webp`, `portrait-speaking.webp` (Tomás uses the same folder) |
| Peaches in her toucan sun hat (nice to have) | `peaches` | `hat.webp` (a pose) |

## Cutscene panels (`assets/scenes/case6/`)
| Panel | File | Where it plays |
|---|---|---|
| Plane window over the lit-up walled city | `plane.webp` | Opening; the "went home" loss |
| The balcony from the postcard, police tape on the door | `balcony.webp` | Opening |
| Angela on the dry fountain, moonlight | `fountain.webp` | Opening |
| Through the cistern grate: Ortega's polished shoes | `grate.webp` | Opening |
| The slate cracked on the stones | `slate.webp` | Finale ("Hola, Rafael.") |
| The flashbulb shot | `flash.webp` | Finale |
| Angela's hands on Tomás's face | `reunion.webp` | Finale |
| El Universal front page: "El fantasma de San Ignacio" | `frontpage.webp` | Closing |
| The torn photo, right half: young Harlan Voss shaking Señor Marisol's hand | `voss-1989.webp` | Closing (the most important panel) |
| The torn photo, left half: Marisol, young Mendoza at the car, young Ortega at the door | `photo-left.webp` | Not used yet (could show when the tile comes off) |

## Music (stand-ins now in brackets)
| File | Where |
|---|---|
| `music/the-walled-city.ogg` | Warm, Caribbean, a little sad: the plaza, the docks, Casa Marisol (now `cantina-el-faro` and `angela-theme`) |
| `music/ortega.ogg` | The police station (now `interrogation`) |
| `music/thirteen-pelicans.ogg` | The wall at night; a quiet build, then it drops to silence when Tomás speaks (now `the-exchange`) |
| A short sting for Voss's phone call | End of the closing |

## Ambience (stand-ins now in brackets)
`hotel-room-day.ogg` / `hotel-room-night.ogg` (ceiling fan, street, a radio) [room-1114] · `casa-marisol.ogg` (birds, dripping water, echo) [service-stairs] · `plaza-day.ogg` / `plaza-evening.ogg` (pigeons, kids, church bells) [valet-stand, cantina] · `docks.ogg` (gulls, water on boats, fishermen) [pier-9] · `police-hq.ogg` (fans, typewriters, a phone that won't stop) [security-office] · `walls-night.ogg` (sea on the rocks, wind) [pier-9].

## Sound effects
| File | Where |
|---|---|
| `plane-landing.ogg` | Opening, first panel |
| `car-doors.ogg` | Ortega's men arriving (now `door-close`) |
| `grate.ogg` | The cistern grate |
| `tile-loose.ogg` | The blue tile coming off |
| `chalk.ogg` | El Mudo writing on his slate |
| `dial-up.ogg` | The lobby computer |
| `slate-crack.ogg` | Tomás drops the slate |
| `flashbulb.ogg` | Julio's camera, two or three pops with a whine between (now `tv-click`) |
| `rotary-ring.ogg` | The hotel phone (now `phone-ring`) |

## Voices
Recorded with stock voices: Ortega (Giovanni), Doña Inés (Lily), Tomás (Clyde), the fisherman (Callum). Everyone else uses their usual voice. El Mudo's slate lines are chalk on screen and are never recorded.
