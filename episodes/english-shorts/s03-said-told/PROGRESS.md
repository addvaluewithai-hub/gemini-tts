# PROGRESS — English Shorts s03 said / told

## Script
Approved after two owner notes (see `script.md`): no exception that breaks the rule; the plain version must be true
in the real world (*tell a lie* has no person) → the rule is one-directional and the film says what it leaves out.
Owner also: the simplification does not have to be a new trick; a plain explanation is fine (`../CHANNEL.md`).

## Voice (Vertex, Puck, both takes animated; short English words spelled out in the style)
Takes `englishshorts-s03-a1`, `-c1`. As in s02, the recogniser wrote many stand-alone short English words in Arabic
letters («سيد», «تولد», «مي») while longer phrases came out in English letters; lines were picked where the English
came out in English letters when possible (3–6 from a1; 8, 10, 11 from c1). Needs a human listen.

Cut (`voice/edit.json`): 1–7 a1, 8–11 c1. Voice 76.4 s, film 78.7 s.

| # | Take | Pitch median Hz |
|---|---|---|
| 1 | a1 | 218 |
| 2 | a1 | 216 |
| 3 | a1 | 173 |
| 4 | a1 | 195 |
| 5 | a1 | 212 |
| 6 | a1 | 258 |
| 7 | a1 | 226 |
| 8 | c1 | 161 |
| 9 | c1 | 150 |
| 10 | c1 | 218 |
| 11 | c1 | 198 |
Line medians 150–258 Hz = 9.4 semitones.

## Picture
`video/shorts-v2a/say_tell.js` (new), reusing `words.js`. Passes: stills (the «قالتلي → said me» chips under the
caption → moved; dictionary text enlarged; the "no person" row too small, then clipped → resized; caption over
Peek's face in the alien shot → moved), full render 1 + 40-frame contact sheet, full render 2 + contact sheet.

## Sound
`sound_say_tell.py`: −15.4 LUFS, true peak −1.3 dBFS.

## Still weak
- The recogniser's Arabic-letter transcriptions of short English words (a human should listen).
- The "back to the hook" scene reuses the hook card small; it could be bigger.

## Version 2 (owner's notes on v1: slow/odd voice, lesson-like visuals, no jokes, easy question)
Takes `englishshorts-s03-v2a` (lines 1–7, 9) and `-v2c` (8, 10). v2a's line 10 was heard as "He told me that he…" —
if it really said *told* the question would give the answer away — so line 10 is from v2c (heard "He to me that he").
Pace now 1.5–3.0 words/s; line medians 135–233 Hz (9.4 st). Voice 61.9 s, film 64.2 s; −15.3 LUFS, true peak −1.6 dBFS.
Picture: phone chat, crying dictionary, nightclub bouncer, the hug and the building, the boss's 🤨/👍, coloured quiz
backgrounds. Passes: stills (hug unreadable as a hug → arms wrap the target; «قالّي → said me» over the message →
moved), full render 1 + contact sheet (question bubble's Arabic overflowed → smaller), full render 2.

## Version 2, round 2 (owner: "loved the new direction"; fix the comment question and the «اوعى» on screen)
- Question: now *She ___ me what he ___ to her.* — "write just the two words" (`englishshorts-s03-v2q`, turn 1).
- «اوعى» showed early: the captions joined a lone «اوعى!» to «يلا بسرعة» across the English words between them, so it
  sat dimmed on screen from the start of the quiz. Groups are no longer joined across a gap of 0.6 s or more.
- Voice 60.6 s, film 62.9 s; −15.3 LUFS, true peak −1.6 dBFS.
