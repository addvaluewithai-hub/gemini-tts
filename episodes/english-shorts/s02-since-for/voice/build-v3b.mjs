// Retake of lines 1, 2, 6, 9 of v3: in both v3 takes the stand-alone «since» / «for» inside Arabic were heard in
// Arabic letters («سينس», «فور»), which may mean an Arabic accent. Here the style spells out the two words' sounds.
import { readFileSync, writeFileSync } from "node:fs";
const a = JSON.parse(readFileSync(new URL("./englishshorts-s02v3-a1.json", import.meta.url)));
const EXTRA = "CRUCIAL: the English words «since» and «for» must sound exactly American, never Arabic: «since» = /sɪns/, a short i as in «sit», a clean S at both ends (never «سينس»); «for» = /fɔːr/ with an American R (never «فور»). Make a tiny pause before each English word so it stands out, and say it a touch slower and clearly. ";
const pick = [0, 1, 5, 8];
const turns = [];
for (const i of pick) turns.push({ style: a.turns[i].style.replace("THIS LINE:", EXTRA + "THIS LINE:"), text: a.turns[i].text });
for (const i of pick) turns.push({ style: a.turns[i].style.replace("THIS LINE:", EXTRA + "THIS LINE:").replace(/THIS LINE: .*/, "THIS LINE: warm, bright and playful, quick, the English words crystal clear."), text: a.turns[i].text });
const id = "englishshorts-s02v3-e1";
writeFileSync(new URL(`./${id}.json`, import.meta.url), JSON.stringify({ ...a, turns, metadata: { ...a.metadata, job_id: id, title: "English Shorts s02 v3 retake lines 1,2,6,9" } }, null, 2) + "\n"); console.log(id, turns.length);
