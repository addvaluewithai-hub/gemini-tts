# Voice: direct it like an actor, then measure, then cut

The first attempt used one style sentence for the whole minute and got "monotonous, does not react, no emotion".
The fix: one turn per line, each with its own direction; two differently directed takes; choose per line by
measurement; cut the chosen lines into one track whose word times drive the picture.

## Where voice is made: Vertex only

The owner's rule: all voice is made on the Vertex voice factory, repository `addvaluewithai-hub/vertex_ai`, workflow
`tts.yml` on `main`. Do not use this repository's own `.github/workflows/tts.yml` (API-key factory) — even though
`HANDBOOK.md` and older episodes do.

1. Attach the repository if your session does not have it: `add_repo` (claude-code-remote tool) with
   `owner: addvaluewithai-hub`, `repo: vertex_ai`, `access: push`; clone it as the tool says. If push access is
   refused, stop and tell the owner — do not route around it.
2. Read `docs/TTS.md` there ("Getting the best out of the voice").
3. Put each request at `requests/<job id>.json` on the branch `tts-requests`:
   ```bash
   cd /home/user/vertex_ai
   git fetch --depth 1 origin tts-requests && git checkout -q -B tts-requests FETCH_HEAD
   cp <your voice dir>/<job id>.json requests/ && git add requests/<job id>.json
   git commit -m "TTS requests: <short key> take <x>" && git -c push.negotiate=true push -u origin tts-requests
   ```
4. Run the workflow once per job id, on ref `main`, with inputs `job_id`, `request_path=requests/<job id>.json`,
   `request_ref=tts-requests`. With the GitHub MCP tool `actions_run_trigger` (method `run_workflow`, workflow
   `tts.yml`) if your session has it, otherwise REST:
   ```bash
   gh api -X POST repos/addvaluewithai-hub/vertex_ai/actions/workflows/tts.yml/dispatches \
     -f ref=main -f 'inputs[job_id]=<job id>' -f 'inputs[request_path]=requests/<job id>.json' -f 'inputs[request_ref]=tts-requests'
   ```
5. One to three minutes later fetch (a fresh number after `v` defeats the cache):
   ```bash
   V=$(date +%s)
   curl -s -o <take>.wav  "https://res.cloudinary.com/lskr7x7h/video/upload/v$V/gemini-tts/<job id>.wav"
   curl -s -o <take>.json "https://res.cloudinary.com/lskr7x7h/raw/upload/v$V/gemini-tts/<job id>.transcript.json"
   ```
   (`lskr7x7h` is the Vertex factory's cloud. A file from `as9o12al` came from the forbidden API-key factory.)
   The transcript has `words` with `start_ms` / `end_ms`, `recognized_text`, `agreement`.

Job ids: `techforbadguys-<short key>-<take>` (the example used `techforbadguys-v2a-bleach-a1` … `-b3`). Keep the
request files in your work folder under `voice/` too.

## The request

Copy the shape from `example/voice/techforbadguys-v2a-bleach-a2.json` and the generator
`example/voice/build-requests.mjs` (it builds every take from one table of lines × directions):

```json
{ "voice": "Puck", "routing": "quality", "format": "wav", "sample_rate": 24000, "temperature": 1,
  "transcript": { "language_codes": ["ar-EG"], "write_vtt": true },
  "turns": [ { "style": "<BASE> <BRISK> THIS LINE: <direction>", "text": "<line>" }, ... ],
  "metadata": { "channel": "techforbadguys", "job_id": "<job id>", "language": "ar-EG", "title": "..." } }
```

- `BASE` (same in every turn): who Peek is — a small alien spy filing a voice report; Egyptian Arabic, Cairo street
  dialect, never MSA; bright, higher-pitched, slightly nasal cartoon voice, never deep; straight face, never laughs
  at his own jokes; English names said the English way.
- `BRISK` (same in every turn): fast and tight, quicker than ordinary conversation, no long silences inside a
  sentence; Cairo pronunciation (تاني not ثاني …). Without it the first round ran 73–77 s for 119 words.
- `THIS LINE:` a specific direction for this line only: mock-solemn breaking news; a quick embarrassed aside; a war
  correspondent; counting on fingers, rising, then hushed awe; the comedy stops — low and ominous; three hammer
  blows; appalled disbelief; sudden alarm, the only shout; clipped and official for the rule; urgent and helpful;
  warm and proud; a tired sigh then conspiratorial; a pointed, playful challenge for the question. Name the word to
  stress («hit «غاز سام» hard»).
- Inline tags, sparingly, where a moment needs them: `<short pause>`, `<sigh>`, `<gasp>`, `<whispers>`, `<chuckle>`.
  A word in capitals is stressed (English).

Record **two takes with different directions for every line** (the example: "big" a* and "dry" b*), in one batch
so they record in parallel. Expect to need a second round (tighter, with the extremes pushed) — budget for it.
To redo only some lines, send a small request with just those turns (the example's take a3 re-recorded the new
hook and the closing question) and point those lines at it with `turn` in the edit.

## Measure

```bash
python3 video/shorts-v2a/voice_measure.py <take>.wav <take>.json <request>.json
```
Per line: start/end, words per second, pitch median (Hz), pitch range (semitones), loudness and loudness range,
and how many words were heard. It aligns the heard words to the script, so a misheard word does not shift lines.

Choose, per line, the take with more contrast that still matches the script:
- across the film, line pitch medians should spread widely (the example's cut: 99 Hz on the dry aside to 261 Hz on
  the alarm, 16.8 semitones; the English cut: 21 semitones); a take whose lines all sit in one band is flat;
- the alarm line should be the loudest and highest; the rule and instructions steady and clear;
- read `recognized_text`: a heard word that differs from the script can be a mispronunciation — do not use that
  line from that take (the example dropped a line heard as «الايه ازاز», and in English one heard as "The cash
  you're thinking of"). `heard` ≠ `words` is a warning, not always a fault (merged words), so listen to the numbers
  around it.

## Cut

Write `voice/edit.json` (see `example/voice/edit.json`): one entry per line, in order:

```json
{ "take": "a2", "request": "techforbadguys-v2a-bleach-a2.json", "turn": 0,
  "tempo": 1.08, "maxpause": 0.28, "pre": 0.45, "gain": 2.5, "gap": 0.4 }
```
- `take`: the file stem in your takes folder (`a2.wav`, `a2.json`); `request`: the request it came from;
  `turn`: index of the line in that request when it differs from its position in the film.
- `tempo` ≤ 1.1 (rubberband, pitch kept) to tighten a slow but good line; `maxpause` shortens long pauses inside a
  line; `pre` keeps a gasp or sigh before the first word; `gain` in dB; `gap` silence after the line (a pause where
  the picture gets the laugh: 0.4–0.6 s after a punchline, 0.2–0.3 s elsewhere).

```bash
python3 video/shorts-v2a/voice_edit.py voice/edit.json <takes dir> voice/ <scratch>/voice.wav voice/timeline.json
```
It repairs runs of words with no usable times and spreads merged or split words over their span, levels each line,
and writes `timeline.json` (every line: `t0`, `t1`, `speech0`, words with `s`/`e` on the final clock). That file is
the clock for the picture, the sound and the captions; re-run everything downstream whenever it changes.

Then measure the cut track per line and put the table in `PROGRESS.md`.
