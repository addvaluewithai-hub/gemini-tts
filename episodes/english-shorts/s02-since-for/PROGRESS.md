# PROGRESS — English Shorts s02 since / for

## Script (owner rounds, 2 Dec 2026)
1. "discuss about" drafts ×3 rejected (memorise / translate-in-your-head / unpack-the-word: "لو هفكها ما انا مش هغلط").
2. since/for v1: hook loved («الهوك عجبني فشخ»), ending loved; «إمتى؟/كام؟» not understood.
3. v2: "can you circle it on the calendar or the clock? or do you count it?"; owner: `since graduation` → an event
   counts; added to the quick round. Approved («برافوووو يلا بينا»).

## Voice (Vertex, Puck; both takes animated — s01 showed dry directions bring back the accent)
| Take | Result |
|---|---|
| a1 (quiz host) | 86.4 s incl. extra line-10 numbers; audio ends early (the 55/60 variants cut off); every English phrase heard as English |
| c1 (storyteller) | 91.8 s; English clean except line 6's "for" heard as «فور» (not used) |
| d1 (line 10 retake) | "for a whole minute" (the cut puts line 10 at 61 s); turn 0 used (293 Hz, the film's peak) |

Cut (`voice/edit.json`): 1 c1, 2 a1, 3–5 c1, 6 a1, 7–8 c1, 9 a1, 10 d1, 11 c1. Voice 72.6 s, film 74.9 s.

| # | Take | Pitch median Hz | Range st |
|---|---|---|---|
| 1 | c1 | 194 | 17.1 |
| 2 | a1 | 224 | 23.6 |
| 3 | c1 | 160 | 21.4 |
| 4 | c1 | 140 | 25.7 |
| 5 | c1 | 188 | 20.3 |
| 6 | a1 | 203 | 20.1 |
| 7 | c1 | 209 | 16.3 |
| 8 | c1 | 179 | 15.3 |
| 9 | a1 | 218 | 16.1 |
| 10 | d1 | 293 | 17.2 |
| 11 | c1 | 198 | 15.8 |
Line medians 140–293 Hz = **12.8 semitones** (s01: 8.4).

## Picture
`video/shorts-v2a/since_for.js`; new props in `words.js` (calendar, clock, countHand, marker, timerRing, stopwatch).
Still passes fixed: hook text overflowed the card and typed in late (now the whole quiz is on frame one), bubble text
over its icons, quiz icon over the word, Earth timeline over Peek's hat, question bubble overflow, counting numbers on
the calendar, stopwatch showed 0:61 (now m:ss). Full render + 40-frame contact sheet + bursts (marker ring, counting).

## Sound
`sound_since_for.py`: −15.3 LUFS, true peak −1.1 dBFS; loudest effect window ≈ 14 dB under the voice median.

## Still weak
- Nobody has listened yet (English pronunciation judged by speech recognition only).
- The quiz buttons re-pop each round (small flicker of scale between items).
- The calendar shows "2027" after the hunt; a "?" might read better.
