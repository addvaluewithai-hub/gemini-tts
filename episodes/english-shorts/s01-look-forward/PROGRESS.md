# PROGRESS — English Shorts s01 «I look forward to hear from you»

## Decisions (owner, 2 Dec 2026)
- New channel of Shorts about English mistakes for Egyptian Arabic speakers, B1–C2 level mistakes, not beginners.
  The channel and the app (Englotti, to be renamed) are not named yet: nothing on screen names either; no app mention.
- Peek only for now (more characters later); his hat card is blank.
- Not a clone of the bleach Short's structure; keep its craft (drawn motion, word-timed picture, captions, a question).
- English pronunciation controlled with `<lang xml:lang="en-US"><phoneme alphabet="ipa">` tags (the method in
  `english-course`'s lesson transcripts). Longer than 60 s is allowed.
- Topic chosen after a self-critique of a first draft ("feedbacks/informations": too low a level, weak hook, no
  "why", an over-absolute rule, a format copied from the bleach Short).

## Voice (Vertex `tts.yml`, voice Puck, `gemini-3.8-flash-tts`, word times from chirp_3 ar-EG + en-US)
| Take | Directions | Result |
|---|---|---|
| a1 | animated | 65.5 s; every English phrase heard as English; «ing» said as the letters I-N-G; line pitch medians spread 7.5 st |
| b1 | dry | dropped the third example of line 7; «اي ان جي» (Arabic-accented letters) in the rule |
| a2 | animated, brisker, shorter lines, «ing» as a sound | 61.3 s; English clean (agreement 0.97); «ing» a sound in lines 5–6, still spelled I-N-G in the rule (line 8) |
| b2 | dry, brisker | **rejected**: every English phrase was heard in Arabic letters («اي لوك فور وورلد…») = an Egyptian accent |

Cut (`voice/edit.json`): lines 1–2 from a1 (line 1 keeps its pause after the sentence; line 2 is the highest reveal),
lines 3–10 from a2. Voice track 60.64 s; film 62.93 s with the end card.

Per line, in the take used (`voice_measure.py`):

| # | Take | Dur s | Words/s | Pitch median Hz | Pitch range st | Loudness dB |
|---|---|---|---|---|---|---|
| 1 | a1 | 6.76 | 2.37 | 177 | 14.5 | −19.5 |
| 2 | a1 | 3.52 | 0.85 | 240 | 19.9 | −18.0 |
| 3 | a2 | 3.92 | 2.30 | 224 | 10.6 | −16.5 |
| 4 | a2 | 7.16 | 1.82 | 151 | 16.9 | −19.3 |
| 5 | a2 | 4.92 | 1.83 | 174 | 12.2 | −17.9 |
| 6 | a2 | 8.20 | 1.95 | 175 | 20.3 | −17.7 |
| 7 | a2 | 8.84 | 2.49 | 157 | 19.2 | −19.2 |
| 8 | a2 | 6.20 | 1.45 | 148 | 16.2 | −18.9 |
| 9 | a2 | 5.76 | 2.08 | 194 | 22.2 | −18.3 |
| 10 | a2 | 3.52 | 2.56 | 208 | 25.3 | −17.9 |

Line medians 148–240 Hz = **8.4 semitones** across the film (the bleach cut had 16.8). Within lines the range is wide
(10.6–25.3 st), so the lines move, but the line-to-line contrast is the weakest part of this cut. Pace 0.85–2.56 w/s.

## Picture
- New: `video/shorts-v2a/lookforward.js`, `words.js`; `characters/peek3d.js` + `shorts-v2a/peekact.js` gained an
  optional `card` (default "PRESS", so the published films are unchanged).
- Pass 1 (full render + 40-frame contact sheet + bursts): tiles too small for the frame (to ≈ 10% of the width) →
  scaled up ~1.6×; «ing» ran off the right edge → layout centred from measured widths; example cards' text too
  small → two rows per card; the rule's second row overlapped → one RTL text with per-word fades; question bubble
  overflowed → smaller Arabic row; a ✓ sat on top of "forward" → the «!» badge now turns into the ✓; the chalk «+»
  touched «فعل»; the BEGINNER flick was hidden inside the iris → moved 0.5 s earlier; Send button covered "you." →
  moved into the header; thumbnail tiles overlapped → laid out from widths.
- Pass 2 (full render + contact sheet): checked; the Send fix re-rendered as pass 3.

## Sound
`video/shorts-v2a/sound_lookforward.py`: −15.5 LUFS integrated, true peak −1.4 dBFS; loudest effect window ≈ 9.7 dB
under the voice median, effects 95th percentile ≈ 15 dB under; music median ≈ 13.6 dB under.

## Still weak (honest)
- Line-to-line pitch contrast 8.4 st (target was ~15+). A third round pushing the extremes could raise it.
- The rule line says «ing» as the letters I-N-G (correct English, but different from lines 5–6, which say the sound).
- Nobody has listened: the English pronunciation is judged only from what speech recognition heard.
- Peek is small and cropped at the bottom in scenes 3–4 (the words get the frame); the inbox rows' text is small.
