// Builds the voice requests for English Shorts s01 ("I look forward to hear from you").
// Every English word is wrapped in <lang xml:lang="en-US"><phoneme alphabet="ipa"> so it is said in General American,
// not with an Egyptian accent (the method used in english-course's lesson transcripts).
// Take A is played animated (a friendly teacher who enjoys the trick); take B is played dry (deadpan, understated).
import { writeFileSync } from "node:fs";

const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;

const BASE = "Peek, a small alien who has studied human languages, talking straight to the viewer in Egyptian Arabic, Cairo street dialect, never Modern Standard Arabic. Bright, higher-pitched, slightly nasal cartoon voice, never deep or gravelly. Deadpan and warm: he is on the viewer's side, never mocking. Every English word or sentence (inside the lang tags) is spoken in clear, natural General American English with native pronunciation, exactly as the IPA says, never with an Arabic accent: switch accent completely for those words, then straight back to Cairo Arabic. ";
const BRISK = "Pace: fast and tight, quicker than ordinary conversation, no long silences inside a sentence. Cairo pronunciation: تاني not ثاني, دلوقتي, النهارده. ";

const L = [
  [`آخر سطر في إيميلات ناس كتير: ${en("I look forward to hear from you.", "aɪ lʊk ˈfɔːrwərd tə ˈhɪr frəm ˈjuː")} <short pause> فيه غلطة. شايفها؟`,
    "THIS LINE: a quiz show host setting a puzzle. The English sentence read slowly and naturally, like reading an email aloud; then «فيه غلطة» with a sly drop; «شايفها؟» rising, teasing, a challenge.",
    "THIS LINE: a detective laying a clue on the table. Low and calm; the English sentence plain and natural; «فيه غلطة» quiet and certain; «شايفها؟» small and dry."],
  [`${en("hear", "ˈhɪr")}. <short pause> المفروض ${en("hearing", "ˈhɪrɪŋ")}.`,
    "THIS LINE: the reveal. «hear» pointed and short, like tapping the wrong word; then «hearing» clear, bright and satisfied, stressing the -ing.",
    "THIS LINE: flat, matter-of-fact correction, almost bored: «hear», beat, «hearing» with the -ing very clear."],
  ["إزاي؟ ما احنا اتعلمنا إن بعد " + en("to", "ˈtuː") + ".. فعل عادي!",
    "THIS LINE: he plays the viewer's objection, outraged and high, waving his hands: «إزاي؟» shoots up, the rest fast and indignant.",
    "THIS LINE: he quotes the viewer's objection in a mocking-sympathetic whine, nasal and put-upon, as if he has heard it a thousand times."],
  [`صح. ${en("to go", "tə ˈɡoʊ")}، ${en("to eat", "tu ˈiːt")}. بس دي ${en("to", "ˈtuː")} تانية خالص.. <short pause> لابسة نفس الهدوم.`,
    "THIS LINE: agreeing warmly, then lowering the voice like revealing a spy in disguise: «تانية خالص» slow and meaningful; «لابسة نفس الهدوم» conspiratorial and amused.",
    "THIS LINE: brisk agreement, then bone-dry: «بس دي to تانية خالص» flat, a beat, and «لابسة نفس الهدوم» underplayed, which makes it funny."],
  [`دي معناها «إلى».. حرف جر. وبعد حرف الجر.. الفعل بياخد ${en("ing", "ɪŋ")}.`,
    "THIS LINE: the turn. The joking stops: clear, steady teacher's voice, slower, every word distinct; stress «حرف جر» and the final «ing».",
    "THIS LINE: calm and plain, a fact stated once. Even and clear, a small pause before «حرف جر», «ing» crisp."],
  [`طب تعرفها إزاي؟ حط اسم مكان الفعل: ${en("I look forward to the weekend.", "aɪ lʊk ˈfɔːrwərd tə ðə ˈwiːkɛnd")} ماشية؟ يبقى ${en("ing", "ɪŋ")}.`,
    "THIS LINE: sharing a trick with a friend, lively and quick: «طب تعرفها إزاي؟» curious and up; the English sentence happy and natural; «ماشية؟» checking; «يبقى ing» snappy, like closing a case.",
    "THIS LINE: a shortcut told like a secret, quick and low: the English sentence natural; «ماشية؟» with a raised eyebrow; «يبقى ing» final and flat."],
  [`ونفس الحكاية في: ${en("I'm used to waking up early", "aɪm ˈjuːst tə ˈweɪkɪŋ ʌp ˈɝːli")}.. ${en("when it comes to cooking", "wɛn ɪt ˈkʌmz tə ˈkʊkɪŋ")}.. <short pause> و.. ${en("I object to being called a beginner.", "aɪ əbˈdʒɛkt tə ˈbiːɪŋ kɔːld ə bɪˈɡɪnɚ")}`,
    "THIS LINE: a rule of three, building: the first two English phrases quick and rising, natural American; a beat; the third said with mock offence and pride, as if he himself was insulted.",
    "THIS LINE: listing examples quickly and evenly, natural American English; a beat; the third said very dry and dignified, a tiny sniff of offence."],
  [`القاعدة: لو ${en("to", "ˈtuː")} حرف جر.. الفعل اللي بعدها، بياخد ${en("ing", "ɪŋ")}.`,
    "THIS LINE: the rule, read like an order. Slower than everything else, every word separated and perfectly clear, no humour; «ing» firm and final.",
    "THIS LINE: calm, firm and plain, a teacher who needs every listener to remember this. Slow and even, «ing» heavy."],
  ["بس خلي بالك.. من النهارده هتشوفها في كل إيميل يجيلك. حتى من مديرك. <short pause> وهتسكت.",
    "THIS LINE: relaxed and fond, a friendly warning: «بس خلي بالك» light; the middle quick; «حتى من مديرك» a little shocked; then «وهتسكت» hushed, a shrug in the voice.",
    "THIS LINE: tired, knowing deadpan: steady and dry; «حتى من مديرك» slower; «وهتسكت» very quiet and final, which is the joke."],
  [`صحّحها في الكومنتات: ${en("I'm used to wake up early.", "aɪm ˈjuːst tə ˈweɪk ʌp ˈɝːli")}`,
    "THIS LINE: a pointed, playful challenge to the viewer: «صحّحها في الكومنتات» bright and inviting; the English sentence natural, with a teasing lift at the end.",
    "THIS LINE: a dry dare: «صحّحها في الكومنتات» calm and confident; the English sentence plain and natural, a challenge left hanging."],
];

export const LINES = L;
export function request(take, idx, lines = L, turnsIdx = null) {
  const id = `englishshorts-s01-${take}`;
  const pick = turnsIdx ? turnsIdx.map((i) => lines[i]) : lines;
  return [id, {
    voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1,
    transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true },
    turns: pick.map((l) => ({ style: BASE + BRISK + l[idx], text: l[0] })),
    metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s01 look-forward, take ${take}` },
  }];
}

if (import.meta.url === `file://${process.argv[1]}` && !process.argv[2]) {
  for (const [take, idx] of [["a1", 1], ["b1", 2]]) {
    const [id, body] = request(take, idx);
    writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n");
    console.log(id, body.turns.length, "turns");
  }
}

// Round 2. Round 1 (a1 the better: every English phrase heard as English) ran 65 s for 10 lines and the line pitch
// medians spread only 7.5 semitones; b1 dropped the third example and said «اي ان جي». Here: shorter lines, a much
// brisker pace, "ing" said as the sound (not spelled), and the extremes pushed (the objection high, the turn and the
// rule low, the payoff deadpan).
const BRISK2 = "Pace: FAST and tight, like a quick social-media explainer, clearly quicker than ordinary conversation, no gaps inside a sentence. The written «ing» is the English sound /ɪŋ/ as at the end of «hearing», one syllable, never spelled out as letters. Cairo pronunciation: تاني not ثاني, دلوقتي, النهارده. ";
const ING = en("ing", "ɪŋ");
export const L2 = [
  [`آخر سطر في إيميلات ناس كتير: ${en("I look forward to hear from you.", "aɪ lʊk ˈfɔːrwərd tə ˈhɪr frəm ˈjuː")} فيه غلطة. شايفها؟`, L[0][1], L[0][2]],
  [`${en("hear", "ˈhɪr")}. المفروض ${en("hearing", "ˈhɪrɪŋ")}.`,
    "THIS LINE: the reveal, HIGH and bright: «hear» pointed and short, then «hearing» clear and delighted, the -ing ringing.",
    "THIS LINE: the reveal, quick and dry, a little higher than before: «hear», then «hearing» with the -ing crisp."],
  ["إزاي؟ ما احنا اتعلمنا إن بعد " + en("to", "ˈtuː") + ".. فعل عادي!",
    "THIS LINE: he plays the viewer's objection, OUTRAGED and very high, almost squeaky: «إزاي؟» shoots right up, the rest fast and indignant. The highest line of the film.",
    "THIS LINE: he quotes the viewer's objection in a high, whiny, put-upon voice, nasal and fast, much higher than his normal voice."],
  [`صح. ${en("to go", "tə ˈɡoʊ")}، ${en("to eat", "tu ˈiːt")}. بس دي ${en("to", "ˈtuː")} تانية خالص.. لابسة نفس الهدوم.`, L[3][1], L[3][2]],
  [`دي معناها «إلى».. حرف جر. وبعده الفعل بياخد ${ING}.`,
    "THIS LINE: the turn. The joking stops: LOW, steady teacher's voice, every word distinct but not slow; stress «حرف جر» and the final «ing».",
    "THIS LINE: low and plain, a fact stated once, even and clear, «ing» crisp."],
  [`طب تعرفها إزاي؟ حط اسم مكان الفعل: ${en("I look forward to the weekend.", "aɪ lʊk ˈfɔːrwərd tə ðə ˈwiːkɛnd")} ماشية؟ يبقى ${ING}.`, L[5][1], L[5][2]],
  [`ونفس الحكاية في: ${en("I'm used to waking up early", "aɪm ˈjuːst tə ˈweɪkɪŋ ʌp ˈɝːli")}.. ${en("when it comes to cooking", "wɛn ɪt ˈkʌmz tə ˈkʊkɪŋ")}.. و.. ${en("I object to being called a beginner.", "aɪ əbˈdʒɛkt tə ˈbiːɪŋ kɔːld ə bɪˈɡɪnɚ")}`,
    "THIS LINE: a rule of three, building fast: the first two English phrases quick and rising; a tiny beat; the third said with mock offence and wounded pride, as if he himself was insulted. Say every word of all three phrases.",
    "THIS LINE: three examples, quick and even; a tiny beat; the third very dry and dignified, a sniff of offence. Say every word of all three phrases."],
  [`القاعدة: لو ${en("to", "ˈtuː")} حرف جر.. الفعل بعدها بياخد ${ING}.`,
    "THIS LINE: the rule, read like an order: LOW, firm, each word separated and perfectly clear, no humour; «ing» final. Steady, not sluggish.",
    "THIS LINE: low, calm and plain, a teacher who needs every listener to remember it; «ing» heavy."],
  ["وخلي بالك: من النهارده هتشوفها في كل إيميل.. حتى من مديرك. <short pause> وهتسكت.",
    "THIS LINE: relaxed, fond, a friendly warning: quick; «حتى من مديرك» a little shocked and higher; then «وهتسكت» hushed and LOW, a shrug in the voice.",
    "THIS LINE: tired deadpan: quick and dry; «حتى من مديرك» slower; «وهتسكت» very quiet, low and final, which is the joke."],
  [`صحّحها في الكومنتات: ${en("I'm used to wake up early.", "aɪm ˈjuːst tə ˈweɪk ʌp ˈɝːli")}`,
    "THIS LINE: a bright, HIGH, playful challenge to the viewer: «صحّحها في الكومنتات» bouncy and inviting; the English sentence natural, a teasing lift at the end.",
    "THIS LINE: a confident dare, brighter and higher than the rule: «صحّحها في الكومنتات» quick; the English sentence plain and natural, left hanging."],
];
export function request2(take, idx) {
  const id = `englishshorts-s01-${take}`;
  return [id, {
    voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1,
    transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true },
    turns: L2.map((l) => ({ style: BASE + BRISK2 + l[idx], text: l[0] })),
    metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s01 look-forward, take ${take}` },
  }];
}
if (process.argv[2] === "round2") for (const [take, idx] of [["a2", 1], ["b2", 2]]) {
  const [id, body] = request2(take, idx);
  writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n");
  console.log(id, body.turns.length, "turns");
}
