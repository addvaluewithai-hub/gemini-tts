// s02 v3 (owner's formula: quiz hook -> the dictionary's explanation, explained in Arabic -> our shortcut (count it on
// your fingers) -> the test). Both takes animated (dry directions bring back the Arabic accent on the English).
import { writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const SINCE = en("since", "sɪns"), FOR = en("for", "fɔːr");
const BASE = "Peek, a small alien who has studied human languages, talking straight to the viewer in Egyptian Arabic, Cairo street dialect, never Modern Standard Arabic. Bright, higher-pitched, slightly nasal cartoon voice, never deep. Warm and playful, on the viewer's side, never mocking. Every English word or sentence (inside the lang tags) is spoken in clear, natural General American English with native pronunciation, exactly as the IPA says, never with an Arabic accent: switch accent completely for those words, then straight back to Cairo Arabic. ";
const PACE = "Pace: quick and lively like a good social-media explainer, no long gaps inside a sentence. Cairo pronunciation: دلوقتي, تاني, بقالك, تلاتة. ";
export const L = [
  [`جاوب بسرعة: ${SINCE} ولا ${FOR}؟`,
    "THIS LINE: the very first second of the video: an urgent, excited quiz-show host starting the clock. FAST, loud and bright, «since ولا for؟» rising like a challenge.",
    "THIS LINE: the first second of the video: a playful, excited challenge, quick and bright, «since ولا for؟» up."],
  [`لو قلت ${SINCE}.. يبقى بقالك خمس سنين بتقولها غلط.`,
    "THIS LINE: a cheeky sting: «لو قلت since..» slow and knowing, then the punchline quick, a grin in the voice.",
    "THIS LINE: gentle teasing, drawn out start, then warm and amused, a little laugh on «غلط»."],
  ["السبب: «منذ». عندنا كلمة واحدة.. والإنجليزي عنده اتنين.",
    "THIS LINE: lower and clear, the explanation begins; «منذ» weighted; «اتنين» with a small surprise.",
    "THIS LINE: calm, like sharing a secret; «منذ» weighted; «عنده اتنين» with a knowing smile."],
  [`قاموس ${en("Cambridge", "ˈkeɪmbrɪdʒ")} بيقول: ${SINCE} بتيجي قبل ${en("a point in time", "ə ˈpɔɪnt ɪn ˈtaɪm")}.. يعني اللحظة اللي الحكاية بدأت عندها. زي: سنة ألفين وعشرين.. أو يوم التخرّج.. أو الساعة سبعة.`,
    "THIS LINE: a clear, friendly teacher quoting the dictionary: the English quote slow and exact; the Arabic meaning warm and simple; the three examples light and quick, like ticking them off.",
    "THIS LINE: calm and clear, quoting the dictionary carefully; the meaning explained gently; the examples brisk."],
  [`و${FOR} بتيجي قبل ${en("a period of time", "ə ˈpɪriəd əv ˈtaɪm")}.. يعني طول الوقت اللي عدّى، من البداية لحد دلوقتي. زي: خمس سنين.. أو ساعتين.`,
    "THIS LINE: the same teacher, the second half: the English quote clear; «طول الوقت اللي عدّى» stretched a little as if drawing a long line; the examples quick.",
    "THIS LINE: calm and clear; «من البداية لحد دلوقتي» drawn out like a long line; examples brisk."],
  [`يعني ${SINCE} بتقولك بدأت إمتى.. و${FOR} بتقولك طولها قد إيه.`,
    "THIS LINE: the neat summary, confident and satisfied, a little rhythm between the two halves.",
    "THIS LINE: a tidy summary, warm and sure."],
  ["وعشان تفرّق بسرعة؟ عُدّها على صوابعك: الوقت اللي عدّى بيتعدّ.. واللحظة لأ.",
    "THIS LINE: sharing a shortcut with a friend, lively: «وعشان تفرّق بسرعة؟» up; «عُدّها على صوابعك» bright; the last part crisp, «واللحظة لأ» short and final.",
    "THIS LINE: a handy trick told with a smile; «عُدّها على صوابعك» clear; «واللحظة لأ» short."],
  [`${en("five years?", "faɪv ˈjɪrz")} واحد.. اتنين.. تلاتة.. أربعة.. خمسة. اتعدّت. يبقى ${FOR}.`,
    "THIS LINE: counting on fingers, quick and rhythmic, each number a beat; «اتعدّت» pleased; «يبقى for» bright and final.",
    "THIS LINE: counting slowly and happily, each number its own beat; «يبقى for» bright."],
  [`${en("twenty twenty?", "ˈtwɛnti ˈtwɛnti")} واحد.. اتنين.. تلاتة.. <sigh> لأ يا عم! دي مش عدد.. دي اسم سنة. يبقى ${SINCE}.`,
    "THIS LINE: comic: starts counting eagerly, slows down, gives up with a sigh; «لأ يا عم!» exasperated and funny; then the explanation clear; «يبقى since» bright.",
    "THIS LINE: comic: counts, then tired, a sigh, «لأ يا عم!» fed up and funny; explanation clear; «يبقى since» bright."],
  [`يلا جرّب: ${en("two hours?", "tuː ˈaʊərz")} ${FOR}. ${en("graduation?", "ˌɡrædʒuˈeɪʃən")} ${SINCE}. ${en("seven o'clock?", "ˈsɛvən əˈklɑːk")} <short pause> اوعى! دي مش سبع حاجات.. دي اسم الساعة. ${SINCE}.`,
    "THIS LINE: a rapid quiz round: first two answers snapped out fast; then «seven o'clock?» and a sudden «اوعى!» — a playful alarm, the trap; the explanation quick; the last «since» triumphant.",
    "THIS LINE: a quick game: two fast answers; then a playful warning «اوعى!»; the explanation quick; «since» bright."],
  [`والاتنين مع بعض: ${en("I've lived on Earth for three years.. since twenty twenty-three.", "aɪv lɪvd ɑn ˈɝːθ fər θriː ˈjɪrz | sɪns ˈtwɛnti ˈtwɛnti θriː")}`,
    "THIS LINE: proud and a little dreamy, an alien telling his own story; the English warm and natural.",
    "THIS LINE: proud, cosy storytelling; the English relaxed and natural."],
  [en("You've been saying it right for over a minute.. since this video started.", "juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ˈoʊvɚ ə ˈmɪnɪt | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd"),
    "THIS LINE: a warm, delighted congratulation, like announcing a prize, bright and celebratory, the highest and happiest line.",
    "THIS LINE: proud and fond, a congratulation with a big smile in the voice."],
  [`املا الفراغ في الكومنتات: ${en("I've been waiting", "aɪv bɪn ˈweɪtɪŋ")}.. <short pause> ${en("seven o'clock.", "ˈsɛvən əˈklɑːk")}`,
    "THIS LINE: a bright, playful dare: «املا الفراغ في الكومنتات» bouncy; the English clear with a deliberate gap, left hanging.",
    "THIS LINE: a confident friendly challenge; the English clear, the gap held."],
];
const ALT12 = [["a whole minute", "ə hoʊl ˈmɪnɪt"], ["almost a minute", "ˈɔːlmoʊst ə ˈmɪnɪt"], ["fifty seconds", "ˈfɪfti ˈsɛkəndz"]];
for (const [take, idx] of [["a1", 1], ["c1", 2]]) {
  const id = `englishshorts-s02v3-${take}`, turns = L.map((l) => ({ style: BASE + PACE + l[idx], text: l[0] }));
  for (const [w, ipa] of ALT12) turns.push({ style: BASE + PACE + L[11][idx], text: en(`You've been saying it right for ${w}.. since this video started.`, `juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ${ipa} | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd`) });
  const body = { voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1, transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true }, turns,
    metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: `English Shorts s02 v3 since/for, take ${take}` } };
  writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n"); console.log(id, turns.length);
}
