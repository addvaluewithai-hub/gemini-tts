// Voice requests for English Shorts s03 (said / told). All English in <lang>/<phoneme> tags; both takes animated.
import { writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const SAID = en("said", "sɛd"), TOLD = en("told", "toʊld"), ME = en("me", "miː"), TO = en("to", "tuː");
const BASE = "Peek, a small alien who has studied human languages, talking straight to the viewer in Egyptian Arabic, Cairo street dialect, never Modern Standard Arabic. Bright, higher-pitched, slightly nasal cartoon voice, never deep. Warm and playful, on the viewer's side, never mocking. Every English word or sentence (inside the lang tags) is spoken in clear, natural General American English with native pronunciation, exactly as the IPA says, never with an Arabic accent: switch accent completely for those words, then straight back to Cairo Arabic. The short English words «said» /sɛd/, «told» /toʊld/, «me» /miː/, «to» /tuː/ must sound American, with a tiny pause before each so it stands out. ";
const PACE = "Pace: quick and lively like a good social-media explainer, no long gaps inside a sentence. Cairo pronunciation: قالتلي, دلوقتي, تاني. ";
export const L = [
  [`جاوب بسرعة: ${SAID} ولا ${TOLD}؟`,
    "THIS LINE: the very first second: an urgent, excited quiz-show host starting the clock, fast and bright, «said ولا told؟» rising like a challenge.",
    "THIS LINE: the first second: a playful excited challenge, quick, «said ولا told؟» up."],
  [`لو قلت ${SAID}.. يبقى ترجمت «قالتلي» حرف بحرف.`,
    "THIS LINE: a cheeky sting: «لو قلت said..» slow and knowing; «قالتلي» acted like quoting someone; «حرف بحرف» quick with a grin.",
    "THIS LINE: gentle teasing; «قالتلي» quoted warmly; a little laugh on «حرف بحرف»."],
  [`قاموس ${en("Cambridge", "ˈkeɪmbrɪdʒ")} بيقول: ${en("say does not take an indirect object.", "seɪ dʌz nɑt teɪk ən ˌɪndəˈrɛkt ˈɑbdʒɛkt")} يعني ${en("say", "seɪ")} مايجيش بعدها الشخص على طول. لو عايز تذكره: ${en("said to me.", "sɛd tə miː")}`,
    "THIS LINE: a clear friendly teacher quoting the dictionary: the English quote slow and exact; the Arabic meaning simple; «said to me» clear and satisfied.",
    "THIS LINE: calm and clear, quoting the dictionary carefully, then explaining gently."],
  [`و${en("tell", "tɛl")} عادةً بييجي بعدها الشخص على طول: ${en("told me", "toʊld miː")}، ${en("told us.", "toʊld ʌs")}`,
    "THIS LINE: the second half, bright and easy; the two examples quick and natural.",
    "THIS LINE: warm and clear, the examples relaxed."],
  [`بالبلدي: ${SAID} و${ME} زي مغناطيسين بيزقّوا بعض.. لازم ${TO} في النص. أما ${TOLD} و${ME}.. بيلزقوا.`,
    "THIS LINE: playful, painting a picture: «بيزقّوا بعض» with a push in the voice; «لازم to في النص» clear; «بيلزقوا» sticky and fun.",
    "THIS LINE: amused storytelling; «بيزقّوا بعض» pushy; «بيلزقوا» sticky and warm."],
  [`فلو لقيت شخص لازق في الفعل.. يبقى أكيد ${TOLD}.`,
    "THIS LINE: the rule, firm and clear, no joke; «أكيد told» final.",
    "THIS LINE: calm and sure, the rule said plainly; «told» clear."],
  [`نرجع لجملتنا: ${en("She", "ʃiː")}.. <short pause> ${ME}.. ${ME} لازقة. يبقى ${TOLD}.`,
    "THIS LINE: back to the quiz, satisfied: the English pieces clear with a gap; «لازقة» pointed; «يبقى told» bright.",
    "THIS LINE: closing the puzzle warmly; «يبقى told» bright."],
  [`يلا جرّب: ${en("He", "hiː")}.. <short pause> ${en("me the news?", "miː ðə ˈnuːz")} ${TOLD}. ${en("She", "ʃiː")}.. <short pause> ${en("us everything?", "ʌs ˈɛvriθɪŋ")} ${TOLD}. ${en("He", "hiː")}.. <short pause> ${en("to me?", "tə miː")} <short pause> اوعى! فيه ${TO} في النص.. يبقى ${SAID}.`,
    "THIS LINE: a rapid quiz round: each English question with a gap, the answer snapped out; then a playful alarm «اوعى!» — the trap; the explanation quick; the last «said» triumphant.",
    "THIS LINE: a quick game: answers bright and sure; a playful warning «اوعى!»; «said» bright."],
  ["ولو مفيش شخص خالص؟ دي حكاية تانية.. ليها فيديو لوحدها.",
    "THIS LINE: light and honest, a little teasing promise, quick.",
    "THIS LINE: friendly and relaxed, a small promise with a smile."],
  [`ولو حد سألك اتعلمت ده منين؟ قوله: ${en("A little alien told me.", "ə ˈlɪtəl ˈeɪliən toʊld miː")}`,
    "THIS LINE: a cheeky wink: the question light; the English line slow, proud and sly, the happiest line of the film.",
    "THIS LINE: fond and playful; the English line with a smile and a wink."],
  [`صحّحها في الكومنتات: ${en("My boss said me to wait.", "maɪ ˈbɔs sɛd miː tə ˈweɪt")}`,
    "THIS LINE: a bright playful dare: «صحّحها في الكومنتات» bouncy; the English wrong sentence read clearly, left hanging.",
    "THIS LINE: a confident friendly challenge; the English sentence clear."],
];
for (const [take, idx] of [["a1", 1], ["c1", 2]]) {
  const id = `englishshorts-s03-${take}`;
  const body = { voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1, transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true },
    turns: L.map((l) => ({ style: BASE + PACE + l[idx], text: l[0] })), metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s03 said/told, take ${take}` } };
  writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n"); console.log(id, body.turns.length);
}
