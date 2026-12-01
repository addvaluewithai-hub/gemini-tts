---
name: earth-report-short
description: Produce a finished, publish-ready YouTube Short (9:16, under 60 s) for the Earth Report / تقرير الأرض channels, end to end — a funny and useful script in Peek's voice, directed voice takes on the Vertex voice factory, drawn characters that act, code-animated scenes timed to every word, synthesised sound, burned-in captions, render, review passes, delivery. Use this skill whenever someone asks for a new Earth Report Short or "a short like the bleach one", a new topic for Agent Peek, an English or other-language version of a Short, a re-cut or fix of an existing Short (voice, hands, captions, ending), or anything that touches video/shorts-v2a/, even if they only say "make a video about X for the channel".
---

# Earth Report Short

This skill makes one Short the way the bleach Short was made — the one the channel owner called the bar
("الإيد بقت عظمة.. تحفة يا فنان"). It is a full production: you write, direct, draw, animate, mix, render, check and
deliver. The worked example is attached in `example/` (read its README first) and its code is the engine you build
on: `video/shorts-v2a/`.

Expect it to take a long session. Quality comes from many small, checked decisions, not from one clever prompt, so
work in passes and look at your own frames.

## What "good" means here (the owner's own words, over several rounds)

- The first try failed because: flat characters with no expression, pictures that sit still under long lines, a
  host who stands and talks, a script with no humour, and a monotone voice that does not react to the picture.
- The bar he named is **Kurzgesagt**: flat geometric shapes, a small bold palette, rounded forms, soft gradients,
  layered backgrounds, something always alive, characters that act, motion with easing and overshoot.
- Things he then asked for, all now standard (details in `references/lessons.md`):
  hands that move like hands (curved one-piece arms swinging in arcs), a neck that does not look detached, sound
  effects well under the voice, an opening that speaks to the viewer about their own life, no sign-off line, an
  ending that asks a question for the comments (spoken and written), and the spoken words captioned on screen.
- **Peek is not to be changed.** He is the channel's existing rig (`video/characters/peek3d.js`, face `pear`).
  Only his acting is yours to direct.

## The pipeline

Work in this order. Each step has a reference file — read it when you reach that step, not before.

| # | Step | Output | Read |
|---|---|---|---|
| 1 | Requirements: topic, audience, the one thing the viewer must remember, the facts and their sources | notes in `PROGRESS.md` | this file |
| 2 | Script: hook, real jokes, the rule in one plain line, a closing question | `script.md` | `references/script.md` |
| 3 | Voice: one directed turn per line, two directions, measured, best take per line cut into one track | `voice/` + cut track + `timeline.json` | `references/voice.md` |
| 4 | Storyboard: one row per scene, every action tied to a spoken word | `storyboard.md` | `references/picture.md` |
| 5 | Design and build: palette, sets, characters, props, scenes, transitions, captions | a scene module in `video/shorts-v2a/` | `references/picture.md` |
| 6 | Sound: effects on the same word cues, a light music bed, mix to −15 LUFS | `sound_<topic>.py`, mix | `references/sound.md` |
| 7 | Render, then check like a stranger; fix; render again (at least two full passes) | contact sheets, bursts | `references/review.md` |
| 8 | Deliver: R2, git, and (only with the owner's go-ahead) YouTube | keys, links, report | `references/publish.md` |

Write the voice before the storyboard is final: the picture is timed to the real word times of the cut voice track,
so the voice is the clock. Draft the storyboard alongside the script, then pin it to the word times.

A different language or audience (for example the English channel)? Read `references/adapting.md` as well.

## Where things live

- Engine and example code: `video/shorts-v2a/` (see `references/picture.md` for the file-by-file map).
  `bleach.js` is the Arabic example's scene module; `bleach_en.js` is the English adaptation. Start a new Short by
  copying the one closest to your language, then replace its scenes. Do not edit `bleach.js` or `bleach_en.js` for a
  new Short — they render films that are already published.
- Example package: `example/` in this skill (copy of `episodes/techforbadguys/shorts-lab/v2-bleach-a/`, plus
  frames and a small preview video). The English package is `episodes/techforbadguys/shorts-lab/v2-bleach-a-en/`.
- Your work folder: `episodes/techforbadguys/shorts-lab/<short-key>/` with `script.md`, `storyboard.md`,
  `design-spec.md`, `transcript.md`, `<key>.<lang>.srt`, `PROGRESS.md`, `voice/`, and later `youtube/`.
- Scratch (renders, wavs, frames): your session's scratchpad. Media does not go into git
  (`.gitignore` excludes `episodes/**/*.mp4` and `*.wav`).
- `episodes/techforbadguys/HANDBOOK.md` is the older guide for 7–10 minute episodes. Its show bible is still useful
  background; its voice route (gemini-tts's own `tts.yml`) is **not** allowed for Shorts — see below.

## Rules that are not yours to bend

These come from the owner. If a step seems to need breaking one, stop and ask rather than work around it.

1. **Voice is made on Vertex only** (`addvaluewithai-hub/vertex_ai`, workflow `tts.yml`). Never the API-key factory
   in this repo. Voice `Puck` is Peek's voice; keep it. (How: `references/voice.md`.)
2. **Peek's design is never changed.** Act him; do not redraw him.
3. **Facts only from sources you can cite**, listed in `script.md`. Nothing on screen or in the voice that a source
   does not support. No brand names in words or pictures. For health and safety topics: no treatment advice beyond
   what the source says to do, and the comedy never makes the danger sound small.
4. **Nothing goes public without the owner.** Uploading, changing the privacy of any video, and writing comments as
   the channel each need his explicit go-ahead in the conversation (for a comment: for that text). Uploading to the
   R2 bucket and pushing to your branch are fine.
5. **Never print or commit secrets** (YouTube tokens live in `~/.config/yt-upload/`, keys in the environment).

## The shape that works (keep it unless the topic truly needs another)

About 45–60 s, 12–13 spoken lines, 110–130 words in Arabic (English runs a little longer for the same time):

1. **Hook, first sentence, about the viewer's own life**, with something absurd-but-true in it
   («في حمّامكم.. بيتصنّع غاز سام.»), then an instant double-take («لأ.. مش اللي في بالك.»).
2. **The human ritual** told as something grander (cleaning day as a military campaign) — the co-star's scene.
3. **A rule of three** where the third item is absurd.
4. **The turn**: the comedy stops and the real mechanism is shown plainly.
5. **Consequences**, then a misplaced pride or a human misreading — comedy returns, the danger stays real.
6. **Peek's one loud moment** — the only time he breaks his deadpan.
7. **The rule**: one plain line, read like an order, written on screen word by word as it is said.
8. **What to do** (if it happens / instead), plainly.
9. **The payoff** — a specific, fond, local joke (the toilet watched "as if it got into medical school").
10. **Callback** to the hook.
11. **The question for the comments**, spoken and written, answerable in one word or number, ending the film.
12. A ~2 s end card: EARTH REPORT, the bell, the question still showing.

Peek gets full-screen moments (the hook, the alarm, the callback and question); the rest of the frame belongs to
the scenes and the co-star.

## Before you call it done

- Two full render passes at least, each followed by a contact sheet and motion bursts that you actually look at
  (`references/review.md` has the checklist and the faults we kept finding).
- A per-line voice measurement table in `PROGRESS.md` showing contrast across lines (the example: line pitch
  medians 99–261 Hz, 16.8 semitones; pace 1.7–4.9 words/s). A flat contour is a failed take.
- 1080×1920, 30 fps, ≤ 60 s including the end card, about −15 LUFS integrated, true peak ≤ −1 dBFS.
- Frame one already shows the hook (no fade from black, no logo).
- Everything committed and pushed to your branch; the R2 keys and an honest report of what is still weak.
- You cannot hear. Say so in the report and ask for one listen; never claim the audio is good by ear.
