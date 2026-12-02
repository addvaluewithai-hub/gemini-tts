// Voice requests for English Shorts s02 (since / for). English is wrapped in <lang>/<phoneme> tags (General American).
// Lesson from s01: dry/deadpan directions made the model fall back to an Arabic accent on the English, so BOTH takes
// here are animated, in two different flavours: A = a quick quiz-show host; C = a warm, amused storyteller.
// Line 10 is also recorded with several numbers ("for N seconds") so the cut can use the true time at that moment.
import { writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const SINCE = en("since", "sɪns"), FOR = en("for", "fɔːr");

const BASE = "Peek, a small alien who has studied human languages, talking straight to the viewer in Egyptian Arabic, Cairo street dialect, never Modern Standard Arabic. Bright, higher-pitched, slightly nasal cartoon voice, never deep. Warm and playful, on the viewer's side, never mocking. Every English word or sentence (inside the lang tags) is spoken in clear, natural General American English with native pronunciation, exactly as the IPA says, never with an Arabic accent: switch accent completely for those words, then straight back to Cairo Arabic. ";
const PACE = "Pace: quick and lively like a good social-media explainer, no long gaps inside a sentence. Cairo pronunciation: دلوقتي, تاني, بقالي. ";

export const L = [
  [`${en("I've been learning English", "aɪv bɪn ˈlɝːnɪŋ ˈɪŋɡlɪʃ")}.. <short pause> ${en("five years.", "faɪv ˈjɪrz")} اختار بسرعة: ${SINCE} ولا ${FOR}؟`,
    "THIS LINE: a quiz-show host starting the clock: the English sentence clear, a deliberate gap where the missing word goes, then «اختار بسرعة» fast and urgent, «since ولا for؟» rising, exciting, a challenge.",
    "THIS LINE: a playful storyteller setting a riddle: the English sentence clear with a teasing gap, then «اختار بسرعة» bright and quick, «since ولا for؟» up, curious."],
  [`لو قلت ${SINCE}.. <short pause> يبقى بقالك خمس سنين بتقولها غلط.`,
    "THIS LINE: a cheeky playful sting: «لو قلت since..» slow and knowing, then the punchline quick and bright, a grin in the voice.",
    "THIS LINE: gentle teasing: «لو قلت since..» drawn out, then the rest warm and amused, a little laugh in the voice on «غلط»."],
  ["السبب: «منذ». بنقولها في الحالتين.. والإنجليزي بيفرّق.",
    "THIS LINE: the explanation starts: lower, clear and confident, a small pause after «منذ», stress «بيفرّق».",
    "THIS LINE: calm and clear, sharing a secret: «منذ» weighted, «والإنجليزي بيفرّق» with a knowing smile."],
  ["والفرق سهل: بص على اللي بعدها.. تقدر تعلّم عليه في الكالندر أو الساعة؟",
    "THIS LINE: friendly teacher with a trick: «والفرق سهل» light and confident; the question at the end clear and inviting, rising.",
    "THIS LINE: easy and warm: the question asked slowly and clearly, like holding up a calendar."],
  [`ألفين وعشرين؟ أهي في الكالندر. الساعة سبعة؟ أهي في الساعة. يبقى ${SINCE}.`,
    "THIS LINE: quick and satisfied, tapping each one: «أهي» punchy each time, «يبقى since» bright and final.",
    "THIS LINE: pointing things out one by one, pleased, «يبقى since» clear and happy."],
  [`خمس سنين؟ دوّر عليها في الكالندر.. <short pause> مفيش يوم اسمه «خمس سنين». دي بتعدّها. يبقى ${FOR}.`,
    "THIS LINE: mock searching, flipping pages: «دوّر عليها في الكالندر..» busy and fast; then «مفيش يوم اسمه خمس سنين» amused and a little higher; «دي بتعدّها» counting, «يبقى for» bright.",
    "THIS LINE: playful search that finds nothing: slower, puzzled, then delighted «دي بتعدّها», «يبقى for» clear."],
  [`زي ما بتقول: «مستنيك من الساعة سبعة».. ${en("since seven.", "sɪns ˈsɛvən")} و«بقالي ساعتين مستنيك».. ${en("for two hours.", "fər tuː ˈaʊərz")}`,
    "THIS LINE: two everyday quotes acted out: the first impatient, the second fed up and long-suffering; the English after each one clear and natural.",
    "THIS LINE: quoting two friends, the first a little annoyed, the second exasperated and funny; the English clean after each."],
  [`يلا جرّب: ${en("graduation?", "ˌɡrædʒuˈeɪʃən")} <short pause> ${SINCE}. ${en("ten minutes?", "tɛn ˈmɪnɪts")} <short pause> ${FOR}. ${en("last summer?", "læst ˈsʌmɚ")} <short pause> ${SINCE}.`,
    "THIS LINE: a rapid-fire quiz round, energetic: each English item as a question, a tiny beat, then the answer snapped out confidently; speeding up a little each time.",
    "THIS LINE: a fun quick game: each item asked with a smile, a short beat, the answer bright and sure."],
  [`والاتنين ممكن ييجوا مع بعض: ${en("I've lived on Earth for three years.. since twenty twenty-three.", "aɪv lɪvd ɑn ˈɝːθ fər θriː ˈjɪrz | sɪns ˈtwɛnti ˈtwɛnti θriː")}`,
    "THIS LINE: proud and a little dreamy, an alien telling his own story: the English warm and natural.",
    "THIS LINE: proud, cosy storytelling; the English sentence relaxed and natural."],
  [`${en("You've been saying it right for fifty seconds.. since this video started.", "juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ˈfɪfti ˈsɛkəndz | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd")}`,
    "THIS LINE: a warm, delighted congratulation, like announcing a prize, bright and celebratory.",
    "THIS LINE: proud and fond, a congratulation with a big smile in the voice."],
  [`املا الفراغ في الكومنتات: ${en("I've been waiting", "aɪv bɪn ˈweɪtɪŋ")}.. <short pause> ${en("seven o'clock.", "ˈsɛvən əˈklɑːk")}`,
    "THIS LINE: a bright, playful dare to the viewer: «املا الفراغ في الكومنتات» bouncy; the English sentence clear with a deliberate gap, left hanging.",
    "THIS LINE: a confident friendly challenge; the English clear, the gap held."],
];
// extra turns for line 10 with other numbers (the cut picks the one that matches the real time)
const NUM = { 40: "ˈfɔːrti", 45: "ˈfɔːrti faɪv", 50: "ˈfɪfti", 55: "ˈfɪfti faɪv", 60: "ˈsɪksti" };
const W = { 40: "forty", 45: "forty-five", 50: "fifty", 55: "fifty-five", 60: "sixty" };
const L10 = (n, dir) => [en(`You've been saying it right for ${W[n]} seconds.. since this video started.`, `juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ${NUM[n]} ˈsɛkəndz | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd`), dir];

function request(take, idx, extra = true) {
  const id = `englishshorts-s02-${take}`, turns = L.map((l) => ({ style: BASE + PACE + l[idx], text: l[0] }));
  if (extra) for (const n of [40, 45, 55, 60]) { const [text, dir] = L10(n, L[9][idx]); turns.push({ style: BASE + PACE + dir, text }); }
  return [id, { voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1,
    transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true }, turns,
    metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s02 since/for, take ${take}` } }];
}
for (const [take, idx] of [["a1", 1], ["c1", 2]]) { const [id, body] = request(take, idx); writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n"); console.log(id, body.turns.length); }
