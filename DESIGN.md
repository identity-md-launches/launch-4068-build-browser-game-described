# Happy Little Trees: design

What is built now, for whoever works on it next. The game is finished: world, play, look and sound.

## Overview

A calm day of painting beside Bob Ross in a log cabin, for players who want a few quiet minutes. A day lasts
six or eight minutes. The player stands
at an easel in front of a big window. Every dab on the canvas also grows in the valley outside, at the matching
place. Nothing can be failed: health is always 1, an idle day ends by itself, and every ending is a win.

- The world is the interface. Paints, brushes, water jar, squirrel, logs and the wall frame are objects to look at
  and use, not menu entries.
- Text over the world is short: one objective, one prompt under the aiming ring, one card for the brush in hand, the
  five aims, one caption at a time.
- Warm wood inside, cooler air outside. The light moves from morning to sunset over the day.

### How the day fits together

| Do this | It gives | Which feeds |
| --- | --- | --- |
| Dab on the canvas | The same thing in the valley; six trees bring deer down to the lake | Wildflowers you painted can be picked for petals |
| Pick petals (porch, meadow, your own flowers, gifts from the squirrel) and grind them | A new paint in a dish | Things painted with it draw butterflies by day and fireflies at dusk |
| Pick up acorns | One to feed the squirrel, or one to plant | The squirrel brings petals; a planted oak shows on the canvas, grows faster in rain and drops more acorns |
| Put a log on the fire | A warm kettle | Tea for Bob Ross, who then adds a friend tree to your canvas |

- The clock runs from 7:00 am to 7:00 pm. Rain comes just after midday (a snow flurry on the White hills), then a
  rainbow, golden hour and sunset. The day closes with 14 seconds of the valley at dusk and the picture on the wall.
- The five aims are in `AIMS` in `src/game/hours.ts`. All are optional and a missed one is never mentioned.
- The picture can be hung early only after five minutes, so no day is shorter than that.

Two layers draw text. The platform kit (`src/platform`, protected) owns the title, pause, settings, controls and end
screens and the HUD frame. The game (`src/game`) owns the 3D world and the canvas overlay in `src/game/overlay.ts`.

### Install, preview, rebuild

`npm install`, then `npm run dev` to preview or `npm run build` to check the source and write `dist/`; see `README.md`.
`dist/` holds a finished build with relative asset addresses, so it can be served from any folder.

The root `index.html` is a protected template file titled "Game". The title, description, favicon and Open Graph tags
were therefore added to `dist/index.html` after the build, as text and `data:` SVGs. **A rebuild overwrites them:**
copy those tags from the committed `dist/index.html` into the new one.

## Colors

| Token | Value | Job | Source |
| --- | --- | --- | --- |
| `theme.accent` | `#ffc46b` | Daylight bar, objective rule, main touch button edge, dot by the tagline | `src/game/index.ts:1183` |
| `theme.ink` | `#fbf1dc` | HUD text | same line |
| `theme.surface` | `#24170d` | HUD panels | same line |
| `INK` | `#f6ead2` | Text on overlay cards | `src/game/overlay.ts:28` |
| `BACK` | `rgba(33, 22, 14, 0.72)` | Overlay card and prompt background | `src/game/overlay.ts:29` |
| `GOLD` | `#ffc46b` | Hold ring, tick and row edge of an aim just met | `src/game/overlay.ts:31` |
| `DISHES` | 3 petal paints | Paint ground from petals; `PAINTS` is both lists together | `src/game/colours.ts` |
| `PIGMENTS` | 8 named paints | Paint on the palette, on the canvas and in the valley | `src/game/colours.ts:8` |
| `--t-bg`, `--t-panel`, `--t-card`, `--t-line`, `--t-ink`, `--t-mute` | `#ecebe7` `#f3f2ee` `#f8f7f4` `#dcdad4` `#232220` `#6b6862` | The kit's screens (protected) | `src/platform/shell.css` |

Paint mixes by taking light away (`BrushLoad` in `src/game/colours.ts`), so blue and yellow make green. World colours
change with the time of day in `setDay` in `src/game/daylight.ts` and with the season in `SEASONS` in `src/game/land.ts`.

Contrast, calculated from the declared values with the alpha blended over the background named:

| Pair | Ratio |
| --- | --- |
| `INK` on `BACK` over pure white (the worst case) | 5.9:1 |
| `INK` on a highlighted aim, over pure white | 4.6:1 |
| `GOLD` tick on `BACK` over pure white (a shape, needs 3:1) | 4.5:1 |
| `--t-ink` on the kit panel | 12.5:1 |
| `--t-mute` on the kit panel | 4.4:1 |

## Typography

| Role | Face and size | Source |
| --- | --- | --- |
| Brush name | system sans 600, 16px (15px on phones) | `drawOverlay` in `src/game/overlay.ts` |
| What the brush paints | system sans 400, 14px | same |
| Aim list and aim chips | system sans 14px; title and counts 600, names 400, chips 500 | `aimList`, `aimChips` in `src/game/overlay.ts` |
| News of an aim met | system sans 600, 16px | `drawOverlay` |
| Prompt under the ring | system sans 500, 16px (15px on phones), 20px a line | same |
| HUD objective, meters, counters, captions | system sans, uppercase labels (kit) | `src/platform/shell.css` |
| Kit screens | Rubik 400 to 800, embedded in the stylesheet (kit) | `src/platform/shell.css` |

A prompt wider than the free room breaks into two lines instead of being cut. Sentence case is used for all of the
game's own words; the kit sets its HUD labels in capitals.

## Layout

The kit reports the free area through `kit.hud.layout()`, and the overlay is placed only inside it.

| Shape | When | Overlay |
| --- | --- | --- |
| wide | everything else | aims as a list at the top left, brush card at the lower left above the daylight bar, 20px margin |
| upright | up to 600px wide, portrait | brush card at the top left under the objective, 12px margin, aim chips under it; prompt may take two lines |
| short | up to 500px high, landscape | brush card at the top left, 12px margin, aim chips beside it |

- The aiming ring stays in the centre. The prompt sits 28px below it, moves above when there is no room, and moves
  aside when it would meet the card.
- Touch buttons are the kit's. Keep the labels in `actions` short: "Next brush" made the block wide enough to cover
  the caption at 390px, so the label is "Brush".
- The time and the aim count are kit counters, so they show as words and numbers in every shape. Logs and tea are
  counted only while carried, to keep the row short on a phone.
- Title options must fit 320px, where three choices have about 200px. This is why the seasons are offered as
  Hills: Green, Gold, White.

## Elevation & Depth

The overlay is flat: tinted translucent cards, no shadows. Depth belongs to the 3D world. Kit screens are light cards
with one large shadow over a blurred view.

| What gives depth | Source | Note |
| --- | --- | --- |
| Sun shadows | `sun` in `src/game/index.ts` | Within 13 m of the cabin, or of the player outdoors. Drawn on every other frame, which halves their cost |
| Ground patches | `Shade` in `src/game/shade.ts` | Soft dark under every tree, cabin, deer and bank stone, at any distance. They turn and stretch with the sun |
| Floor patches | `under` in `src/game/studio.ts` | Under furniture, along the walls, and under the woodpile and bench |
| Light shafts | `Beams` in `src/game/beams.ts` | Lean in through the window with the sun, strongest early and late, gone in rain |
| Haze and sky | `setDay` in `src/game/daylight.ts` | Colour, fog and lamps for each hour |
| Bloom, then `varnish` | `render` in `src/game/index.ts` | Glow on bright things, then slightly darker corners. Skipped at Low quality |

Firelight is pale amber (`0xffc294`) and the window adds a little blue towards night. A stronger orange turned the wood
blood red under the film-like tone mapping.

Every touch is answered by motion and by one small light (`lightUp` in `src/game/index.ts`). A ring on the grass shows
where an acorn will go. Before the glow is added, the `clean` step in `src/game/index.ts` replaces broken or
thousands-of-times-too-bright pixels; without it one such pixel turned the whole view white.

## Shapes

Overlay cards have a 12px radius, prompts 10px, colour swatches and the ring are circles. Kit panels use 24px (20px
upright, 18px short) and pill buttons. World objects are rounded or hand-cut, never sharp boxes.

## Components

| Component | Source | Use |
| --- | --- | --- |
| Brush card | `drawOverlay` | Tool, what it paints, colour on the brush; the band round the swatch shows each paint in the mix |
| Aiming ring | `drawOverlay` | Small dot when idle, larger ring when something can be used, filled with the brush colour over the canvas |
| Prompt | `drawOverlay` | One short sentence that starts with what can be done |
| Hold ring | `drawOverlay` | Fills while Use is held, for example to hang the picture early |
| Aim list, aim chips | `aimList`, `aimChips` | The five aims with counts: open circle, then a tick |
| Aim news | `drawOverlay` | A pill above the ring for a moment when an aim is met |
| Painting | `Painting` in `src/game/painting.ts` | Draws a picture from a list of things; also `encode` and `decode` for saving |
| Valley growth | `Growth` in `src/game/growth.ts` | The same list of things, in 3D; limits per kind in `MOST` |
| The day | `src/game/hours.ts` | Clock, parts of the day, weather times, day lengths, aims |
| Petals and grinding | `Forage` in `src/game/forage.ts` | Nine beds, the bowl and three dishes |
| Kettle, thing in the left hand | `Kettle`, `Pocket` in `src/game/kettle.ts` | The kettle warms only while the fire is lit |
| Wind | `swaying` in `src/game/build.ts` | Bends grass and wildflowers; harder in rain, gentler with reduced motion |
| Rain | `Shower` in `src/game/weather.ts` | Streaks outside only, never in the cabin |
| Animals | `src/game/wildlife.ts` | Deer, ducks, butterflies, fireflies |
| Tools | `TOOLS` in `src/game/tools.ts` | Fan brush, round brush, palette knife, liner brush, two-inch brush |
| Surfaces | `src/game/textures.ts` | Every wood, cloth, stone and paint texture, made in code |
| Bob Ross, squirrel | `src/game/bob.ts`, `src/game/squirrel.ts` | Characters; captions are in `src/game/words.ts` and are original lines, not quotations |

Position on the canvas and place in the valley are tied together by `VIEW` and `placeThing` in `src/game/land.ts`.
Change them only together with the window in `src/game/studio.ts`.

### Sound

Everything is made in `src/game/audio.ts` and meets in one compressor before `kit.audio.out`.

| Layer | What it does |
| --- | --- |
| Music | Four chords of 9.6 s, a picked figure (`PICKING`), and a tune (`VERSES`) written for this game that plays, rests and returns changed. A quiet held chord swells under it and thins in rain |
| Place | Wind, birds, ducks, owl, crickets, rain on the roof or in the open. Fire, kettle and lake are heard from the side they are on |
| Answers | One sound for each thing the player does; notes are taken from the chord that is sounding |

Keep the held chord quiet. At its first level it covered the rain and the fire.

Reduced motion (`kit.reducedMotion`) removes walking bob, camera sway and the drift of the title and closing views,
and cuts the particle bursts.

## Do's and Don'ts

- Do place new overlay pieces inside `kit.hud.layout().free`, with `INK` on `BACK`.
- Do add a new paintable thing in this order: a kind in `land.ts`, its strokes in `painting.ts`, its model in
  `growth.ts`, its tool in `tools.ts`, its captions in `words.ts`.
- Do give every state a word or a shape as well as a colour.
- Don't add a way to lose, a countdown warning or a scolding line.
- Don't add asset files, loaders or dependencies; everything is generated in code.

## Better Interface review

Scope: the title, playing HUD (wide, upright, short) and end screens. The overlay's own code did not change in this
stage, so its colours and sizes above still hold.

| Domain | Coverage | Not performed |
| --- | --- | --- |
| Accessibility | Checked: Play by keyboard, focus ring on Play, target sizes (probe), Escape to pause, a day with reduced motion | Screen reader, browser 200% zoom, physical devices |
| Layout | Checked at 390x844, 844x390 and 1280x720 in nine states each (title, start, painting, a prompt, holding, after holding, fade, end); probe at 320, 390 and 1440 | Other sizes |
| Writing | Checked: title, tagline and briefing (cut to three sentences) and the new wording | None |
| Typography | Checked on screen | macOS and iOS rendering |
| Colors | Declared pairs unchanged since they were calculated (above) | HUD text drawn straight over the moving 3D view |
| UI | Checked on screen: cards, chips, ring, hold ring, buttons, end panel; no themes exist | Slow-motion replay |

Found in this stage:

| Severity | Finding | Fix | Recheck |
| --- | --- | --- | --- |
| MEDIUM | On the title screen the panel hid most of the window, so the valley was hardly seen | Camera moved back and turned (`src/game/index.ts:1143`) | Window, both easels and Bob Ross show at 1280x720 |
| MEDIUM | A held chord covered the weather: rain, lake and fire measured the same loudness | Chord lowered, weather raised (`src/game/audio.ts:190`) | The five places measured now differ |
| MEDIUM | Trees and cabins beyond 13 m had nothing under them and seemed to float | Ground patches (`src/game/shade.ts:36`) | Seen from the window and from above |
| LOW | The evening cabin was almost pure red | Paler fire, a little blue from the window (`src/game/studio.ts:182`) | Seen in the closing view |
| LOW | Light shafts left a comb pattern on the sill | They start at its inner edge (`src/game/beams.ts:9`) | Seen at the sill, clean |
| LOW | The first view of the day aimed at the edge of the canvas | Turned towards it (`src/game/index.ts:43`) | Seen at 1280x720 |
| LOW | Kit, protected: muted text on the panel calculates to 4.4:1 at worst, just under 4.5:1 | Reported only | Open |
| LOW | Kit, protected: the page forbids pinch zoom, and the pause button is 38 by 34px | Reported only | Open |
| LOW | Kit, protected: the title panel has both a border and a shadow (design probe) | Reported only | Open |

Still in force from earlier stages: look input is ignored for the first quarter second of a day, because capturing the
mouse could throw the first view to the ceiling (`src/game/index.ts:981`); touch labels stay short so
the buttons clear the caption; and the `clean` step must stay before the bloom (`src/game/index.ts:830`).

## Validation

Checked on Linux with headless Chromium 158 and software rendering. **No frame rate on a real graphics chip was
measured**, so 30 frames a second at 1280x720 is a design target here, not a result.

| Check | Result |
| --- | --- |
| `npm run build` (source check, type check, Vite) | Passed, 29 files |
| `npx tsc --noEmit -p .` | No errors |
| Whole day on touch, 390x844, the production export | 33 of 33 |
| Whole day on touch, 844x390, White hills | 33 of 33 |
| Whole day on keyboard and mouse, 800x560: 6 minutes; 8 minutes on Gold hills | 32 of 32, both |
| Whole day on a controller, 800x560: 6 minutes; 8 minutes on White hills | 32 of 32, both |
| Idle day with reduced motion; pause, resume, quit to title, new day | 6 of 6. Ended by itself as a win after 360 s |
| Phone turned on its side during the closing scene | The view was framed for the new shape |
| Sound, one reading a second in five places | Never silent: lowest level 0.014, highest peak 0.33 of full scale |
| Real clock and drawing, production export | Played, painted and sounded with no page errors and no outside requests (13 frames in 43 s, because every pixel was drawn by the processor) |
| Low quality, 1280x720 | No shadows, bloom or varnish; 384,000 triangles; still readable |
| Design probe (`taste.mjs`) | 15 of 16 checks passed; the failure is the protected title panel listed above |

What a day covers: mixing, washing, all five brushes, a second coat, log and fire, acorns, squirrel, talking, petals,
planting an oak, grinding, petal paint, kettle, tea, the friend tree, sunset, the end screen and Play again.

Cost at High quality: about 360,000 to 490,000 triangles and 120 to 380 draw calls a frame, fewer than before this stage
(540,000 to 610,000 triangles). The game's own code and three.js took about 3 ms a frame on the test machine.

Limits of these checks:

- Whole days used a stepped clock without drawing, because software rendering is slow. All but the production touch day
  ran on a copy of the source with a test hook added for jumping to an hour or a place; the hook is not in `src/game`.
- Keyboard, mouse, touch and controller were all emulated. No physical phone, screen reader or human player was used.
- The sound was measured, not listened to. The balance and the tune deserve a human ear.
- The design probe timed out as supplied, so it ran with the 3D drawing skipped and the page held still. It judged the
  title screen only.

Decisions where the brief's rules met:

- Only `src/game`, this file and `dist/` changed. `README.md` was left alone because the brief also forbids editing
  other files; it already covers install, preview and rebuild.
- If the publisher rebuilds from source, its own page head is used and the added title and tags do not appear. Many
  link previews also ignore a `data:` image, and no image file could be added.
