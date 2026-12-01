# Review: look at it like a stranger, then fix, then look again

Your first render is not your delivery. Plan at least two full passes. You cannot watch the film, so you look at
frames — enough of them, at the right moments, at a size where faults show.

## What to pull from every render

```bash
F=<S>/film.mp4; mkdir -p <S>/cs && rm -f <S>/cs/*
for t in 0.05 0.5 1.5 $(seq 2 2 58); do ffmpeg -v error -y -ss $t -i $F -frames:v 1 -vf scale=216:-1 <S>/cs/f$(printf %05.2f $t).png; done
(cd <S>/cs && ffmpeg -v error -y -pattern_type glob -i 'f*.png' -vf "tile=10x4:padding=4" -frames:v 1 ../contact.png)
# motion bursts at the key actions (one row of 10 frames, 0.1 s apart):
ffmpeg -v error -y -ss <t> -i $F -vf "fps=10,scale=200:-1,tile=10x1:padding=3" -frames:v 1 -update 1 <S>/burst_<t>.png
# full-size check of anything with text or a face:
ffmpeg -v error -y -ss <t> -i $F -frames:v 1 -vf scale=540:-1 <S>/full_<t>.png
```
Look at the images (Read them). Compare with `example/media/contact-sheet.jpg` and `motion-bursts.jpg`.
Bursts at: the co-star's big gestures (the glove snap, the brush, coughing, hands on hips, the run, the wipe), the
gas bloom, the alarm, the rule, the payoff. Stills are cheap (`render.cjs --stills`) — use them between full renders.

## Checklist (adapted from the video-skill quality checklist)

Critical — fix before delivery:
- Frame one shows the hook (no fade from black, no logo, a caption already on).
- Every key text is inside x 60–960, y 200–1560, nothing cut at an edge, nothing under the Shorts buttons.
- Text on screen matches the words spoken; numbers and symbols match the voice (1-2-3 on the three bottles, three
  badges on three symptoms, three crosses on three bottles).
- Captions never cover a face or the hero object; no caption hangs with one dangling word.
- Every scene has non-text visual content and something moving; no shot holds still more than ~4 s.
- The hero object is big (30–45% of the width), not a thumbnail.
- Expressions read right at phone size (worry is not anger, an alarm is not a laugh).
- Hands: curved limbs, arcs, no snapping elbows, a held prop actually in the hand and visible.
- The co-star looks the same in every scene; Peek is the unchanged rig.
- Duration ≤ 60 s including the end card; 1080×1920, 30 fps; −15 LUFS ±0.5, true peak ≤ −1 dBFS.

Important:
- Transitions go through a shape or a movement; at most one hard cut.
- Colour discipline (the danger colour only for the danger); a consistent palette across scenes.
- Pauses in the voice are filled by a visual gag; actions land on their words (check a few with a burst around
  `W(line, word)`).
- The thumbnail reads at 270 px wide and has no words.

## Faults we actually found (look for these first)

- Brows tilted the wrong way: worry drawn as anger (sign error in the brow tilt).
- Peek's "stop" palms read as covering his ears; his alarm shout read as a laugh.
- A halo sat on top of a bottle; the 1-2-3 badges hid behind the toilet; the rule ran off both edges on one row.
- Bottles at 12% of the frame in the diagram shots.
- The rinse shot was the least alive; the mother's arms were straight capsules sliding in lines (fixed, see
  `picture.md` §5); her neck looked detached (fixed with a neckline).
- Captions over a face; a caption that joined "The rule" and "Ever" across the written rule; small text while a
  caption pops in.
- A voice line whose transcript showed a different word (likely mispronounced) — re-cut from another take.

Record each pass's findings and fixes in `PROGRESS.md`.
