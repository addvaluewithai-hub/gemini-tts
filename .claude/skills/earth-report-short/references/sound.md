# Sound: quiet effects on the words, a light bed, −15 LUFS

Everything is synthesised in Python (no samples, nothing to license): `video/shorts-v2a/sound.py` (Arabic film) and
`sound_en.py` (English). Copy the closer one to `sound_<key>.py`; keep its synth functions, music helpers and mix,
and rewrite the cue section (and `S`, which must match your scene module's boundaries).

```bash
python3 video/shorts-v2a/sound_<key>.py voice/timeline.json <S>/data.json <S>/voice.wav <S>/mix.wav [fx_gain] [music_gain]
ffmpeg -i <S>/film.mp4 -i <S>/mix.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
       -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest <S>/<key>.mp4
```

## Levels — the owner found the effects too loud twice

- Effects gain default **0.2** (it was 0.5, then 0.38; both "too loud"). The loudest effect window now sits about
  6 dB under the voice's median, and the 95th percentile about 10 dB under. Keep it there or quieter.
- Music bed gain 0.17, ducked by 45% under the voice; it may drop out for the alarm and the rule.
- The voice gets a high-pass at 70 Hz and light compression; the mix is normalised to −15 LUFS integrated with a
  limiter (true peak about −1 dBFS).
- `sound.py` also writes `mix.wav.voice.wav`, `.fx.wav` (at 0.5×) and `.music.wav` (at 0.5×) so you can compare
  levels window by window (RMS in 0.25 s windows) — do, every time you add effects.

## Placement

Effects land on the same `W(line, word)` cues as the picture: whoosh on transitions and fast moves, thud on landings
and drops, click on snaps and stamps, a rising ladder of dings on sparkles and the "reborn" moment, poof and hiss
for the gas, cough on coughs, water on the pour, birds when the window opens, a siren under the alarm, a camera
shutter or a trill for the proud moment, the bell on the end card. Fewer, well-placed sounds beat a busy track.

Music changes character with the scenes (sneaky for the hook and callback, a march for the campaign, tension for
the chemistry, plain for the rule, bright for the escape and the payoff). It is optional; never use music you did
not generate or that is not clearly licensed for this.

You cannot hear the result. Report levels as measurements and ask the owner for one listen.
