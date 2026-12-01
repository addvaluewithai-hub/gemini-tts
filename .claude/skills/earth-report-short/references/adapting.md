# Another language or audience

The English (US) version of the bleach Short is the worked example: package in
`episodes/techforbadguys/shorts-lab/v2-bleach-a-en/` (its `script.md` has a table of every change and why), code
in `video/shorts-v2a/bleach_en.js`, `cues_en.json`, `sets_us.js`, `sound_en.py`, and `look: "us"` in `mom.js`.

## Adapt, do not translate

- Keep the structure that works (hook about the viewer's home with a double-take, the ritual as a campaign, rule of
  three, the turn, symptoms and misplaced pride, the one alarm, the rule written word by word, what to do, the fond
  payoff, the callback, the closing question).
- Rewrite every joke and detail so the audience feels it was made for them: Friday cleaning day became "Saturday
  morning"; the rule of three became a pun ("one cleaner, clean / two cleaners, cleaner / three? The toilet
  ascends"); "the smell of clean" (an existing American phrase) carried the misplaced pride; the Egyptian mother's
  "as if it got into medical school" became "like it just made honor roll", with an A+ rosette, a mortarboard, and the
  proud-parent photo instead of the ululation.
- Keep the facts and sources identical. Localise only what the sources allow: "call 911" in the US; the ambulance
  picture stays neutral (no red cross).
- Same voice (Puck), same direction method, `language_codes` set to the language (`en-US`). English needed ~139
  words for the same ~55 s.

## The co-star and the home

The owner allowed her look to change. The American version kept the rig's mechanics (faces, curved arms, hands,
neckline, breathing, blinks) and restyled her: a chestnut ponytail with a scrunchie (it swings where the scarf
tails swung), freckles, small earrings, an old coral T-shirt, jeans, fuzzy slippers, the same yellow gloves. The home
changed in small true details: a white panel door, family photos (one of the toilet), subway tile and a medicine
cabinet, a front porch with a lawn and a mailbox for "get to fresh air". Do this as options or sibling files, never
by changing what the published film draws.

## The code

- Text direction: remove `direction="rtl"`; use Anton (or Cairo Black's Latin) and measure every line's width.
- Cues: the English module kept the Arabic scenes and their `W(line, word)` numbers, and `cues_en.json` maps each
  Arabic word index to the English word carrying the same action (a missing entry throws, so a script change cannot
  silently mistime the film). For a new Short written directly in one language, you do not need a map — use that
  language's word indexes.
- Caption grouping and `BIG` ranges follow the new language's words and punctuation.
