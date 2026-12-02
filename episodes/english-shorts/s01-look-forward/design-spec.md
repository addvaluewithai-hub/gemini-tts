# Design spec — English Shorts (s01 sets the pattern)

- **Look:** the bleach Short's flat, layered, rounded style (same engine, palette `C`), but its own world: a study at
  night (deep indigo, a warm lamp glow, faint lower-case letters drifting up), a dark stage with one spotlight for
  the mechanism and the rule, and a school chalkboard for "what we were taught".
- **Words are things:** every English word on screen is a tile (`words.js` `tile`): a rounded key with depth that
  drops, bounces, squashes, snaps to its neighbour, presses when said. Colours carry meaning across the series:
  cream = a plain word, blue = a verb, pink = the preposition *to*, yellow = the -ing, green ✓ = correct, red = wrong
  (squiggle, strike, the red «!»).
- **Peek alone:** the channel's rig unchanged except the hat card, which is blank on this channel (a new optional
  `card` argument in `characters/peek3d.js` / `peekact.js`; the published films still print PRESS). Full-screen for
  the viewer's objection and the question; small and reacting in the corner while the words act.
- **Type:** Cairo 900 for Arabic and English alike (one family keeps mixed lines even); Anton only for stamps and
  numbers. Captions are one mixed-direction line, `direction="rtl"`, English runs keep their order.
- **Sound:** synthesised (`sound_lookforward.py`): typing, tile thuds and clicks, dings on every ✓ and -ing, chalk
  scratches, inbox pings, a slap for the sticker, a whistle for the payoff, the bell. Effects gain 0.2, music 0.17
  ducked under the voice.
- **Voice:** Puck on Vertex. The style sentence says English inside the tags is General American; every English word
  is wrapped in `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="…">`. Dry/deadpan directions made the model fall
  back to an Arabic accent (take b2: every English phrase was heard in Arabic letters); animated directions kept the
  English clean. Use animated directions for lines with English.
