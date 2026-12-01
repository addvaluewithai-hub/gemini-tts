# Worked example: «في حمّامكم بيتصنّع غاز سام» (the bleach Short, Arabic)

The Short this skill was built from. Published 28 Nov 2026 on تقرير الأرض: https://youtube.com/shorts/zJX8l8Zv728
(R2: `earth-report-assets/shorts-lab/v2-bleach-A.mp4`). 59.5 s, 1080×1920, 30 fps, −15.3 LUFS.

| File | What it shows |
|---|---|
| `media/contact-sheet.jpg` | 40 frames across the film: the quality bar for design, layout, captions |
| `media/motion-bursts.jpg` | three bursts (0.1 s apart): the war scene, the symptoms, the payoff — the arm motion |
| `media/preview-540p.mp4` | the finished film, small (pull frames from it with ffmpeg) |
| `media/thumbnail.jpg` | the thumbnail (no words) |
| `script.md` | the lines, each joke's device and picture, pacing, facts and sources, description |
| `transcript.md` | the final spoken text with times and an English gloss |
| `storyboard.md` | one row per scene: layers, what moves on which word, the transition out |
| `design-spec.md` | palette, type, layout, motion, sound and voice decisions |
| `PROGRESS.md` | the phases, the design review against the checklist, the decision log |
| `v2-bleach-A.ar.srt` | subtitles built from the word times |
| `voice/build-requests.mjs` | how every take was generated: lines × directions (rounds 1–3) |
| `voice/techforbadguys-v2a-bleach-a2.json`, `-a3.json` | two of the Vertex requests (a full take; a partial re-take) |
| `voice/edit.json` | which take each line came from and how it was trimmed |
| `voice/timeline.json` | the cut voice's word times: the clock for picture, sound and captions |
| `youtube/shorts.json` | the title, description, tags and English localisation used for the upload |

The code that renders it is `video/shorts-v2a/bleach.js` (scenes) with the shared engine in the same folder, and
`video/shorts-v2a/sound.py` (sound). The source of truth for these documents is
`episodes/techforbadguys/shorts-lab/v2-bleach-a/`; this folder is a copy kept with the skill.

Final voice cut (Vertex takes): lines 1, 2, 13 from a3; 3, 4, 5, 6, 8, 10, 11, 12 from a2; 7 from b1; 9 from b2.
Line pitch medians 99–261 Hz (16.8 semitones), pace 1.7–4.9 words per second.
