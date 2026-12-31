# Happy Little Trees: design

What is built now (stage 2 of 3: the world, the core loop and a whole day), for whoever works on it next.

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
| `theme.accent` | `#ffc46b` | Daylight bar, objective rule, main touch button edge, dot by the tagline | `src/game/index.ts:1143` |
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

The overlay is flat: tinted translucent cards, no shadows. Depth belongs to the 3D world (sun shadows, haze over the
hills, soft bloom above Low quality). Kit screens are light cards with one large shadow over a blurred view.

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
| Rain | `Shower` in `src/game/weather.ts` | Streaks outside only, never in the cabin |
| Animals | `src/game/wildlife.ts` | Deer, ducks, butterflies, fireflies |
| Tools | `TOOLS` in `src/game/tools.ts` | Fan brush, round brush, palette knife, liner brush, two-inch brush |
| Surfaces | `src/game/textures.ts` | Every wood, cloth, stone and paint texture, made in code |
| Bob Ross, squirrel | `src/game/bob.ts`, `src/game/squirrel.ts` | Characters; captions are in `src/game/words.ts` and are original lines, not quotations |

Position on the canvas and place in the valley are tied together by `VIEW` and `placeThing` in `src/game/land.ts`.
Change them only together with the window in `src/game/studio.ts`.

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

Scope: the title, playing HUD (wide, upright, short) and end screens of the production build.

| Domain | Coverage | Not performed |
| --- | --- | --- |
| Accessibility | Checked: focus ring on Play, keyboard Play, target sizes (probe), a reduced-motion day played through | Screen reader, browser 200% zoom, physical devices |
| Layout | Checked at 320x640, 390x844, 844x390, 960x540 and 1280x720 | Other sizes |
| Writing | Checked in source and on screen | None |
| Typography | Checked on screen | macOS and iOS rendering |
| Colors | Declared pairs calculated (above) | HUD text drawn straight over the moving 3D view |
| UI | Checked: cards, aim list, chips, ring, buttons, end panel; no themes exist | Slow-motion replay |

Found in this stage:

| Severity | Finding | Fix | Recheck |
| --- | --- | --- | --- |
| HIGH | Looking down at the meadow could turn the whole view white, because the glow spread one broken pixel | Such pixels take their neighbours' colour before the glow (`src/game/index.ts:808`) | The same view is clear |
| MEDIUM | A second dab on a tree over the water planted another tree instead of a second coat | The lookup also remembers where the brush touched (`nearest` in `src/game/growth.ts`) | Five dabs on one spot make one tree |
| MEDIUM | Planting needed a steep look down, and a corner by the grinding stand could trap the player | Longer reach with a ring on the grass; the gap is closed | Both walked in the day run |
| LOW | The highlight on an aim just met lowered its text to 2.9:1 over a bright view | Paler fill with a gold edge (`src/game/overlay.ts:68`) | Calculated at 4.6:1 |
| LOW | Kit, protected: muted text on the panel calculates to 4.4:1 at worst, just under 4.5:1 | Reported only | Open |
| LOW | Kit, protected: the page forbids pinch zoom, and the pause button is 38 by 34px | Reported only | Open |
| LOW | Kit, protected: the title panel has both a border and a shadow (design probe) | Reported only | Open |

Still in force from stage 1: look input is ignored for the first quarter second of a day, because capturing the mouse
could throw the first view to the ceiling (`src/game/index.ts:941`), and touch labels stay short so the
buttons clear the caption.

## Validation

Checked on Linux with headless Chromium and software rendering, so **no frame rate on a real graphics chip was
measured**. The closing view draws about 549,000 triangles in 244 calls.

| Check | Result |
| --- | --- |
| `npm run build` (source check, type check, Vite) | Passed |
| `npx tsc --noEmit -p .` | No errors |
| Whole 6-minute day played by script, 960x540 | All 23 checks passed: mixing, washing, five brushes, second coat, acorns, squirrel and its gift, petals, grinding, petal paint, log, fire, kettle, tea, friend tree, two oaks planted and grown, hanging the picture. 5 of 5 aims. Hanging early did nothing before five minutes and ended the day after |
| Whole 8-minute day by script, reduced motion | All 20 checks passed, 5 of 5 aims, ended by itself after 474 s |
| Nearly idle day by touch, 390x844 and 320x640 | Ended by itself after 360 s as a win; HUD boxes do not meet and nothing overflows sideways |
| White hills, 8 minutes, touch, 844x390 | Ended after 474 s; snow flurry, oak grown; Play again starts a clean day |
| During every day | Progress never fell, health stayed 1, no page errors. The console shows one three.js notice about the kit's shadow setting |
| Design probe (`taste.mjs`) | 15 of 16 checks passed; the failure is the protected title panel listed above |

Limits of these checks:

- The scripts used a stepped clock and skipped the drawing calls between pictures, because software rendering is slow.
  Input, game code and the page were the real build.
- With that stepped clock some closing pictures showed the old overlay behind the end panel. A log of the calls showed
  the game clearing it on every frame, so this is put down to the test setup. It was not seen in a normally paced browser.
- The design probe timed out as supplied, so it ran with the 3D drawing skipped and frames slowed. It judged the title
  screen only.
- Mouse look used events made by script. Touch was emulated. The controller was checked in stage 1 and not again.
- No physical phone, screen reader or human player was used, so whether the day feels unhurried is a design judgement.

Decisions where the brief's rules met:

- Only `src/game`, this file and `dist/` changed. `README.md` was left alone because the brief also forbids editing
  other files; it already covers install, preview and rebuild.
- If the publisher rebuilds from source, its own page head is used and the added title and tags do not appear. Many
  link previews also ignore a `data:` image, and no image file could be added.
