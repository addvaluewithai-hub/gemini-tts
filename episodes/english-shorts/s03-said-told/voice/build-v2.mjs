// s03 v2 after the owner's notes ("the voice is slow / odd", "too much like a lesson", "no jokes", "the last question
// is too easy"). No pause-before-English instruction (it made v1 slow and choppy); fast, punchy creator energy.
import { writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const SAID = en("said", "sɛd"), TOLD = en("told", "toʊld");
const BASE = "Peek, a small cheeky alien who loves human languages, talking straight to the viewer in Egyptian Arabic, Cairo street dialect, never Modern Standard Arabic. Bright, higher-pitched, slightly nasal cartoon voice, never deep. Funny and quick, like a top comedy explainer on social media, with real comic timing; on the viewer's side, never mocking. Every English word or sentence (inside the lang tags) is spoken in natural, fluent General American English, exactly as the IPA says, never with an Arabic accent, flowing straight into and out of the Arabic with no pause. ";
const PACE = "Pace: FAST and energetic, clearly quicker than normal conversation, tight, punchy, no gaps inside a sentence. Cairo pronunciation: قالّي, دلوقتي, عيّان. ";
export const L = [
  [`جاوب بسرعة: ${SAID} ولا ${TOLD}؟`,
    "THIS LINE: the first second of a viral video: an excited quiz-show host, fast and loud, «said ولا told؟» rising like a challenge.",
    "THIS LINE: the first second: a playful, punchy challenge, fast, «said ولا told؟» up."],
  [`لو قلت ${SAID}.. يبقى ترجمت «قالّي» حرف بحرف.. والقاموس دلوقتي بيعيّط.`,
    "THIS LINE: a cheeky roast with comic timing: quick setup; «والقاموس دلوقتي بيعيّط» in mock-tragic sobbing tone, funny.",
    "THIS LINE: teasing, fast; the last bit «والقاموس دلوقتي بيعيّط» exaggerated, pretend-crying, funny."],
  [`${en("Cambridge", "ˈkeɪmbrɪdʒ")} بيقول: ${en("say does not take an indirect object.", "seɪ dʌz nɑt teɪk ən ˌɪndəˈrɛkt ˈɑbdʒɛkt")} يعني ${SAID} زي البودي جارد: الشخص مايعدّيش بعدها على طول.. لازم ${en("to", "tuː")} تدخّله: ${en("said to me.", "sɛd tə miː")}`,
    "THIS LINE: quick and vivid: the dictionary quote crisp; «زي البودي جارد» tough-guy voice for a second; «مايعدّيش» firm; «said to me» satisfied.",
    "THIS LINE: fast storytelling; a gruff bouncer impression on «البودي جارد»; «said to me» bright."],
  [`أما ${TOLD}؟ دي حضن: ${en("told me..", "toʊld miː")} ${en("told us..", "toʊld ʌs")} ${en("told the whole building.", "toʊld ðə hoʊl ˈbɪldɪŋ")}`,
    "THIS LINE: warm and funny, building up: «دي حضن» sweet and squishy; the three examples faster and bigger each time; the last one huge and absurd.",
    "THIS LINE: sweet then escalating; the last example exaggerated, laughing."],
  [`تخيّل تبعت لمديرك: ${en("My doctor said me to stay home.", "maɪ ˈdɑktɚ sɛd miː tə steɪ ˈhoʊm")} هيصدّق إنك عيّان.. بس مش هيصدّق الإنجليزي.`,
    "THIS LINE: a comic scene: «تخيّل تبعت لمديرك» conspiratorial; the English message read like a nervous employee; then the punchline with deadpan timing, a beat before «بس».",
    "THIS LINE: storytelling with a smirk; the English message nervous; the punchline dry and funny."],
  [`الصح: ${en("My doctor told me to stay home.", "maɪ ˈdɑktɚ toʊld miː tə steɪ ˈhoʊm")} شخص بعد الفعل على طول؟ ${TOLD}.`,
    "THIS LINE: confident and quick, the correct sentence clean and proud; the rule snapped out; «told» final.",
    "THIS LINE: clear and quick; «told» bright."],
  [`يلا بسرعة: ${en("He", "hiː")}.. ${en("me the news?", "miː ðə ˈnuːz")} ${TOLD}! ${en("She", "ʃiː")}.. ${en("to me?", "tə miː")} اوعى! ${en("to", "tuː")} في النص.. ${SAID}!`,
    "THIS LINE: a rapid-fire game show: answers shouted out fast; «اوعى!» a playful alarm; the last «said!» triumphant.",
    "THIS LINE: a fast fun game; «اوعى!» playful; «said!» bright."],
  ["ومن غير شخص خالص؟ دي حلقة جاية.",
    "THIS LINE: a quick teasing cliffhanger, light.",
    "THIS LINE: quick, a wink in the voice."],
  [`ولو حد سألك اتعلمت ده منين؟ ${en("A little alien told me.", "ə ˈlɪtəl ˈeɪliən toʊld miː")}`,
    "THIS LINE: cheeky and proud: the question quick; the English line sly and smug, the coolest line of the video.",
    "THIS LINE: fond and sly; the English line with a wink."],
  [`املا الفراغين في الكومنتات: ${en("He", "hiː")}.. ${en("to me that he", "tə miː ðæt hiː")}.. ${en("his boss everything.", "hɪz ˈbɔs ˈɛvriθɪŋ")}`,
    "THIS LINE: a bright, daring challenge: «املا الفراغين» bouncy, like a tough quiz; the English pieces clear with the gaps, left hanging.",
    "THIS LINE: a confident dare; the English clear with gaps."],
];
for (const [take, idx] of [["v2a", 1], ["v2c", 2]]) {
  const id = `englishshorts-s03-${take}`;
  writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify({ voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1, transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true },
    turns: L.map((l) => ({ style: BASE + PACE + l[idx], text: l[0] })), metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s03 v2 said/told, take ${take}` } }, null, 2) + "\n"); console.log(id);
}
