// Line 10 again: at that point the film is about a minute in, so "for fifty seconds" would be false on the stopwatch.
import { writeFileSync } from "node:fs";
const en = (text, ipa) => `<lang xml:lang="en-US"><phoneme alphabet="ipa" ph="${ipa}">${text}</phoneme></lang>`;
const src = JSON.parse((await import("node:fs")).readFileSync(new URL("./englishshorts-s02-c1.json", import.meta.url)));
const base = src.turns[9].style;
const minute = en("You've been saying it right for a whole minute.. since this video started.", "juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ə hoʊl ˈmɪnɪt | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd");
const sixty = en("You've been saying it right for sixty seconds.. since this video started.", "juːv bɪn ˈseɪɪŋ ɪt ˈraɪt fər ˈsɪksti ˈsɛkəndz | sɪns ðɪs ˈvɪdioʊ ˈstɑːrtɪd");
const id = "englishshorts-s02-d1";
const body = { voice: "Puck", routing: "quality", format: "wav", sample_rate: 24000, temperature: 1, transcript: { language_codes: ["ar-EG", "en-US"], write_vtt: true },
  turns: [{ style: base, text: minute }, { style: base.replace("proud and fond", "bursting with joy"), text: minute }, { style: base, text: sixty }],
  metadata: { channel: "english-shorts", job_id: id, language: "ar-EG", title: "English Shorts s02 since/for, line 10 retake" } };
writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify(body, null, 2) + "\n"); console.log(id);
