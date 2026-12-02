// English Shorts s02 — since / for (v3, the owner's formula): a quiz hook, the dictionary's explanation explained in
// Arabic, our shortcut (count it on your fingers: time that passed can be counted, a moment cannot), the test.
// Peek appears in shots only (hook, the 2020 count, the trap, Earth, the ending, the question).
// since is always pink with a marker ring; for is always blue with the counting hand. Every action sits on a word:
// W(line, word) is when that word starts in the cut voice track.
import { clamp, lerp, E, tw, kf, pop, unpop, wob, bump, rnd, n2, T, G, star } from "./kit.js";
import { C } from "./palette.js";
import { setDefs, stage, endCard, vignette } from "./sets.js";
import { propDefs } from "./props.js";
import { peekAt } from "./peekact.js";
import { K, textW, esc, tile, check, cross, study, wordDefs, calendar, clock, countHand, marker, timerRing, stopwatch } from "./words.js";

let D, S, BL = [];
const W = (n, i) => D.lines[n - 1].words[i].s, WE = (n, i) => D.lines[n - 1].words[i].e, LS = (n) => D.lines[n - 1].t0, LE = (n) => D.lines[n - 1].t1;
const env = (t) => { const x = t * 60, i = Math.floor(x); if (i < 0 || i + 1 >= D.env.length) return 0; return lerp(D.env[i], D.env[i + 1], x - i); };
export function setup(data) {
  D = data;
  S = { s2: LS(3) - 0.16, s3: LS(4) - 0.16, s4: LS(7) - 0.16, s5: LS(9) - 0.16, s6: LS(10) - 0.16, s7: LS(11) - 0.16, s8: LS(12) - 0.16, s9: LS(13) - 0.16, end: D.voice_end + 0.3, total: D.total };
  BL = []; for (let i = 0, t = 0.9; t < D.total; i++) { BL.push(t); t += 1.9 + rnd(i * 5.3) * 2.2; }
  buildCaps();
}
const pk = (t, track, x, y, s, rot = 0) => peekAt(t, track, env, { x, y, s, rot, blinks: BL, card: "" });
const SINCE = { fill: C.pink, lo: C.pinkLo, ink: "#fff" }, FOR = { fill: K.verb, lo: K.verbLo, ink: C.ink };

// ---------------------------------------------------------------- captions
let CAPS = [];
const BIG = { 4: [[3, 3], [6, 9]], 5: [[0, 1], [4, 7]], 8: [[0, 1]], 9: [[0, 1]], 10: [[2, 8], [17, 17]], 11: [[3, 12]], 12: [[0, 20]], 13: [[0, 20]] };
const clean = (w) => w.replace(/[«»]/g, "").replace(/[.،:!]+$/g, "").replace(/\.\.$/, "");
function buildCaps() {
  CAPS = [];
  for (const L of D.lines) {
    const skip = BIG[L.n] || []; let cur = [], mine = [];
    const flush = (hard) => { if (cur.length) { mine.push({ words: cur, hard }); cur = []; } };
    L.words.forEach((w, i) => { if (skip.some(([a, b]) => i >= a && i <= b)) { flush(true); return; }
      cur.push({ s: w.s, e: w.e, txt: clean(w.w) }); const soft = /(\.\.|[،:»]|\.\.»)$/.test(w.w), hard = !soft && /[.؟?!]$/.test(w.w);
      if (hard) flush(true); else if (cur.length >= 4 || (soft && cur.length >= 2)) flush(false); });
    flush(true);
    for (let k = mine.length - 1; k > 0; k--) if (mine[k].words.length === 1 && !mine[k - 1].hard && mine[k - 1].words.length <= 4) { mine[k - 1].words.push(mine[k].words[0]); mine[k - 1].hard = mine[k].hard; mine.splice(k, 1); }
    for (const c of mine) CAPS.push({ words: c.words, s: c.words[0].s - 0.05, e: c.words[c.words.length - 1].e + 0.4 });
  }
  CAPS.sort((a, b) => a.s - b.s); for (let i = 0; i + 1 < CAPS.length; i++) CAPS[i].e = Math.min(CAPS[i].e, CAPS[i + 1].s);
}
function captions(t) {
  const c = CAPS.find((q) => t >= q.s && t < q.e); if (!c) return "";
  let act = -1; c.words.forEach((w, i) => { if (t >= w.s - 0.03) act = i; });
  const plain = c.words.map((w) => w.txt).join(" "), w0 = textW(plain, 80), fs = Math.min(80, 80 * 860 / w0), wd = w0 * fs / 80;
  const k = pop(t, c.s, 0.18) * (1 + c.words.reduce((a, w) => a + bump(t, w.s - 0.03, 0.16) * 0.045, 0));
  const spans = c.words.map((w, i) => `<tspan fill="${i === act ? C.sun : C.cream}" fill-opacity="${i <= act ? 1 : 0.5}">${esc(w.txt)}</tspan>`).join(" ");
  const y = t < S.s2 ? 1290 : t < S.s3 ? 1230 : t < S.s4 ? 1560 : t < S.s5 ? 1560 : t < S.s6 ? 880 : t < S.s7 ? 1300 : 1480;
  return `<g transform="translate(540 ${y}) scale(${n2(k)})"><rect x="${n2(-wd / 2 - 46)}" y="${n2(-fs * 0.86)}" width="${n2(wd + 92)}" height="${n2(fs * 1.5)}" rx="${n2(fs * 0.42)}" fill="${C.ink}" opacity=".72"/>
    <text y="${n2(fs * 0.2)}" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="${n2(fs)}">${spans}</text></g>`;
}

const DEFS = `<defs>${setDefs}${propDefs}${wordDefs}</defs>`;
const circleClip = (id, x, y, r, inner) => `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
const cam = (inner, s, fx = 540, fy = 960, tx = 540, ty = 960, rot = 0) => `<g transform="translate(${n2(tx)} ${n2(ty)}) rotate(${n2(rot)}) scale(${n2(s)}) translate(${n2(-fx)} ${n2(-fy)})">${inner}</g>`;
const dropIn = (t, t0, x, y, svg, { from = -260, rot = 0, d = 0.42 } = {}) => {
  if (t < t0) return ""; const yy = kf(t, [[t0, y + from], [t0 + d, y, E.outBounce]]), sq = wob(t, t0 + d * 0.45, 5, 7, 0.12);
  return G(T(x, yy, rot + wob(t, t0 + d * 0.5, 3, 6, 4)), G(`scale(${n2(1 + sq)} ${n2(1 - sq)})`, svg));
};
const sparks = (t, t0, x, y, n = 6, r = 120, c = "#fff") => { if (t < t0 || t > t0 + 0.7) return ""; const k = (t - t0) / 0.7; let s = "";
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.3, d = r * E.out3(k); s += `<path d="${star(26 * (1 - k) + 4)}" transform="translate(${n2(x + Math.cos(a) * d)} ${n2(y + Math.sin(a) * d)})" fill="${c}"/>`; } return s; };
const sinceT = (fs = 110, o = {}) => tile("since", { fs, ...SINCE, ...o }), forT = (fs = 110, o = {}) => tile("for", { fs, ...FOR, ...o });
// a white card with a line of English words; words: [{ txt, k, color }]; centred at the origin
function sentenceCard(words, { fs = 84, w = 940, h = 300, gap = 22 } = {}) {
  const ws = words.map((p) => (p.slot ? p.slot : textW(p.txt, fs))), Wd = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1); let x = -Wd / 2, out = "";
  words.forEach((p, i) => { const cx = x + ws[i] / 2; x += ws[i] + gap; if (p.slot) { out += G(T(cx, 0), p.svg || ""); return; }
    const k = p.k ?? 1; if (k > 0) out += `<text x="${n2(cx)}" y="${n2(fs * 0.34 + (1 - k) * 16)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${fs}" fill="${p.color || C.ink}" opacity="${n2(k)}">${esc(p.txt)}</text>`; });
  return out;
}

// ---------------------------------------------------------------- 1. the hook: «I've been learning English … five years. اختار بسرعة: since ولا for؟»
// L2 «لو قلت since.. يبقى بقالك خمس سنين بتقولها غلط.»
function sHook(t) {
  const bg = study(t), said = () => 0, show = () => 1;
  const pick = 0.12, tSince = W(2, 2) - 0.08, wrong = W(2, 8) - 0.1, ring0 = 0.1, ring1 = LS(2) + 0.1;
  // the card: row 1 "I've been learning English", row 2 "[ ___ ] five years."
  const r1 = sentenceCard(["I've", "been", "learning", "English"].map((w, i) => ({ txt: w, color: said(i) > 0.3 ? C.pinkLo : C.ink })), { fs: 80 });
  const inSlot = t >= tSince + 0.3, red = t >= wrong;
  const slotW = 250, slotSvg = inSlot ? G(T(0, 0, wob(t, wrong, 6, 6, 8)), sinceT(84, red ? { fill: K.wrong, lo: K.wrongLo } : {}).svg) : `<rect x="${-slotW / 2}" y="-58" width="${slotW}" height="116" rx="26" fill="none" stroke="${C.ink}" stroke-width="7" stroke-dasharray="20 14" stroke-dashoffset="${n2(-t * 30)}" opacity="${n2(0.25 + 0.5 * show(4))}"/>`;
  const r2 = sentenceCard([{ slot: slotW, svg: slotSvg }, { txt: "five", color: said(4) > 0.3 ? C.pinkLo : C.ink }, { txt: "years.", color: said(5) > 0.3 ? C.pinkLo : C.ink }], { fs: 80 });
  const card = `<g transform="translate(540 ${n2(560 - tw(t, 0, 0.5, 30, 0, E.out3))})"><rect x="-470" y="-230" width="940" height="460" rx="56" fill="${C.ink}" opacity=".4" transform="translate(12 22)"/><rect x="-470" y="-230" width="940" height="460" rx="56" fill="${C.white}"/>
    <g transform="translate(0 -80)">${r1}</g><g transform="translate(0 90)">${r2}</g></g>`;
  // the two choices drop in on «اختار»; "since" flies into the slot on «لو قلت since»
  const choice = (x, T0, svg, gone) => (t < T0 || gone ? "" : dropIn(t, T0, x, 1010, svg, { from: -300 }));
  const sx = t < tSince ? 330 : lerp(330, 540 - 180, E.io3(clamp((t - tSince) / 0.3))), sy = t < tSince ? 1010 : lerp(1010, 650, E.io3(clamp((t - tSince) / 0.3)));
  const sinceFly = t >= tSince && !inSlot ? G(T(sx, sy, 0, lerp(1, 0.78, clamp((t - tSince) / 0.3))), sinceT(108).svg) : "";
  const choices = choice(330, pick, G(`scale(${n2(1 + 0.04 * Math.sin(t * 7))})`, sinceT(108).svg), t >= tSince) + choice(750, pick + 0.1, G(`scale(${n2(1 + 0.04 * Math.sin(t * 7 + 1.5))})`, forT(108).svg), false);
  const ring = t >= ring0 && t < ring1 + 0.3 ? G(T(900, 300, 0, pop(t, ring0, 0.3) * unpop(t, ring1, 0.3)), timerRing(clamp(1 - (t - ring0) / (ring1 - ring0)))) : "";
  const stamp = red ? G(T(540 - 180 + 20, 540, 0, pop(t, wrong, 0.3) * 0.55), cross(1)) : "";
  const track = [[0, { emote: "sly", gesture: "pockets", look: -0.5, lookY: -0.7 }], [0.05, { emote: "grin", gesture: "point", look: -0.5, lookY: -0.8 }, 0.15],
    [W(1, 2), { emote: "grin", gesture: "present", look: 0, lookY: 0 }, 0.2], [LE(1) + 0.15, { emote: "smug", gesture: "chin", look: -0.3, lookY: -0.4 }, 0.3],
    [tSince, { emote: "sly", gesture: "pockets", look: 0, lookY: 0 }, 0.2], [W(2, 3), { emote: "skeptical", gesture: "hips", look: 0 }, 0.2], [wrong - 0.05, { emote: "wink", gesture: "point", look: 0 }, 0.15]];
  const p = pk(t, track, 830, 1600, 0.72);
  return cam(bg + card + choices + sinceFly + stamp + ring + p, tw(t, 0, S.s2, 1.0, 1.04, E.out2), 540, 800, 540, 800 + wob(t, wrong, 6, 6, 8));
}

// ---------------------------------------------------------------- 2. «السبب: «منذ». بنقولها في الحالتين.. والإنجليزي بيفرّق.»
function sSplit(t) {
  const a = S.s2, word = W(3, 1) - 0.08, both = W(3, 2) - 0.1, split = W(3, 7) - 0.12;
  const bg = stage(t, { spot: 1, sx: 540, sy: 1150, sw: 520 });
  const k = pop(t, word, 0.4), sp = tw(t, split, split + 0.45, 0, 1, E.outBack);
  const half = (side) => `<clipPath id="cut${side}"><rect x="${side < 0 ? -400 : 0}" y="-200" width="400" height="400"/></clipPath><g clip-path="url(#cut${side})"><text y="70" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="250" fill="${C.cream}">منذ</text></g>`;
  let mid = "";
  if (t >= word) {
    if (sp < 0.55) mid = G(T(540, 640, 0, k), G(T(-sp * 260, sp * 40, -sp * 20), half(-1)) + G(T(sp * 260, sp * 40, sp * 20), half(1)) + (t > split - 0.02 && sp < 0.3 ? `<path d="M10 -150 L-12 -40 L14 30 L-6 160" fill="none" stroke="${C.sun}" stroke-width="10" stroke-linecap="round" opacity="${n2(1 - sp * 3)}"/>` : ""));
    else mid = G(T(540 - 230 * sp, 680, -6 + 6 * sp, sp), sinceT(130).svg) + G(T(540 + 230 * sp, 680, 6 - 6 * sp, sp), forT(130).svg) + sparks(t, split + 0.2, 540, 680, 8, 300, C.cream);
  }
  // «في الحالتين»: two faint uses under the word, both pointing into it
  const uses = t >= both ? `<g opacity="${n2(tw(t, both, both + 0.3, 0, 1) * tw(t, split, split + 0.2, 1, 0))}"><text x="300" y="930" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="70" fill="${C.pinkHi}">منذ 2020</text><text x="780" y="930" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="70" fill="${C.sky}">منذ 5 سنين</text>
    <path d="M330 860 Q420 780 500 740 M750 860 Q660 780 580 740" fill="none" stroke="${C.cream}" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 12" opacity=".6"/></g>` : "";
  const track = [[a, { emote: "neutral", gesture: "pockets", look: 0, lookY: -0.6 }], [word, { emote: "serious", gesture: "point", look: 0, lookY: -0.8 }, 0.2], [split, { emote: "surprised", gesture: "cheer", look: 0, lookY: -0.6 }, 0.15], [split + 0.5, { emote: "grin", gesture: "present", look: 0, lookY: 0 }, 0.25]];
  return cam(bg + uses + mid, tw(t, a, S.s3, 1.0, 1.06), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 3. the test: calendar and clock (L4–L6)
// L4 «والفرق سهل: بص على اللي بعدها.. تقدر تعلّم عليه في الكالندر أو الساعة؟»
// L5 «ألفين وعشرين؟ أهي في الكالندر. الساعة سبعة؟ أهي في الساعة. يبقى since.»
// L6 «خمس سنين؟ دوّر عليها في الكالندر.. مفيش يوم اسمه «خمس سنين». دي بتعدّها. يبقى for.»
// ---------------------------------------------------------------- 3. the dictionary, explained (L4–L6); no Peek
// L4 «قاموس Cambridge بيقول: since بتيجي قبل a point in time.. يعني اللحظة اللي الحكاية بدأت عندها. زي: سنة ألفين وعشرين.. أو يوم التخرّج.. أو الساعة سبعة.»
// L5 «و for بتيجي قبل a period of time.. يعني طول الوقت اللي عدّى، من البداية لحد دلوقتي. زي: خمس سنين.. أو ساعتين.»
// L6 «يعني since بتقولك بدأت إمتى.. و for بتقولك طولها قد إيه.»
const PIN = { x: 230, y: 1100 }, NOW = 900;
const pinSvg = (k, glow = 0) => `<g transform="scale(${n2(k)})">${glow > 0.01 ? `<circle cy="-60" r="70" fill="${C.pink}" opacity="${n2(0.35 * glow)}" filter="url(#wBlur)"/>` : ""}<path d="M0 0 C-10 -30 -46 -48 -46 -86 a46 46 0 0 1 92 0 C46 -48 10 -30 0 0Z" fill="${C.pink}"/><circle cy="-86" r="18" fill="#fff"/></g>`;
function sDict(t) {
  const a = S.s3, head = W(4, 0) - 0.1, d1 = W(4, 3) - 0.05, q1 = W(4, 6) - 0.05, pin = W(4, 10) - 0.08, d2 = W(5, 1) - 0.05, q2 = W(5, 4) - 0.05, bar0 = W(5, 9) - 0.05, bar1 = W(5, 16) + 0.2;
  const sum1 = W(6, 1) - 0.08, sum2 = W(6, 6) - 0.08;
  const bg = stage(t, { spot: 0.7, sx: 540, sy: 1300, sw: 560 });
  const show = (n, i) => tw(t, W(n, i) - 0.06, W(n, i) + 0.12, 0, 1);
  // the dictionary card: two rows written as they are quoted
  const row = (y, word, tileO, words, n, i0, t0) => t < t0 ? "" : G(T(540, y), G(T(-300, 0, 0, pop(t, t0, 0.3)), tile(word, { fs: 96, ...tileO }).svg)
    + `<path d="M-140 0 h40 m-16 -16 l16 16 l-16 16" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(pop(t, t0 + 0.1, 0.3))}"/>`
    + `<text x="-80" y="28" font-family="Cairo" font-weight="900" font-size="74" fill="${C.ink}">${words.map((w, j) => `<tspan fill-opacity="${n2(show(n, i0 + j))}">${w}</tspan>`).join(" ")}</text>`);
  const card = t >= head ? G(T(0, 30 * (1 - pop(t, head, 0.4))), `<rect x="62" y="232" width="956" height="470" rx="50" fill="${C.ink}" opacity=".4"/><rect x="50" y="210" width="980" height="470" rx="50" fill="${C.white}"/>
    <path d="M50 260 a50 50 0 0 1 50 -50 H980 a50 50 0 0 1 50 50 V318 H50Z" fill="#1F2A44"/><rect x="92" y="236" width="56" height="62" rx="8" fill="${C.sun}"/><rect x="100" y="244" width="40" height="46" rx="4" fill="#1F2A44" opacity=".25"/>
    <text x="172" y="288" font-family="Cairo" font-weight="900" font-size="54" fill="#fff">Cambridge Dictionary</text>`
    + row(420, "since", SINCE, ["a", "point", "in", "time"], 4, 6, d1) + row(580, "for", FOR, ["a", "period", "of", "time"], 5, 4, d2)) : "";
  // the timeline: a pin where the story began (L4), then the bar of time that has passed since, to NOW (L5)
  const line = t >= pin - 0.3 ? `<path d="M90 ${PIN.y} H990" stroke="${C.cream}" stroke-width="10" stroke-linecap="round" opacity="${n2(0.5 * pop(t, pin - 0.3, 0.3))}"/><text x="${NOW}" y="${PIN.y + 80}" text-anchor="middle" font-family="Anton" font-size="46" fill="${C.cream}" opacity="${n2(pop(t, pin - 0.3, 0.3))}">NOW</text><circle cx="${NOW}" cy="${PIN.y}" r="14" fill="${C.cream}"/>` : "";
  const bw = t >= bar0 ? (NOW - PIN.x) * tw(t, bar0, bar1, 0, 1, E.io2) : 0;
  const bar = bw > 1 ? `<rect x="${PIN.x}" y="${PIN.y - 36}" width="${n2(bw)}" height="72" rx="36" fill="${K.verb}"/>${t >= sum2 ? `<rect x="${PIN.x - 14}" y="${PIN.y - 40}" width="${n2(bw + 28)}" height="80" rx="40" fill="none" stroke="${K.verb}" stroke-width="8" opacity="${n2(bump(t, sum2, 1.2))}"/>` : ""}` : "";
  const pinG = t >= pin ? G(T(PIN.x, PIN.y - 26 + kf(t, [[pin, -300], [pin + 0.35, 0, E.outBounce]])), pinSvg(1.6, t >= sum1 && t < sum2 ? 1 : bump(t, pin + 0.3, 0.6))) : "";
  // the examples, each a label at its place: on the pin (2020, graduation, 7:00), then over the bar (5 years, 2 hours)
  const lab = (txt, x, y, t0, t1, fill, ink, ic = "") => { if (t < t0 || t > t1 + 0.25) return ""; const k = pop(t, t0, 0.3) * unpop(t, t1, 0.25) * 1.3, w = textW(txt, 64) + 60 + (ic ? 80 : 0);
    return G(T(x, y, 0, k), `<rect x="${n2(-w / 2 + 6)}" y="-44" width="${n2(w)}" height="96" rx="48" fill="${C.ink}" opacity=".35"/><rect x="${n2(-w / 2)}" y="-54" width="${n2(w)}" height="96" rx="48" fill="${fill}"/>${ic ? `<g transform="translate(${n2(-w / 2 + 56)} -6) scale(.55)">${ic}</g>` : ""}<text x="${ic ? 36 : 0}" y="16" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="64" fill="${ink}">${esc(txt)}</text>`); };
  const ex1 = W(4, 18) - 0.1, ex2 = W(4, 21) - 0.1, ex3 = W(4, 24) - 0.1, ex4 = W(5, 18) - 0.1, ex5 = W(5, 21) - 0.1;
  const cap = `<path d="M-90 -10 L0 -50 L90 -10 L0 30Z" fill="${C.ink}"/><path d="M-50 6 V40 C-20 60 20 60 50 40 V6 L0 28Z" fill="#2B2B38"/>`;
  const labels = lab("2020", PIN.x + 80, PIN.y - 300, ex1, ex2, C.pink, "#fff") + lab("graduation", PIN.x + 230, PIN.y - 300, ex2, ex3, C.pink, "#fff", cap) + lab("7:00", PIN.x + 80, PIN.y - 300, ex3, bar0, C.pink, "#fff")
    + lab("5 years", (PIN.x + NOW) / 2 + 40, PIN.y - 140, ex4, ex5, K.verb, C.ink) + lab("2 hours", (PIN.x + NOW) / 2 + 40, PIN.y - 140, ex5, sum1, K.verb, C.ink);
  // L6: the two questions, under the pin and under the bar
  const qs = (t >= sum1 ? G(T(PIN.x + 60, PIN.y + 170, 0, pop(t, sum1, 0.3)), `<text text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="76" fill="${C.pinkHi}">بدأت إمتى؟</text>`) : "")
    + (t >= sum2 ? G(T((PIN.x + NOW) / 2 + 160, PIN.y + 270, 0, pop(t, sum2, 0.3)), `<text text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="76" fill="${C.sky}">طولها قد إيه؟</text>`) : "");
  return cam(bg + card + line + bar + pinG + labels + qs, tw(t, a, S.s4, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 4. the shortcut: count it on your fingers (L7–L8); no Peek
// L7 «وعشان تفرّق بسرعة؟ عُدّها على صوابعك: الوقت اللي عدّى بيتعدّ.. واللحظة لأ.»  L8 «five years? واحد.. اتنين.. تلاتة.. أربعة.. خمسة. اتعدّت. يبقى for.»
function sCount(t) {
  const a = S.s4, hand0 = W(7, 3) - 0.1, yes = W(7, 6) - 0.08, no = W(7, 10) - 0.08, q = LS(8) - 0.1, forT0 = W(8, 9) - 0.08;
  const bg = study(t);
  const nUp = t < q ? (t >= hand0 ? 5 * bump(t, hand0 + 0.1, 1.2) : 0) : [2, 3, 4, 5, 6].reduce((n, i) => (t >= W(8, i) - 0.05 ? n + clamp((t - W(8, i) + 0.05) / 0.15) : n), 0);
  const hand = t >= hand0 ? G(T(540, 1000, Math.sin(t * 3) * 3, pop(t, hand0, 0.4) * 1.35), countHand(nUp)) : "";
  // L7: the bar (time that passed) gets a ✓, the pin (a moment) gets a ✕
  const pair = t >= yes && t < q + 0.2 ? G(T(0, 0, 0, unpop(t, q, 0.25)), G(T(300, 520, 0, pop(t, yes, 0.3)), `<rect x="-170" y="-26" width="340" height="52" rx="26" fill="${K.verb}"/>`) + G(T(300, 420, 0, pop(t, yes + 0.2, 0.3) * 0.7), check(1))
    + (t >= no ? G(T(780, 560, 0, pop(t, no, 0.3)), pinSvg(1)) + G(T(780, 420, 0, pop(t, no + 0.2, 0.3) * 0.7), cross(1)) : "")) : "";
  // L8: "five years?" and the count, then for
  const chip = t >= q ? G(T(540, 420, 0, pop(t, q, 0.3)), (() => { const w = textW("five years?", 96) + 80; return `<rect x="${n2(-w / 2 + 8)}" y="-56" width="${n2(w)}" height="124" rx="62" fill="${C.ink}" opacity=".35"/><rect x="${n2(-w / 2)}" y="-66" width="${n2(w)}" height="124" rx="62" fill="${K.verb}"/><text y="26" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="96" fill="${C.ink}">five years?</text>`; })()) : "";
  const nums = t >= q ? [2, 3, 4, 5, 6].map((i, j) => (t >= W(8, i) - 0.05 ? `<text x="${n2(540 + (j - 2) * 120)}" y="${n2(650 - bump(t, W(8, i) - 0.05, 0.3) * 40)}" text-anchor="middle" font-family="Anton" font-size="90" fill="${C.sky}">${j + 1}</text>` : "")).join("") : "";
  const forBig = t >= forT0 ? G(T(540, 1400, wob(t, forT0 + 0.3, 4, 6, 5), pop(t, forT0, 0.35)), forT(150, { glow: bump(t, forT0, 0.7) }).svg) + sparks(t, forT0 + 0.2, 540, 1400, 8, 260, C.sky) : "";
  return cam(bg + pair + chip + nums + hand + forBig, tw(t, a, S.s5, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 5. «twenty twenty? واحد.. اتنين.. تلاتة.. لأ يا عم! دي مش عدد.. دي اسم سنة. يبقى since.» (Peek's shot)
function sTwenty(t) {
  const a = S.s5, q = LS(9) - 0.1, giveUp = W(9, 5) - 0.1, name = W(9, 12) - 0.1, sinceT0 = W(9, 15) - 0.08;
  const bg = study(t);
  const tagK = t >= name ? pop(t, name, 0.4) : 0;
  const chip = G(T(540, 400, wob(t, giveUp, 5, 6, 6), pop(t, q, 0.3)), tagK > 0.01
    ? `<g transform="scale(${n2(0.9 + 0.1 * tagK)})"><rect x="-230" y="-120" width="460" height="250" rx="30" fill="${C.ink}" opacity=".35" transform="translate(8 14)"/><rect x="-230" y="-120" width="460" height="250" rx="30" fill="${C.pink}"/><rect x="-230" y="-120" width="460" height="80" rx="30" fill="${C.pinkLo}"/><rect x="-200" y="-30" width="400" height="140" rx="16" fill="#fff"/><text y="70" text-anchor="middle" font-family="Anton" font-size="120" fill="${C.ink}">2020</text></g>`
    : `<rect x="-200" y="-60" width="400" height="124" rx="62" fill="${C.ink}" opacity=".35" transform="translate(8 10)"/><rect x="-200" y="-70" width="400" height="124" rx="62" fill="${C.cream}"/><text y="26" text-anchor="middle" font-family="Anton" font-size="96" fill="${C.ink}">2020?</text>`);
  const nums = [2, 3, 4].map((i, j) => (t >= W(9, i) - 0.05 && t < giveUp + 0.4 ? `<text x="${n2(380 + j * 160)}" y="${n2(700 - bump(t, W(9, i) - 0.05, 0.3) * 40)}" text-anchor="middle" font-family="Anton" font-size="90" fill="${C.sky}" opacity="${n2(t > giveUp ? 1 - (t - giveUp) / 0.4 : 1)}">${j + 1}</text>` : "")).join("")
    + (t >= W(9, 4) + 0.2 && t < giveUp + 0.4 ? `<text x="${n2(380 + 3 * 160 - 40)}" y="700" font-family="Anton" font-size="90" fill="${C.sky}" opacity="${n2(t > giveUp ? 1 - (t - giveUp) / 0.4 : 0.6)}">… 2020</text>` : "");
  const sweat = t >= giveUp ? 1 : 0;
  const track = [[a, { emote: "grin", gesture: "count", look: 0, lookY: -0.7 }], [W(9, 3), { emote: "neutral", gesture: "count", look: 0, lookY: -0.7 }, 0.2], [W(9, 4), { emote: "worried", gesture: "count", look: 0.2, lookY: -0.6, sweat: 0.5 }, 0.2],
    [giveUp, { emote: "annoyed", gesture: "facepalm", look: 0, lookY: 0, sweat: 1 }, 0.15], [W(9, 8), { emote: "serious", gesture: "point", look: 0, lookY: -0.8 }, 0.2], [sinceT0 - 0.05, { emote: "grin", gesture: "cheer", look: 0, lookY: 0 }, 0.15]];
  const sinceBig = t >= sinceT0 ? G(T(840, 1080, wob(t, sinceT0 + 0.3, 4, 6, 5), pop(t, sinceT0, 0.35)), sinceT(140, { glow: bump(t, sinceT0, 0.7) }).svg) + sparks(t, sinceT0 + 0.2, 840, 1080, 8, 240, C.pinkHi) : "";
  return cam(bg + chip + nums + pk(t, track, 460, 1420 - bump(t, giveUp, 0.3) * -20, 1.0, wob(t, giveUp, 5, 6, 4)) + sinceBig, tw(t, a, S.s6, 1.0, 1.04), 540, 900, 540, 900 + wob(t, giveUp, 6, 6, 8));
}

// ---------------------------------------------------------------- 6. the quick round (L10): two hours? for. graduation? since. seven o'clock? اوعى! … since.
const QUIZ = [{ w: [2, 4], txt: "two hours", ans: "for", ic: "watch" }, { w: [5, 6], txt: "graduation", ans: "since", ic: "cap" }, { w: [7, 17], txt: "seven o'clock", ans: "since", ic: "clock", trap: 9 }];
function qIcon(name, t) {
  if (name === "cap") return `<path d="M-90 -10 L0 -50 L90 -10 L0 30Z" fill="${C.ink}"/><path d="M-50 6 V40 C-20 60 20 60 50 40 V6 L0 28Z" fill="#2B2B38"/><path d="M60 -6 V40" stroke="${C.sun}" stroke-width="7"/><circle cx="60" cy="44" r="10" fill="${C.sun}"/>`;
  if (name === "watch") return G("scale(.32)", stopwatch(7200));
  return G("scale(.4)", clock(t, { hour: 7, minute: 0 }));
}
function sQuiz(t) {
  const a = S.s6, bg = study(t);
  let q = 0; for (let i = 0; i < 3; i++) if (t >= W(10, QUIZ[i].w[0]) - 0.15) q = i;
  const Q = QUIZ[q], t0 = W(10, Q.w[0]) - 0.15, tA = W(10, Q.w[1]) - 0.06, ans = t >= tA, trap = Q.trap ? W(10, Q.trap) - 0.1 : 1e9;
  const enter = pop(t, t0, 0.32), w = textW(Q.txt + "?", 100) + 320;
  const card = G(T(540, 520, wob(t, t0 + 0.3, 3, 6, 3) + wob(t, trap, 6, 6, 6), enter), `<rect x="${n2(-w / 2 + 12)}" y="-130" width="${n2(w)}" height="250" rx="60" fill="${C.ink}" opacity=".4"/><rect x="${n2(-w / 2)}" y="-142" width="${n2(w)}" height="250" rx="60" fill="${C.white}" ${t >= trap && !ans ? `stroke="${C.red}" stroke-width="12"` : ""}/>
    <g transform="translate(${n2(-w / 2 + 110)} -18)">${qIcon(Q.ic, t)}</g><text x="${n2(100)}" y="16" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="100" fill="${C.ink}">${esc(Q.txt)}?</text>`);
  const good = (which) => ans && Q.ans === which, dim = (which) => (ans && Q.ans !== which ? 0.25 : 1);
  const btn = (x, which, svg) => G(T(x, 860 + (good(which) ? -bump(t, tA, 0.35) * 40 : 0), 0, good(which) ? 1.15 : 1), `<g opacity="${dim(which)}">${svg}</g>`);
  const buttons = t >= a ? btn(330, "since", sinceT(120, { glow: good("since") ? 1 : 0 }).svg) + btn(750, "for", forT(120, { glow: good("for") ? 1 : 0 }).svg) : "";
  const sign = ans ? (Q.ans === "since" ? G(T(330, 1060, 0, pop(t, tA, 0.3) * 0.9), pinSvg(1)) : G(T(750, 1120, 0, pop(t, tA, 0.3) * 0.6), countHand(clamp((t - tA) / 0.4) * 2))) + sparks(t, tA + 0.1, Q.ans === "since" ? 330 : 750, 860, 7, 200, Q.ans === "since" ? C.pinkHi : C.sky) : "";
  const ring = !ans ? G(T(900, 300, 0, 0.7 * enter), timerRing(clamp(1 - (t - t0) / Math.max(0.3, Math.min(tA, trap) - t0)))) : G(T(900, 300, 0, 0.7 * pop(t, tA, 0.25)), check(1));
  // the trap: Peek pops in from the right on «اوعى!»
  let peek = "";
  if (t >= trap - 0.1 && t < tA + 0.6) { const inK = tw(t, trap - 0.1, trap + 0.15, 0, 1, E.outBack) * tw(t, tA + 0.2, tA + 0.6, 1, 0, E.in3);
    peek = pk(t, [[trap - 0.1, { emote: "surprised", gesture: "stop", look: -0.5, lookY: -0.6 }], [W(10, 10), { emote: "serious", gesture: "point", look: -0.6, lookY: -0.7 }, 0.2], [tA - 0.05, { emote: "grin", gesture: "cheer", look: -0.3 }, 0.15]], 1300 - 420 * inK, 1400, 0.8, -8 * inK); }
  return cam(bg + card + buttons + sign + ring + peek, tw(t, a, S.s7, 1.0, 1.03), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 6. «والاتنين ممكن ييجوا مع بعض: I've lived on Earth for three years.. since twenty twenty-three.»
function sEarth(t) {
  const a = S.s7, fx = W(11, 7) - 0.06, sx = W(11, 10) - 0.06, show = (i) => clamp((t - W(11, i) + 0.06) / 0.14);
  let stars = ""; for (let i = 0; i < 40; i++) { const k = 0.5 + 0.5 * Math.sin(t * 3 + i); stars += `<circle cx="${n2(rnd(i * 3.1) * 1080)}" cy="${n2(rnd(i * 7.7) * 1400)}" r="${n2(2 + rnd(i) * 4)}" fill="#fff" opacity="${n2(0.3 + 0.5 * k)}"/>`; }
  const planet = `<g transform="translate(540 2420) rotate(${n2(-8 + t * 3)})"><circle r="820" fill="${C.sky}" opacity=".18"/><circle r="800" fill="url(#gEarth)"/><g fill="#39C98A"><ellipse cx="-300" cy="-700" rx="170" ry="70"/><ellipse cx="240" cy="-740" rx="190" ry="60"/><ellipse cx="420" cy="-600" rx="90" ry="46"/><ellipse cx="-80" cy="-620" rx="90" ry="40"/></g></g>`;
  // the sentence written as said, two rows: "I've lived on Earth" / "for three years, since 2023."
  const r1 = sentenceCard(["I've", "lived", "on", "Earth"].map((w, i) => ({ txt: w, k: show(3 + i), color: C.cream })), { fs: 92 });
  const forPart = t >= fx ? G(T(-250, 0, 0, pop(t, fx, 0.3)), tile("for 3 years", { fs: 80, ...FOR }).svg) : "", sincePart = t >= sx ? G(T(260, 0, 0, pop(t, sx, 0.3)), tile("since 2023", { fs: 80, ...SINCE }).svg) : "";
  // a timeline over the planet: a ringed point (2023) and a blue bar from it to now
  const tl = t >= fx ? `<g transform="translate(0 ${n2(30 * (1 - pop(t, fx, 0.3)))})"><path d="M150 980 H930" stroke="${C.cream}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
    <rect x="250" y="955" width="${n2(600 * tw(t, fx, fx + 0.6, 0, 1, E.out3))}" height="50" rx="25" fill="${K.verb}"/><text x="900" y="1060" text-anchor="middle" font-family="Anton" font-size="44" fill="${C.cream}">NOW</text>
    ${t >= sx ? `<circle cx="250" cy="980" r="${n2(48 * pop(t, sx, 0.3))}" fill="none" stroke="${C.pink}" stroke-width="14"/><text x="250" y="1080" text-anchor="middle" font-family="Anton" font-size="52" fill="${C.pinkHi}">2023</text>` : ""}</g>` : "";
  const track = [[a, { emote: "proud", gesture: "hips", look: 0, lookY: -0.2 }], [fx, { emote: "grin", gesture: "present", look: -0.4, lookY: -0.5 }, 0.2], [sx, { emote: "proud", gesture: "point", look: -0.6, lookY: -0.4 }, 0.2]];
  return `<rect width="1080" height="1920" fill="url(#gEnd)"/>${stars}` + G(T(540, 360), r1) + G(T(540, 520), forPart + sincePart) + G(T(0, -190), tl) + planet + pk(t, track, 540, 1340, 0.86);
}

// ---------------------------------------------------------------- 7. «You've been saying it right for N seconds.. since this video started.»
function sRight(t) {
  const a = S.s8, n = D.lines[11].words, fx = W(12, 5) - 0.06, sx = n.findIndex((w) => /^since/.test(w.w)), st = sx >= 0 ? n[sx].s - 0.06 : LE(12) - 1;
  const bg = study(t);
  const sw = G(T(540, 620, wob(t, fx, 4, 6, 4), pop(t, a, 0.35) * (1 + bump(t, fx, 0.3) * 0.08)), stopwatch(t));
  const zero = t >= st ? G(T(540, 900, 0, pop(t, st, 0.3)), `<rect x="-150" y="-50" width="300" height="100" rx="50" fill="${C.pink}"/><text y="26" text-anchor="middle" font-family="Anton" font-size="70" fill="#fff">0:00 ▶</text>`) : "";
  let confetti = ""; if (t > fx) for (let i = 0; i < 26; i++) { const u = (t - fx) * (0.6 + rnd(i) * 0.6); confetti += `<rect x="${n2(100 + rnd(i * 2.1) * 880 + Math.sin(t * 3 + i) * 30)}" y="${n2(-40 + u * 520 + rnd(i * 4.4) * 200)}" width="18" height="30" rx="4" fill="${[C.pink, K.verb, C.sun, K.right][i % 4]}" transform="rotate(${n2(t * 200 + i * 40)} ${n2(100 + rnd(i * 2.1) * 880)} ${n2(-40 + u * 520)})"/>`; }
  const track = [[a, { emote: "grin", gesture: "present", look: 0 }], [fx, { emote: "proud", gesture: "cheer", look: 0 }, 0.15], [st, { emote: "grin", gesture: "point", look: 0, lookY: -0.6 }, 0.2]];
  return bg + confetti + sw + zero + pk(t, track, 540, 1480 - bump(t, fx, 0.35) * 40, 0.86);
}

// ---------------------------------------------------------------- 8. «املا الفراغ في الكومنتات: I've been waiting.. seven o'clock.»
const downArrow = (t, x, y, k) => k <= 0 ? "" : G(T(x, y + 18 * Math.abs(Math.sin(t * 4)), 0, k), `<circle r="70" fill="${C.pink}"/><path d="M0 -34 V28 M-26 4 L0 30 L26 4" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
function askBubble(t, x, y, k, show) {
  if (k <= 0) return "";
  const ar = ["املا", "الفراغ", "في", "الكومنتات"].map((w, i) => `<tspan fill="${C.pink}" fill-opacity="${n2(show(i))}">${w}</tspan>`).join(" ");
  const blink = 0.45 + 0.55 * Math.abs(Math.sin(t * 4));
  const en = sentenceCard([{ txt: "I've", k: show(4) }, { txt: "been", k: show(5) }, { txt: "waiting", k: show(6) }, { slot: 130, svg: `<rect x="-65" y="-8" width="130" height="14" rx="7" fill="${C.ink}" opacity="${n2(blink * show(6))}"/>` }, { txt: "7", k: show(7) }, { txt: "o'clock.", k: show(8) }], { fs: 60, gap: 14 });
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><path d="M120 150 l70 130 l-170 -110Z" fill="${C.cream}"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.ink}" opacity=".35" transform="translate(10 16)"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.cream}"/>
    <text y="-50" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="72">${ar}</text><g transform="translate(0 70)">${en}</g>
    <g transform="translate(-362 -182)"><rect x="-74" y="-46" width="148" height="92" rx="46" fill="${C.pink}"/>${[0, 1, 2].map((i) => `<circle cx="${-36 + i * 36}" cy="${n2(-8 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="12" fill="#fff"/>`).join("")}</g></g>`;
}
function sAsk(t) {
  const a = S.s9, q = W(13, 0) - 0.12, show = (i) => tw(t, W(13, i) - 0.05, W(13, i) + 0.08, 0, 1);
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [q, { emote: "sly", gesture: "point", look: 0, lookY: 0 }, 0.2], [W(13, 4) - 0.1, { emote: "skeptical", gesture: "presentHigh", look: -0.2, lookY: -0.8 }, 0.2], [LE(13) + 0.1, { emote: "wink", gesture: "point", look: 0 }, 0.2]];
  return cam(study(t), 1.02) + pk(t, track, 470, 1440, 0.98) + askBubble(t, 540, 520 + (t > q + 0.5 ? Math.sin(t * 4) * 5 : 0), pop(t, q - 0.05, 0.32), show) + downArrow(t, 880, 1120, pop(t, LE(13) - 0.1, 0.3));
}
function sEnd(t) {
  const a = S.end + 0.22, bellT = a + 0.05, swing = wob(t, bellT + 0.1, 2.4, 1.6, 26);
  const bell = G(T(540, 420, 0, 0.9 * pop(t, bellT, 0.35)), `<g transform="rotate(${n2(swing)} 0 -150)"><circle cx="0" cy="-158" r="22" fill="none" stroke="${C.sun}" stroke-width="12"/><path d="M-120 60 C-96 30 -96 -20 -90 -50 C-80 -110 -44 -140 0 -140 C44 -140 80 -110 90 -50 C96 -20 96 30 120 60Z" fill="${C.sun}"/><rect x="-140" y="56" width="280" height="30" rx="15" fill="#E0951A"/><circle cx="0" cy="104" r="26" fill="#E0951A"/></g>`);
  return endCard(t) + bell + askBubble(t, 540, 1000 + (t > a + 0.8 ? Math.sin(t * 5) * 6 : 0), pop(t, a + 0.3, 0.34), () => 1) + downArrow(t, 860, 1330, pop(t, a + 0.6, 0.3));
}

// ---------------------------------------------------------------- thumbnail
function thumb() {
  const t = 2.0, pkS = peekAt(100, [[0, { emote: "surprised", gesture: "shrug", look: 0, lookY: -0.5 }]], () => 0.5, { x: 560, y: 1420, s: 1.05, blinks: [], card: "" });
  return study(t) + G(T(540, 330), `<text y="70" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="200" fill="${C.cream}">منذ</text>`)
    + G(T(300, 720, -8), sinceT(170).svg) + G(T(790, 720, 8), forT(170).svg) + G(T(540, 720, 0, 1.2), `<text y="40" text-anchor="middle" font-family="Anton" font-size="120" fill="${C.sun}">?</text>`) + pkS;
}

// ---------------------------------------------------------------- the cut
export function frame(t) {
  if (t < 0) return DEFS + thumb();
  t = Math.max(0, Math.min(t, S.total - 1e-3));
  const whip = (t0, A, B, dir = 1) => { const k = tw(t, t0 - 0.16, t0 + 0.16, 0, 1, E.io3); let streak = ""; const b = bump(t, t0 - 0.16, 0.32); if (b > 0.05) for (let i = 0; i < 9; i++) streak += `<rect x="${n2(rnd(i * 3.3) * 1080 - 200)}" y="${n2(rnd(i * 7.1) * 1920)}" width="${n2(300 + rnd(i) * 500)}" height="${n2(6 + rnd(i * 2) * 10)}" rx="6" fill="#fff" opacity="${n2(0.25 * b)}"/>`;
    return `<g transform="translate(${n2(-1080 * k * dir)} 0)">${A(t)}</g><g transform="translate(${n2(1080 * (1 - k) * dir)} 0)">${B(t)}</g>${streak}`; };
  const iris = (t0, d, x, y, A, B, id) => { const r = tw(t, t0, t0 + d, 0, 1900, E.io3); return A(t) + circleClip(id, x, y, r, B(t)); };
  let s;
  if (t < S.s2) s = sHook(t);
  else if (t < S.s2 + 0.4) s = iris(S.s2, 0.4, 540 - 180, 650, sHook, sSplit, "i1");
  else if (t < S.s3 - 0.16) s = sSplit(t);
  else if (t < S.s3 + 0.16) s = whip(S.s3, sSplit, sDict);
  else if (t < S.s4) s = sDict(t);
  else if (t < S.s4 + 0.36) s = iris(S.s4, 0.36, PIN.x, PIN.y, sDict, sCount, "i2");
  else if (t < S.s5 - 0.16) s = sCount(t);
  else if (t < S.s5 + 0.16) s = whip(S.s5, sCount, sTwenty);
  else if (t < S.s6 - 0.16) s = sTwenty(t);
  else if (t < S.s6 + 0.16) s = whip(S.s6, sTwenty, sQuiz);
  else if (t < S.s7) s = sQuiz(t);
  else if (t < S.s7 + 0.4) { const k = tw(t, S.s7, S.s7 + 0.4, 0, 1, E.io3); s = `<g transform="translate(0 ${n2(1920 * k)})">${sQuiz(t)}</g><g transform="translate(0 ${n2(-1920 * (1 - k))})">${sEarth(t)}</g>`; }
  else if (t < S.s8) s = sEarth(t);
  else if (t < S.s8 + 0.36) s = iris(S.s8, 0.36, 540, 620, sEarth, sRight, "i3");
  else if (t < S.s9 - 0.16) s = sRight(t);
  else if (t < S.s9 + 0.16) s = whip(S.s9, sRight, sAsk);
  else if (t < S.end) s = sAsk(t);
  else if (t < S.end + 0.3) s = sAsk(t) + `<circle cx="540" cy="900" r="${n2(tw(t, S.end, S.end + 0.3, 0, 1900, E.in2))}" fill="#0C0822"/>`;
  else s = sEnd(t) + `<rect width="1080" height="1920" fill="#0C0822" opacity="${n2(tw(t, S.end + 0.3, S.end + 0.5, 1, 0))}"/>`;
  return DEFS + s + vignette + captions(t);
}
export const scenes = () => S;
