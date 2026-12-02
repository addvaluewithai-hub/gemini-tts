// s03 v2, line 10 again: the owner found the two-blank question too long ("nobody will type all that").
// Now a short sentence, and the viewer types only the two words: She ___ me what he ___ to her. (told / said)
import { readFileSync, writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const a = JSON.parse(readFileSync(new URL("./englishshorts-s03-v2c.json", import.meta.url)));
const text = `اكتب الكلمتين بس في الكومنتات: ${en("She", "ʃiː")}.. ${en("me what he", "miː wʌt hiː")}.. ${en("to her.", "tə hɝ")}`;
const base = a.turns[9].style.replace(/THIS LINE: .*/, "");
const turns = [
  { style: base + "THIS LINE: a bright, quick dare: «اكتب الكلمتين بس» bouncy and short; the English pieces clear with the two gaps held, left hanging.", text },
  { style: base + "THIS LINE: a confident playful challenge, fast; the English clear, the two gaps held.", text },
];
const id = "englishshorts-s03-v2q";
writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify({ ...a, turns, metadata: { ...a.metadata, job_id: id, title: "English Shorts s03 v2 short question" } }, null, 2) + "\n"); console.log(id);
