# Picture: storyboard, design, characters, motion, text

Read `example/storyboard.md` and `example/design-spec.md`, and look at `example/media/contact-sheet.jpg` and
`example/media/motion-bursts.jpg` (pull more frames from `example/media/preview-540p.mp4` with ffmpeg if you need
them) before you design anything. They are the bar.

## Contents
1. The engine and its files
2. Starting a new scene module
3. Timing every action to a word
4. Characters: Peek, and the co-star
5. Arms and hands (the part the owner singled out)
6. Sets, props, palette, life
7. Transitions
8. Text: the rule, the question, captions
9. Layout and size
10. Thumbnail and end card
11. Commands

## 1. The engine and its files

Every frame is a pure function of time: `frame(t)` returns an SVG string for 1080×1920. `render.cjs` serves the
`video/` folder, opens 4 headless Chromium pages, draws the frames in parallel and pipes them to ffmpeg (about
110 s for a 60 s film). Because any frame can be drawn alone, stills and partial renders are cheap — use them.

`video/shorts-v2a/`:

| File | What it is |
|---|---|
| `kit.js` | Easing and animation helpers: `tw`, `kf`, `pop`, `unpop`, `wob`, `bump`, `on`, `poseAt`, `mix`, `rnd`, `noise`, `T`, `G`, `n2`, `star`, `E` (eases: `io3`, `out3`, `outBack`, `outBounce`, `inBack`, `outElastic`, …) |
| `palette.js` | The palette `C` (night, bathroom teal, gas yellow-green, Peek pink, warm, stop red, clean, the mother's colours) |
| `mom.js` | The co-star rig `mom(p)`, its faces `FACE`, defs `momDefs` (+ `momDefsUS` for the American look) |
| `peekact.js` | `peekAt(t, track, env, opts)`: acts the channel's Peek rig (`video/characters/peek3d.js`, `acting.js`) |
| `props.js` | toilet, four unbranded bottles, the gas cloud (`gasCloud`, goo-filter blobs, optional skull), sparkles, motes, brush, pictograms |
| `sets.js`, `sets_us.js` | layered places: hallway, bathroom, mind's eye, dark stage, alarm, balcony (US: hallway, bathroom, porch), end card |
| `bleach.js` | the Arabic example's scene module (scenes, captions, cut list, thumbnail) |
| `bleach_en.js` + `cues_en.json` | the English adaptation (Arabic cue numbers mapped onto English words) |
| `stage.html` | loads a module (`?m=<name>`), the fonts (Anton, Cairo 900), and exposes `window.draw(t)` |
| `render.cjs` | renderer (film or stills) |
| `build_data.py` | `timeline.json` + voice → `data.json` (word times, total length, voice level 60×/s for mouths) |
| `voice_measure.py`, `voice_edit.py` | voice tools (see `voice.md`) |
| `sound.py`, `sound_en.py` | sound for each film (see `sound.md`) |
| `test_mom.js`, `test_mom_us.js`, `test_props.js` | sheets that draw every face / prop: render them with `--m test_mom --stills 0.3` |

## 2. Starting a new scene module

Copy the closest module (`bleach.js` for Arabic, `bleach_en.js` for English) to `video/shorts-v2a/<key>.js` and keep
its header: `W`, `LS`, `LE`, `env`, blinks `BL`, captions (`buildCaps`, `captions`, `BIG`), `cam`, `circleClip`,
`faceAt`, the arm path helpers (`SHO`, `polar`, `handPos`, `pt`), `held`, `flash`, `warn`, `xmark`, `plus`.
Replace the scenes (`sHook`, `sWar`, …), the scene boundaries `S` in `setup`, the cut list in `frame`, `RULE`, `ASK`,
`BIG`, and `thumb()`. The module must export `setup(data)` (may be async) and `frame(t)`; `frame(-1)` returns the
thumbnail. New props and sets go in new files or as backward-compatible options — the published films' modules must
keep rendering exactly as they do.

## 3. Timing every action to a word

`W(line, word)` is the start time (s) of word `word` (0-based) of line `line` (1-based) in the cut voice track;
`LS(n)`/`LE(n)` are a line's start and end. Build every action from these, never from typed seconds, so a new take
re-times the whole film:

- the pour lands on the word, the gas blooms on «غاز», the skull forms on «سام», bottles 1-2-3 drop on
  «منظف / اتنين / تلاتة», the brush goes up on «الحرب», the graduation cap lands on «كلية الطب»;
- lead the word slightly (start a move 0.05–0.15 s before it, so the hit lands on it);
- fill the voice's pauses with a visual gag (the embarrassed gas puff hiding during the double-take);
- a new picture or a clear change at least every 3–4 seconds;
- scene boundaries (`S.s2`, `S.s3`, …) sit just before the first word of a scene's line.

## 4. Characters

**Peek** — the channel's rig; never redraw or restyle him. Act him with a track:
```js
peekAt(t, [[t0, { emote, gesture | armL/armR: {x, y}, look, lookY, tilt, mouth, ant, loud, bobY }, easeSeconds], …],
       env, { x, y, s, rot, blinks: BL })
```
Emotes (`video/characters/acting.js`): neutral smug deadpan skeptical surprised grin serious worried eyeroll thinking
laugh wink angry bored sly furious annoyed blank sad proud. Gestures: pockets present presentHigh point count shrug
hips cheer chin facepalm stop wave tv. Arm targets are in rig space (1200 grid, shoulders near y 650). His mouth
follows the voice level; his antennae spring on every change of face. Give him full-screen moments only (the hook,
the one loud reaction, the callback and question): `s` about 1.1 for a full figure, up to 2.1 for a close shout.
Faults we hit: "stop" (both palms out) close up looks like covering his ears; "surprised" with a laugh mouth reads as
laughing during an alarm — use `furious` with an open mouth.

**The co-star** — a drawn person, the same design in every scene, drawn with affection. `mom(p)` draws her with her
feet at the origin; place her with `G(T(x, y, 0, scale), mom({...}))` (scale ~1.1 full figure, ~1.4 close).
Parameters: `face` (blend with `faceAt(t, [[t0, "name" | {…}, ease], …])`, which also adds blinks), `handL`,
`handR` (from `pt`, see below), `tt` (time, for tears and sparkles), `squash`, `lean`, `headX`, `headY`,
`headTilt`, `tails` (scarf or ponytail swing, degrees), `breath`, `chest` (0–1 puffed up), `heldL`/`heldR` (SVG in
the hand) with `overL`/`overR` (draw it over the hand), `backL`/`backR`, `headFront`, `look: "us"` (American look).
Faces: neutral war grin dreamy shock cough burn pain proud sniff worried relief talk moved joy (numbers only, so
any two blend). Coordinates are her own: shoulders at (±122, −492), hands at rest (±205, −235), head centre near
(0, −652). For a different person, make a sibling rig or a new `look` with the same mechanics.

Every character, every scene: blinks, breathing, an idle sway; squash on landings; a small move the other way before
a big one (anticipation); follow-through on loose parts (scarf tails, ponytail, antennae, tassel).

## 5. Arms and hands — the part the owner singled out

The first arms were two stiff capsules with a ball for a hand, sliding on straight lines. The owner called the hands
the only gap; after the fix: «الإيد بقت عظمة.. جامدة». What changed (all in `mom.js` and the `pt` helper):

- **One curved limb**: shoulder to wrist is a single quadratic curve (a "rubber hose" limb) — no hinge to see. The
  elbow is only a control point, bowed softly (never a hairpin, never ruler-straight).
- **The elbow side changes continuously** (outward and a little down), so a pose change straightens and re-bends
  the arm instead of snapping it to the other side.
- **Arcs, not lines**: `pt(side, t, [[t0, [x, y], ease, easing], …])` interpolates the hand in shoulder angle and
  reach, so it swings like a real arm.
- **Overshoot and settle** at the end of each move; **wrist drag** (`drag`, returned by `pt`) turns the hand
  against the motion; **one hand a frame behind the other** so they never move as one; **the shoulder lifts** when a
  hand goes up or out; a small **idle sway** when nothing happens.
- **Hands are hands**: a mitt with a thumb, or a fist when it holds something (brush, rag, phone, bucket).
- Sleeve and glove are drawn along the same curve (`pathLength` dash segments), so cuffs follow the bend.

The neck: a stick of skin under the head looked "detached" to the owner. The head now sits on a scoop neckline with
skin and a chin shadow inside it. Do the same for any new character: the head meets a collar, not a peg.

## 6. Sets, props, palette, life

- Flat geometric shapes, rounded corners, no outlines, soft gradients, a small bold palette, two or three depth
  layers per set (wall pattern, furniture, light, a foreground element).
- One colour means one thing: the yellow-green is the danger (the gas) and appears nowhere else.
- Something is always alive: gas blobs breathing, drifting motes, a swinging lamp and charm, a pulsing heater light,
  laundry in the wind, clouds, blinking.
- Draw local life with affection: the blue-eye charm, the wall water heater, the tiled frieze, the balcony with
  laundry and satellite dishes (Arabic); family photos, subway tile, a medicine cabinet, a front porch (US).
- Diagrams (the chemistry, the rule) go on a dark stage under one spotlight, one focus at a time.

## 7. Transitions

Through a shape or a movement, not plain cuts: an iris opening from an object in the frame (the door glass), a
thought bubble that grows from two dots, the bubble popping shut on a star, the gas flooding the frame and clearing
into the next scene, a sheet of water washing a scene away, a whip pan, the sun's glare filling the frame, an iris
closing on the hero object. Keep at most one hard cut, and make it mean something (the cut on Peek's gasp).

## 8. Text

- Fonts: Arabic in Cairo 900 with `direction="rtl"`; Latin and digits in Anton (English captions used Cairo Black's
  Latin). Measure text width in the browser (canvas `measureText`) rather than guessing; keep a line ≤ ~880 px.
- **The rule** is written on screen word by word as it is said (each word fades in on its own `W`), two short rows,
  a red underline on «أبداً» / "Ever", then three crosses stamp the other bottles.
- **The closing question** appears word by word in a speech bubble as it is said, with typing dots, then number
  chips; it stays under EARTH REPORT on the end card.
- **Captions** (most Shorts have them, and many watch muted): the spoken words in groups of one to five, cut at the
  punctuation; a one-word sentence stands alone («وهي؟», «فخورة»); a dangling single word joins the group before it;
  the word being said is yellow, words still to come are dimmed; a dark pill behind; low in the frame (y ≈ 1480) and
  moved where a face or a prop sits there (`captions()` picks y per scene). Words already written large (the rule,
  the question) are not captioned twice — list their word ranges in `BIG`.
- Text on screen must match the words spoken. Symbols and numbers are welcome (1 2 3, +, ✕, ⚠, Cl).

## 9. Layout and size

- Keep anything that matters inside x 60–960, y 200–1560 (the Shorts player covers the top bar, the right-hand
  buttons and the bottom caption).
- No "thumbnail syndrome": the hero object fills 30–45% of the frame width. The first chemistry and rule shots had
  bottles at ~12% of the width; they were scaled up to ~2×.
- One focus per shot; push in with `cam(...)` toward it; slow drifts (2–6%) keep held shots alive.

## 10. Thumbnail and end card

- `frame(-1)` → `thumb()`: no words; a face with a strong expression plus the danger (her streaming eyes, Peek
  shocked, the skull in the gas, a warning sign). Check it at 270 px wide: can you tell what the Short is about?
- End card (~2.2 s): `endCard(t)`, the bell swinging in, EARTH and REPORT popping with overshoot, the question bubble
  held under them. No "full report", no part numbers.

## 11. Commands

```bash
cd video && npm install --no-package-lock --no-audit --no-fund      # fonts, once per container
python3 video/shorts-v2a/build_data.py voice/timeline.json <S>/voice.wav <S>/data.json 2.2
cd video/shorts-v2a
node render.cjs --data <S>/data.json --m <key> --stills 0.05,2.0,9.3 --dir <S>/shots --scale 0.4   # stills
node render.cjs --data <S>/data.json --m <key> --stills -1 --dir <S>/thumb --scale 1               # thumbnail
node render.cjs --data <S>/data.json --m <key> --workers 4 --out <S>/film.mp4                      # the film
```
Write `--stills -1,...` with a space, not `--stills=...`: the flags are read by position, and `--stills=-1` silently
ran a full render instead. Chromium is preinstalled — never run `playwright install`.
