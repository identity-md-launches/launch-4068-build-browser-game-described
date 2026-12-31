# Happy Little Trees: design

What is built now (stage 1 of 3: the world and the core loop), for whoever works on it next.

## Overview

A calm day of painting beside Bob Ross in a log cabin, for players who want five quiet minutes. The player stands
at an easel in front of a big window. Every dab on the canvas also grows in the valley outside, at the matching
place. Nothing can be failed: health is always 1, an idle day ends by itself, and every ending is a win.

- The world is the interface. Paints, brushes, water jar, squirrel, logs and the wall frame are objects to look at
  and use, not menu entries.
- Text over the world is short: one objective, one prompt under the aiming ring, one card for the brush in hand, one
  caption at a time.
- Warm wood inside, cooler air outside. The light moves from morning to sunset over the day.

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
| `theme.accent` | `#ffc46b` | Daylight bar, objective rule, main touch button edge, dot by the tagline | `src/game/index.ts:738` |
| `theme.ink` | `#fbf1dc` | HUD text | same line |
| `theme.surface` | `#24170d` | HUD panels | same line |
| `INK` | `#f6ead2` | Text on overlay cards | `src/game/overlay.ts:21` |
| `BACK` | `rgba(33, 22, 14, 0.72)` | Overlay card and prompt background | `src/game/overlay.ts:22` |
| Hold ring | `#ffc46b` | Progress while something is held | `src/game/overlay.ts:64` |
| `PIGMENTS` | 8 named paints | Paint on the palette, on the canvas and in the valley | `src/game/colours.ts:8` |
| `--t-bg`, `--t-panel`, `--t-card`, `--t-line`, `--t-ink`, `--t-mute` | `#ecebe7` `#f3f2ee` `#f8f7f4` `#dcdad4` `#232220` `#6b6862` | The kit's screens (protected) | `src/platform/shell.css` |

Paint mixes by taking light away (`BrushLoad` in `src/game/colours.ts`), so blue and yellow make green. World colours
change with the time of day in `setDay` in `src/game/daylight.ts` and with the season in `SEASONS` in `src/game/land.ts`.

Contrast, calculated from the declared values with the alpha blended over the background named:

| Pair | Ratio |
| --- | --- |
| `INK` on `BACK` over pure white (the worst case) | 5.9:1 |
| `--t-ink` on the kit panel | 12.5:1 |
| `--t-mute` on the kit panel | 4.4:1 |

## Typography

| Role | Face and size | Source |
| --- | --- | --- |
| Brush name | system sans 600, 16px (15px on phones) | `drawOverlay` in `src/game/overlay.ts` |
| What the brush paints | system sans 400, 14px | same |
| Prompt under the ring | system sans 500, 16px (15px on phones), 20px a line | same |
| HUD objective, meters, counters, captions | system sans, uppercase labels (kit) | `src/platform/shell.css` |
| Kit screens | Rubik 400 to 800, embedded in the stylesheet (kit) | `src/platform/shell.css` |

A prompt wider than the free room breaks into two lines instead of being cut. Sentence case is used for all of the
game's own words; the kit sets its HUD labels in capitals.

## Layout

The kit reports the free area through `kit.hud.layout()`, and the overlay is placed only inside it.

| Shape | When | Overlay |
| --- | --- | --- |
| wide | everything else | brush card at the lower left above the daylight bar, 20px margin |
| upright | up to 600px wide, portrait | brush card at the top left under the objective, 12px margin; prompt may take two lines |
| short | up to 500px high, landscape | brush card at the top left, 12px margin |

- The aiming ring stays in the centre. The prompt sits 28px below it, moves above when there is no room, and moves
  aside when it would meet the card.
- Touch buttons are the kit's. Keep the labels in `actions` short: "Next brush" made the block wide enough to cover
  the caption at 390px, so the label is "Brush".
- Title options must fit 320px, where three choices have about 200px. This is why the seasons are offered as
  Hills: Green, Gold, White.

## Elevation & Depth

The overlay is flat: tinted translucent cards, no shadows. Depth belongs to the 3D world (sun shadows, haze over the
hills, soft bloom above Low quality). Kit screens are light cards with one large shadow over a blurred view.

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
| Painting | `Painting` in `src/game/painting.ts` | Draws a picture from a list of things; also `encode` and `decode` for saving |
| Valley growth | `Growth` in `src/game/growth.ts` | The same list of things, in 3D; limits per kind in `MOST` |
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

Scope: the title, settings, playing HUD (wide, upright, short), pause and end screens of the production build.

| Domain | Coverage | Not performed |
| --- | --- | --- |
| Accessibility | Checked: focus ring seen on the title buttons, keyboard Play, target sizes, reduced-motion paths read in source | Screen reader, browser 200% zoom, physical devices |
| Layout | Checked at 320x640, 390x844, 844x390, 760x460 and 1280x720 | Other sizes |
| Writing | Checked in source and on screen | None |
| Typography | Checked on screen | macOS and iOS rendering |
| Colors | Declared pairs calculated (above) | HUD text drawn straight over the moving 3D view |
| UI | Checked: cards, ring, buttons, pause; no themes exist | Slow-motion replay |

| Severity | Finding | Fix | Recheck |
| --- | --- | --- | --- |
| HIGH | Clicking Play captures the mouse, and the pointer's jump could throw the first view to the ceiling | Look input is ignored for the first quarter second of a day (`src/game/index.ts:600`) | First view level in the desktop run |
| MEDIUM | At 320px the Season choices ran off the panel and cut "Winter" | Shorter choices (`src/game/index.ts:741`) | Row ends at 281px inside a panel ending at 304px |
| MEDIUM | At 390px the touch buttons covered the end of the caption | Shorter label (`src/game/index.ts:739`) | Buttons start at 212px, the caption ends at 200px |
| LOW | Wildflowers looked like dark umbrellas from the path | Petals face the path and are lit from above (`src/game/growth.ts:36`) | Viewed |
| LOW | Kit, protected: muted text on the panel calculates to 4.4:1 at worst, just under 4.5:1 | Reported only | Open |
| LOW | Kit, protected: the page forbids pinch zoom, and the pause button is 38 by 34px | Reported only | Open |

## Validation

Checked on Linux with headless Chromium and software rendering. It draws about two frames a second here, so **no frame
rate on a real graphics chip was measured**. The game's own code took 3 to 9 ms a frame, for about 300,000 triangles.

| Check | Result |
| --- | --- |
| `npm run build` (source check, type check, Vite) | Passed |
| `npx tsc --noEmit -p .` | No errors |
| Real build, mouse and keyboard, 760x460 | Passed: Play, look, dab a tree, change brush, dab a cloud, walk, pause, resume, sound, no console or loading errors |
| Real build, touch, 390x844, 844x390 and 320x640 | The same checks passed |
| Real build, controller, 760x460 | The same checks passed, with a simulated controller |
| Real build, whole idle day at 390x844 | Passed: Play by keyboard, ended by itself after 307 s of game time as a win, end screen shown, Play again starts a new day, no errors |
| Game code with a stand-in kit | Passed: idle day ends as a win after 307 s, progress never falls, health stays 1; 26 dabs grow 26 trees; second coats; all 8 paints; mixing; acorn, squirrel, talk, log and fire; walk to the end of the jetty; hanging the picture early; save text; a clean second day |
| Design probe (`taste.mjs`) | Did not run: it found no browser where it looks for one |

Limits of these checks:

- In the real-build input runs the drawing calls were skipped between pictures, to keep software rendering fast enough.
  Input, game code and the page were the real build.
- The mouse was captured on Play, but captured mouse movement stalled in this browser. Mouse look was checked with
  events made by script, and the rest of the desktop run looked around with the keys.
- Touch and controller were emulated. No physical phone, controller or screen reader was used.
- All of the runs above were made on the committed build. The whole-day run used a sped-up clock and an idle player.
- A 200% text zoom and a painted day's end screen in the real build at desktop width were not looked at.

Decisions where the brief's rules met:

- Only `src/game`, this file and `dist/` changed. `README.md` was left alone because the brief also forbids editing
  other files; it already covers install, preview and rebuild.
- If the publisher rebuilds from source, its own page head is used and the added title and tags do not appear. Many
  link previews also ignore a `data:` image, and no image file could be added.
