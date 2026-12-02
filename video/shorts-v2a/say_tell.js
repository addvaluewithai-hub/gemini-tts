// English Shorts s03 — said / told. Formula: a quiz hook -> Cambridge ("say does not take an indirect object"),
// explained in Arabic -> the plain picture (said and me are magnets that push apart: put "to" between; told and me
// stick) -> the test, with a trap that is the rule working (said TO me). Peek appears in shots only.
// W(line, word) is when that word starts in the cut voice track.
import { clamp, lerp, E, tw, kf, pop, unpop, wob, bump, rnd, n2, T, G, star } from "./kit.js";
import { C } from "./palette.js";
import { setDefs, stage, endCard, vignette } from "./sets.js";
import { propDefs } from "./props.js";
import { peekAt } from "./peekact.js";
import { K, textW, esc, tile, check, cross, squiggle, study, wordDefs, timerRing } from "./words.js";

let D, S, BL = [];
const W = (n, i) => D.lines[n - 1].words[i].s, WE = (n, i) => D.lines[n - 1].words[i].e, LS = (n) => D.lines[n - 1].t0, LE = (n) => D.lines[n - 1].t1;
const env = (t) => { const x = t * 60, i = Math.floor(x); if (i < 0 || i + 1 >= D.env.length) return 0; return lerp(D.env[i], D.env[i + 1], x - i); };
export function setup(data) {
  D = data;
  S = { s2: LS(3) - 0.16, s3: LS(5) - 0.16, s4: LS(7) - 0.16, s5: LS(8) - 0.16, s6: LS(9) - 0.16, s7: LS(10) - 0.16, s8: LS(11) - 0.16, end: D.voice_end + 0.3, total: D.total };
  BL = []; for (let i = 0, t = 0.9; t < D.total; i++) { BL.push(t); t += 1.9 + rnd(i * 5.3) * 2.2; }
  buildCaps();
}
const pk = (t, track, x, y, s, rot = 0) => peekAt(t, track, env, { x, y, s, rot, blinks: BL, card: "" });
const SAID = { fill: C.pink, lo: C.pinkLo, ink: "#fff" }, TOLD = { fill: K.verb, lo: K.verbLo, ink: C.ink }, ME = { fill: C.cream, lo: K.tileLo, ink: C.ink }, TO = { fill: C.sun, lo: K.ingLo, ink: C.ink };

// ---------------------------------------------------------------- captions
let CAPS = [];
const BIG = { 3: [[3, 9], [20, 22]], 4: [[8, 11]], 7: [[2, 4]], 8: [[2, 13], [20, 20]], 10: [[7, 11]], 11: [[0, 20]] };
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
  const y = t < S.s2 ? 1340 : t < S.s3 ? 1560 : t < S.s4 ? 1560 : t < S.s5 ? 1300 : t < S.s6 ? 1300 : t < S.s7 ? 1450 : t < S.s8 ? 900 : 1480;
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
const saidT = (fs = 110, o = {}) => tile("said", { fs, ...SAID, ...o }), toldT = (fs = 110, o = {}) => tile("told", { fs, ...TOLD, ...o }), meT = (fs = 110, o = {}) => tile("me", { fs, ...ME, ...o }), toT = (fs = 110, o = {}) => tile("to", { fs, ...TO, ...o });
// a white card with a line of English words; words: [{ txt, k, color }]; centred at the origin
function sentenceCard(words, { fs = 84, w = 940, h = 300, gap = 22 } = {}) {
  const ws = words.map((p) => (p.slot ? p.slot : textW(p.txt, fs))), Wd = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1); let x = -Wd / 2, out = "";
  words.forEach((p, i) => { const cx = x + ws[i] / 2; x += ws[i] + gap; if (p.slot) { out += G(T(cx, 0), p.svg || ""); return; }
    const k = p.k ?? 1; if (k > 0) out += `<text x="${n2(cx)}" y="${n2(fs * 0.34 + (1 - k) * 16)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${fs}" fill="${p.color || C.ink}" opacity="${n2(k)}">${esc(p.txt)}</text>`; });
  return out;
}


// ---------------------------------------------------------------- 1. the hook: «جاوب بسرعة: said ولا told؟» over "She ___ me she was busy."
// L2 «لو قلت said.. يبقى ترجمت «قالتلي» حرف بحرف.»
function hookCard(t, slotSvg, meGlow = 0) {
  const r1 = sentenceCard([{ txt: "She" }, { slot: 230, svg: slotSvg }, { txt: "me", color: meGlow > 0.3 ? K.verbLo : C.ink }], { fs: 92 });
  const r2 = sentenceCard([{ txt: "she" }, { txt: "was" }, { txt: "busy." }], { fs: 92 });
  return `<g transform="translate(540 ${n2(560 - tw(t, 0, 0.5, 30, 0, E.out3))})"><rect x="-470" y="-230" width="940" height="460" rx="56" fill="${C.ink}" opacity=".4" transform="translate(12 22)"/><rect x="-470" y="-230" width="940" height="460" rx="56" fill="${C.white}"/>
    <g transform="translate(0 -80)">${r1}</g><g transform="translate(0 90)">${r2}</g></g>`;
}
const blank = (t) => `<rect x="-110" y="-58" width="220" height="116" rx="26" fill="none" stroke="${C.ink}" stroke-width="7" stroke-dasharray="20 14" stroke-dashoffset="${n2(-t * 30)}" opacity=".7"/>`;
function sHook(t) {
  const bg = study(t), pick = 0.12, tSaid = W(2, 2) - 0.08, wrong = W(2, 6) - 0.1, arab = W(2, 5) - 0.1, ring0 = 0.1, ring1 = LS(2) + 0.1;
  const inSlot = t >= tSaid + 0.3, red = t >= wrong;
  const slotSvg = inSlot ? G(T(0, 0, wob(t, wrong, 6, 6, 8)), saidT(80, red ? { fill: K.wrong, lo: K.wrongLo } : {}).svg) : blank(t);
  const card = hookCard(t, slotSvg);
  const choice = (x, T0, svg, gone) => (t < T0 || gone ? "" : dropIn(t, T0, x, 1010, svg, { from: -300 }));
  const sx = lerp(330, 540 - 135, E.io3(clamp((t - tSaid) / 0.3))), sy = lerp(1010, 480, E.io3(clamp((t - tSaid) / 0.3)));
  const fly = t >= tSaid && !inSlot ? G(T(sx, sy, 0, lerp(1, 0.75, clamp((t - tSaid) / 0.3))), saidT(108).svg) : "";
  const choices = choice(330, pick, G(`scale(${n2(1 + 0.04 * Math.sin(t * 7))})`, saidT(108).svg), t >= tSaid) + choice(750, pick + 0.1, G(`scale(${n2(1 + 0.04 * Math.sin(t * 7 + 1.5))})`, toldT(108).svg), false);
  const ring = t >= ring0 && t < ring1 + 0.3 ? G(T(900, 300, 0, pop(t, ring0, 0.3) * unpop(t, ring1, 0.3)), timerRing(clamp(1 - (t - ring0) / (ring1 - ring0)))) : "";
  // «قالتلي» → "said me", word for word
  const lit = t >= arab ? G(T(290, 1150, -4, pop(t, arab, 0.3)), `<rect x="-170" y="-62" width="340" height="124" rx="62" fill="${C.cream}"/><text y="26" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="80" fill="${C.ink}">قالتلي</text>`)
    + `<path d="M480 1150 H560 m-20 -20 l20 20 l-20 20" fill="none" stroke="${C.cream}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(pop(t, arab + 0.2, 0.3))}"/>`
    + G(T(760, 1150, 4, pop(t, arab + 0.25, 0.3)), `<rect x="-170" y="-56" width="340" height="112" rx="56" fill="${K.wrong}"/><text y="24" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="76" fill="#fff">said me</text>`) : "";
  const stamp = red ? G(T(540 - 135, 420, 0, pop(t, wrong, 0.3) * 0.55), cross(1)) : "";
  const track = [[0, { emote: "sly", gesture: "pockets", look: -0.5, lookY: -0.7 }], [0.05, { emote: "grin", gesture: "point", look: -0.5, lookY: -0.8 }, 0.15], [W(1, 2), { emote: "grin", gesture: "present", look: 0, lookY: 0 }, 0.2],
    [LE(1) + 0.15, { emote: "smug", gesture: "chin", look: -0.3, lookY: -0.4 }, 0.3], [tSaid, { emote: "sly", gesture: "pockets", look: 0, lookY: 0 }, 0.2], [W(2, 3), { emote: "skeptical", gesture: "hips", look: 0 }, 0.2], [wrong - 0.05, { emote: "wink", gesture: "point", look: 0 }, 0.15]];
  return cam(bg + card + (t < arab ? choices : choice(750, pick + 0.1, toldT(108).svg, false)) + fly + lit + stamp + ring + pk(t, track, 840, 1600, 0.72), tw(t, 0, S.s2, 1.0, 1.04, E.out2), 540, 800, 540, 800 + wob(t, wrong, 6, 6, 8));
}

// ---------------------------------------------------------------- 2. Cambridge (L3–L4); no Peek
// L3 «قاموس Cambridge بيقول: say does not take an indirect object. يعني say مايجيش بعدها الشخص على طول. لو عايز تذكره: said to me.»
// L4 «و tell عادةً بييجي بعدها الشخص على طول: told me، told us.»
function sDict(t) {
  const a = S.s2, head = W(3, 0) - 0.1, q0 = W(3, 3) - 0.05, push = W(3, 12) - 0.1, toIn = W(3, 20) - 0.1, tell0 = W(4, 1) - 0.08, st1 = W(4, 8) - 0.1, st2 = W(4, 10) - 0.1;
  const bg = stage(t, { spot: 0.7, sx: 540, sy: 1350, sw: 560 }), show = (i) => tw(t, W(3, i) - 0.06, W(3, i) + 0.12, 0, 1);
  const quote = ["does", "not", "take", "an", "indirect", "object."];
  const card = t >= head ? G(T(0, 30 * (1 - pop(t, head, 0.4))), `<rect x="62" y="222" width="956" height="520" rx="50" fill="${C.ink}" opacity=".4"/><rect x="50" y="200" width="980" height="520" rx="50" fill="${C.white}"/>
    <path d="M50 250 a50 50 0 0 1 50 -50 H980 a50 50 0 0 1 50 50 V308 H50Z" fill="#1F2A44"/><rect x="92" y="226" width="56" height="62" rx="8" fill="${C.sun}"/><text x="172" y="278" font-family="Cairo" font-weight="900" font-size="54" fill="#fff">Cambridge Dictionary</text>`
    + (t >= q0 ? G(T(190, 400, 0, pop(t, q0, 0.3)), tile("say", { fs: 86, ...SAID }).svg) : "")
    + `<text x="300" y="430" font-family="Cairo" font-weight="900" font-size="70" fill="${C.ink}">${quote.slice(0, 3).map((w, j) => `<tspan fill-opacity="${n2(show(4 + j))}">${w}</tspan>`).join(" ")}</text>`
    + `<text x="110" y="530" font-family="Cairo" font-weight="900" font-size="70" fill="${C.ink}">${quote.slice(3).map((w, j) => `<tspan fill-opacity="${n2(show(7 + j))}" ${j > 0 ? `fill="${K.wrongLo}"` : ""}>${w}</tspan>`).join(" ")}</text>`
    + (t >= tell0 ? G(T(190, 630, 0, pop(t, tell0, 0.3)), tile("tell", { fs: 86, ...TOLD }).svg) + `<text x="300" y="658" font-family="Cairo" font-weight="900" font-size="70" fill="${C.ink}" opacity="${n2(pop(t, tell0 + 0.15, 0.3))}">+ <tspan fill="${K.verbLo}">a person</tspan> ✓</text>` : "")) : "";
  // under the card: "said" pushes "me" away; then "to" slides between; then told me / told us stick
  let demo = "";
  if (t >= push - 0.2 && t < tell0) { const gap = t < toIn ? 40 + 60 * bump(t, push, 0.5) + 30 * Math.abs(Math.sin(t * 10)) * (t > push ? 1 : 0) : lerp(130, 150, clamp((t - toIn) / 0.3));
    const sT = saidT(110), mT = meT(110), tT = toT(100), xs = 540 - gap / 2 - sT.w / 2, xm = 540 + gap / 2 + mT.w / 2;
    demo = G(T(t < toIn ? xs : lerp(xs, 540 - 75 - sT.w / 2 - 20, clamp((t - toIn) / 0.3)), 1000, -wob(t, push, 5, 6, 6)), sT.svg) + G(T(t < toIn ? xm : lerp(xm, 540 + 75 + mT.w / 2 + 20, clamp((t - toIn) / 0.3)), 1000, wob(t, push, 5, 6, 6)), mT.svg)
      + (t >= toIn ? G(T(540, kf(t, [[toIn, 700], [toIn + 0.35, 1000, E.outBounce]])), tT.svg) + sparks(t, toIn + 0.3, 540, 1000, 7, 200, C.sun) : (t > push ? `<path d="M520 940 q-30 60 0 120 M560 940 q30 60 0 120" fill="none" stroke="${K.wrong}" stroke-width="10" stroke-linecap="round" opacity=".8"/>` : "")); }
  else if (t >= tell0) { const snap = (y, t0, other) => t < t0 ? "" : (() => { const k = tw(t, t0, t0 + 0.25, 0, 1, E.outBack), tl = toldT(100), ot = tile(other, { fs: 100, ...ME }), Wd = tl.w + ot.w - 4;
      return G(T(540 - Wd / 2 + tl.w / 2 - (1 - k) * 120, y), tl.svg) + G(T(540 + Wd / 2 - ot.w / 2 + (1 - k) * 120, y), ot.svg) + sparks(t, t0 + 0.2, 540, y, 6, 160, C.sky); })();
    demo = snap(930, st1, "me") + snap(1120, st2, "us"); }
  return cam(bg + card + demo, tw(t, a, S.s3, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 3. magnets (L5) and the rule (L6); no Peek
// L5 «بالبلدي: said و me زي مغناطيسين بيزقّوا بعض.. لازم to في النص. أما told و me.. بيلزقوا.»  L6 «فلو لقيت شخص لازق في الفعل.. يبقى أكيد told.»
const magnet = (txt, o, pole = "S") => { const t = tile(txt, { fs: 120, ...o }); return { w: t.w, svg: t.svg }; };
function sMagnet(t) {
  const a = S.s3, m0 = W(5, 1) - 0.1, push = W(5, 6) - 0.08, toIn = W(5, 9) - 0.1, stick0 = W(5, 13) - 0.1, stick = W(5, 16) - 0.1, rule = LS(6) - 0.05;
  const bg = study(t);
  // row 1: said ⟷ me, pushing apart; then "to" drops between
  const sT = saidT(120), mT = meT(120), tT = toT(110);
  const g1 = t < push ? 60 : t < toIn ? 60 + 140 * E.outBack(clamp((t - push) / 0.35)) + 10 * Math.sin(t * 30) : lerp(200, tT.w + 50, clamp((t - toIn) / 0.3));
  const rowY = 520, x1 = 540 - g1 / 2 - sT.w / 2, x2 = 540 + g1 / 2 + mT.w / 2;
  const field = t >= push && t < toIn + 0.2 ? [0, 1, 2].map((i) => { const u = ((t * 1.5 + i / 3) % 1); return `<path d="M${n2(540 - 20 - u * 40)} ${rowY - 60} q${n2(-30 - u * 20)} 60 0 120 M${n2(540 + 20 + u * 40)} ${rowY - 60} q${n2(30 + u * 20)} 60 0 120" fill="none" stroke="${K.wrong}" stroke-width="8" stroke-linecap="round" opacity="${n2(1 - u)}"/>`; }).join("") : "";
  const row1 = t >= m0 ? G(T(x1, rowY, -wob(t, push, 5, 5, 8)), sT.svg) + G(T(x2, rowY, wob(t, push, 5, 5, 8)), mT.svg) + field
    + (t >= toIn ? G(T(540, kf(t, [[toIn, 200], [toIn + 0.38, rowY, E.outBounce]])), tT.svg) + sparks(t, toIn + 0.35, 540, rowY, 7, 220, C.sun) : "") : "";
  // row 2: told + me snap together
  const oT = toldT(120), m2 = meT(120), k = t >= stick ? E.outBack(clamp((t - stick) / 0.25)) : 0, Wd = oT.w + m2.w - 4;
  const row2 = t >= stick0 ? G(T(540 - Wd / 2 + oT.w / 2 - (1 - k) * 160, 860, 0, pop(t, stick0, 0.3)), oT.svg) + G(T(540 + Wd / 2 - m2.w / 2 + (1 - k) * 160, 860, 0, pop(t, stick0 + 0.08, 0.3)), m2.svg) + sparks(t, stick + 0.2, 540, 860, 8, 220, C.sky) : "";
  // L6: the rule, written as it is said
  const fin = (i) => tw(t, W(6, i) - 0.06, W(6, i) + 0.12, 0, 1);
  const ruleSvg = t >= rule ? `<text x="540" y="1180" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="86" fill="${C.cream}">${["شخص", "لازق", "في", "الفعل"].map((w, j) => `<tspan fill-opacity="${n2(fin(2 + j))}">${w}</tspan>`).join(" ")}</text>`
    + (fin(8) > 0 ? G(T(540, 1340, 0, pop(t, W(6, 8) - 0.08, 0.35)), `<text x="-150" y="30" text-anchor="middle" font-family="Anton" font-size="110" fill="${C.cream}">=</text>` + G(T(60, 0), toldT(130, { glow: bump(t, W(6, 8), 0.7) }).svg)) : "") : "";
  return cam(bg + row1 + row2 + ruleSvg, tw(t, a, S.s4, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 4. back to the hook (L7): «نرجع لجملتنا: She.. me.. me لازقة. يبقى told.»
function sBack(t) {
  const a = S.s4, glue = W(7, 5) - 0.1, ans = W(7, 7) - 0.08;
  const slotSvg = t >= ans ? G(T(0, kf(t, [[ans, -160], [ans + 0.3, 0, E.outBounce]])), toldT(80).svg) : blank(t);
  const glow = bump(t, glue, 1.0) + (t > glue + 1 ? 0.4 : 0);
  return cam(study(t) + hookCard(t + 1, slotSvg, glow) + (t >= glue ? `<ellipse cx="${n2(540 + (textW("She", 92) + 230 + textW("me", 92) + 44) / 2 - textW("me", 92) / 2)}" cy="480" rx="80" ry="66" fill="none" stroke="${K.verb}" stroke-width="10" opacity="${n2(pop(t, glue, 0.3))}"/>` : "")
    + (t >= ans + 0.3 ? G(T(900, 300, 0, pop(t, ans + 0.3, 0.3) * 0.8), check(1)) + sparks(t, ans + 0.3, 540, 480, 8, 260, C.sky) : ""), tw(t, a, S.s5, 1.0, 1.04), 540, 700, 540, 700);
}

// ---------------------------------------------------------------- 5. the quick round (L8), with the trap «He ___ to me?»
const QUIZ = [{ w: [2, 6], pre: "He", post: "me the news?", ans: "told" }, { w: [7, 10], pre: "She", post: "us everything?", ans: "told" }, { w: [11, 20], pre: "He", post: "to me?", ans: "said", trap: 14 }];
function sQuiz(t) {
  const a = S.s5, bg = study(t);
  let q = 0; for (let i = 0; i < 3; i++) if (t >= W(8, QUIZ[i].w[0]) - 0.15) q = i;
  const Q = QUIZ[q], t0 = W(8, Q.w[0]) - 0.15, tA = W(8, Q.w[1]) - 0.06, ans = t >= tA, trap = Q.trap ? W(8, Q.trap) - 0.1 : 1e9;
  const ansT = Q.ans === "told" ? toldT(84) : saidT(84);
  const slotSvg = ans ? G(T(0, kf(t, [[tA, -120], [tA + 0.3, 0, E.outBounce]])), ansT.svg) : blank(t);
  const parts = [{ txt: Q.pre }, { slot: 230, svg: slotSvg }, ...Q.post.split(" ").map((w) => ({ txt: w, color: Q.trap && w === "to" && t >= trap ? K.ingLo : C.ink }))];
  const w = 980, card = G(T(540, 520, wob(t, t0 + 0.3, 3, 6, 3) + wob(t, trap, 6, 6, 6), pop(t, t0, 0.32)), `<rect x="${-w / 2 + 12}" y="-118" width="${w}" height="250" rx="60" fill="${C.ink}" opacity=".4"/><rect x="${-w / 2}" y="-130" width="${w}" height="250" rx="60" fill="${C.white}" ${t >= trap && !ans ? `stroke="${C.red}" stroke-width="12"` : ""}/>${sentenceCard(parts, { fs: 84, gap: 18 })}`);
  const good = (which) => ans && Q.ans === which, dim = (which) => (ans && Q.ans !== which ? 0.25 : 1);
  const btn = (x, which, svg) => G(T(x, 860 + (good(which) ? -bump(t, tA, 0.35) * 40 : 0), 0, good(which) ? 1.15 : 1), `<g opacity="${dim(which)}">${svg}</g>`);
  const buttons = btn(330, "said", saidT(120, { glow: good("said") ? 1 : 0 }).svg) + btn(750, "told", toldT(120, { glow: good("told") ? 1 : 0 }).svg);
  const ring = !ans ? G(T(900, 300, 0, 0.7 * pop(t, t0, 0.32)), timerRing(clamp(1 - (t - t0) / Math.max(0.3, Math.min(tA, trap) - t0)))) : G(T(900, 300, 0, 0.7 * pop(t, tA, 0.25)), check(1));
  let peek = "";
  if (t >= trap - 0.1 && t < tA + 0.6) { const inK = tw(t, trap - 0.1, trap + 0.15, 0, 1, E.outBack) * tw(t, tA + 0.2, tA + 0.6, 1, 0, E.in3);
    peek = pk(t, [[trap - 0.1, { emote: "surprised", gesture: "stop", look: -0.5, lookY: -0.6 }], [W(8, 15), { emote: "serious", gesture: "point", look: -0.6, lookY: -0.7 }, 0.2], [tA - 0.05, { emote: "grin", gesture: "cheer", look: -0.3 }, 0.15]], 1300 - 420 * inK, 1400, 0.8, -8 * inK); }
  return cam(bg + card + buttons + ring + sparks(t, tA + 0.1, Q.ans === "said" ? 330 : 750, 860, 7, 200, Q.ans === "said" ? C.pinkHi : C.sky) + peek, tw(t, a, S.s6, 1.0, 1.03), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 6. the honest edge (L9): «ولو مفيش شخص خالص؟ دي حكاية تانية.. ليها فيديو لوحدها.»
function sEdge(t) {
  const a = S.s6, q = W(9, 1) - 0.1, next = W(9, 4) - 0.1;
  const slotP = `<rect x="-120" y="-70" width="240" height="140" rx="30" fill="none" stroke="${C.cream}" stroke-width="8" stroke-dasharray="20 14" stroke-dashoffset="${n2(-t * 30)}"/><circle cy="-14" r="24" fill="${C.cream}" opacity=".35"/><path d="M-40 46 C-36 10 36 10 40 46Z" fill="${C.cream}" opacity=".35"/>`;
  const row = t >= q ? G(T(540, 760, 0, pop(t, q, 0.3) * 1.3), G(T(-150, 0), tile("said / told", { fs: 80, fill: C.cream, lo: K.tileLo }).svg) + G(T(240, 0), slotP)) + G(T(540, 470, 0, pop(t, q + 0.2, 0.3)), `<text y="70" text-anchor="middle" font-family="Anton" font-size="260" fill="${C.sun}">?</text>`) : "";
  const film = t >= next ? G(T(540, 1100, Math.sin(t * 2) * 3, pop(t, next, 0.35) * 1.4), `<rect x="-230" y="-90" width="460" height="180" rx="24" fill="${C.ink}"/>${[...Array(6)].map((_, i) => `<rect x="${-200 + i * 72}" y="-76" width="40" height="22" rx="6" fill="${C.cream}" opacity=".5"/><rect x="${-200 + i * 72}" y="54" width="40" height="22" rx="6" fill="${C.cream}" opacity=".5"/>`).join("")}<path d="M-20 -30 L30 0 L-20 30Z" fill="${C.pink}"/>`) : "";
  return cam(study(t) + row + film, tw(t, a, S.s7, 1.0, 1.04), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 7. «ولو حد سألك اتعلمت ده منين؟ قوله: A little alien told me.» (Peek's shot)
function sAlien(t) {
  const a = S.s7, en0 = W(10, 7) - 0.06, show = (i) => clamp((t - W(10, i) + 0.06) / 0.14);
  const words = ["A", "little", "alien"].map((w, i) => ({ txt: w, k: show(7 + i), color: C.cream }));
  const st = W(10, 10) - 0.06, k = t >= W(10, 11) - 0.06 ? E.outBack(clamp((t - W(10, 11) + 0.06) / 0.25)) : 0;
  const oT = toldT(110), mT = meT(110), Wd = oT.w + mT.w - 4;
  const pair = (t >= st ? G(T(540 - Wd / 2 + oT.w / 2 - (1 - k) * 120, 560, 0, pop(t, st, 0.3)), oT.svg) : "") + (t >= W(10, 11) - 0.1 ? G(T(540 + Wd / 2 - mT.w / 2 + (1 - k) * 120, 560, 0, pop(t, W(10, 11) - 0.1, 0.3)), mT.svg) + sparks(t, W(10, 11) + 0.15, 540, 560, 8, 220, C.sky) : "");
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [W(10, 6), { emote: "sly", gesture: "chin", look: 0 }, 0.2], [en0, { emote: "proud", gesture: "hips", look: 0 }, 0.2], [W(10, 10), { emote: "wink", gesture: "point", look: 0 }, 0.15]];
  return cam(study(t) + G(T(540, 390), sentenceCard(words, { fs: 96 })) + pair + pk(t, track, 540, 1420, 1.0), tw(t, a, S.s8, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 8. «صحّحها في الكومنتات: My boss said me to wait.»
const downArrow = (t, x, y, k) => k <= 0 ? "" : G(T(x, y + 18 * Math.abs(Math.sin(t * 4)), 0, k), `<circle r="70" fill="${C.pink}"/><path d="M0 -34 V28 M-26 4 L0 30 L26 4" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
function askBubble(t, x, y, k, show, wrong = 0) {
  if (k <= 0) return "";
  const ar = ["صحّحها", "في", "الكومنتات"].map((w, i) => `<tspan fill="${C.pink}" fill-opacity="${n2(show(i))}">${w}</tspan>`).join(" ");
  const ws = ["My", "boss", "said", "me", "to", "wait."], fe = 66, wd = ws.map((w) => textW(w, fe)), gap = 16, Wd = wd.reduce((a, b) => a + b, 0) + gap * 5; let xx = -Wd / 2, en = "", sx = 0;
  ws.forEach((w, i) => { const cx = xx + wd[i] / 2; xx += wd[i] + gap; if (w === "said") sx = cx;
    en += `<text x="${n2(cx)}" y="70" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${fe}" fill="${w === "said" && wrong > 0 ? K.wrong : C.ink}" opacity="${n2(show(3 + i))}">${w}</text>`; });
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><path d="M120 150 l70 130 l-170 -110Z" fill="${C.cream}"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.ink}" opacity=".35" transform="translate(10 16)"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.cream}"/>
    <text y="-50" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="80">${ar}</text>${en}<g transform="translate(${n2(sx)} 96)">${squiggle(textW("said", fe) + 10, wrong, t)}</g>
    <g transform="translate(-362 -182)"><rect x="-74" y="-46" width="148" height="92" rx="46" fill="${C.pink}"/>${[0, 1, 2].map((i) => `<circle cx="${-36 + i * 36}" cy="${n2(-8 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="12" fill="#fff"/>`).join("")}</g></g>`;
}
function sAsk(t) {
  const a = S.s8, q = W(11, 0) - 0.12, show = (i) => tw(t, W(11, i) - 0.05, W(11, i) + 0.08, 0, 1);
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [q, { emote: "sly", gesture: "point", look: 0, lookY: 0 }, 0.2], [W(11, 3) - 0.1, { emote: "skeptical", gesture: "presentHigh", look: -0.2, lookY: -0.8 }, 0.2], [LE(11) + 0.1, { emote: "wink", gesture: "point", look: 0 }, 0.2]];
  return cam(study(t), 1.02) + pk(t, track, 470, 1440, 0.98) + askBubble(t, 540, 520 + (t > q + 0.5 ? Math.sin(t * 4) * 5 : 0), pop(t, q - 0.05, 0.32), show, tw(t, W(11, 5) + 0.1, W(11, 5) + 0.45, 0, 1)) + downArrow(t, 880, 1120, pop(t, LE(11) - 0.1, 0.3));
}
function sEnd(t) {
  const a = S.end + 0.22, bellT = a + 0.05, swing = wob(t, bellT + 0.1, 2.4, 1.6, 26);
  const bell = G(T(540, 420, 0, 0.9 * pop(t, bellT, 0.35)), `<g transform="rotate(${n2(swing)} 0 -150)"><circle cx="0" cy="-158" r="22" fill="none" stroke="${C.sun}" stroke-width="12"/><path d="M-120 60 C-96 30 -96 -20 -90 -50 C-80 -110 -44 -140 0 -140 C44 -140 80 -110 90 -50 C96 -20 96 30 120 60Z" fill="${C.sun}"/><rect x="-140" y="56" width="280" height="30" rx="15" fill="#E0951A"/><circle cx="0" cy="104" r="26" fill="#E0951A"/></g>`);
  return endCard(t) + bell + askBubble(t, 540, 1000 + (t > a + 0.8 ? Math.sin(t * 5) * 6 : 0), pop(t, a + 0.3, 0.34), () => 1, 1) + downArrow(t, 860, 1330, pop(t, a + 0.6, 0.3));
}

// ---------------------------------------------------------------- thumbnail
function thumb() {
  const pkS = peekAt(100, [[0, { emote: "surprised", gesture: "shrug", look: 0, lookY: -0.5 }]], () => 0.5, { x: 560, y: 1420, s: 1.05, blinks: [], card: "" });
  return study(2) + G(T(330, 560, -8), saidT(170).svg) + G(T(780, 560, 8), toldT(170).svg) + G(T(540, 800, 0, 1.2), `<text y="40" text-anchor="middle" font-family="Anton" font-size="120" fill="${C.sun}">?</text>`) + pkS;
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
  else if (t < S.s2 + 0.4) s = iris(S.s2, 0.4, 540, 560, sHook, sDict, "i1");
  else if (t < S.s3 - 0.16) s = sDict(t);
  else if (t < S.s3 + 0.16) s = whip(S.s3, sDict, sMagnet);
  else if (t < S.s4) s = sMagnet(t);
  else if (t < S.s4 + 0.36) s = iris(S.s4, 0.36, 540, 1340, sMagnet, sBack, "i2");
  else if (t < S.s5 - 0.16) s = sBack(t);
  else if (t < S.s5 + 0.16) s = whip(S.s5, sBack, sQuiz);
  else if (t < S.s6) s = sQuiz(t);
  else if (t < S.s6 + 0.36) s = iris(S.s6, 0.36, 540, 700, sQuiz, sEdge, "i3");
  else if (t < S.s7 - 0.16) s = sEdge(t);
  else if (t < S.s7 + 0.16) s = whip(S.s7, sEdge, sAlien);
  else if (t < S.s8 - 0.16) s = sAlien(t);
  else if (t < S.s8 + 0.16) s = whip(S.s8, sAlien, sAsk);
  else if (t < S.end) s = sAsk(t);
  else if (t < S.end + 0.3) s = sAsk(t) + `<circle cx="540" cy="900" r="${n2(tw(t, S.end, S.end + 0.3, 0, 1900, E.in2))}" fill="#0C0822"/>`;
  else s = sEnd(t) + `<rect width="1080" height="1920" fill="#0C0822" opacity="${n2(tw(t, S.end + 0.3, S.end + 0.5, 1, 0))}"/>`;
  return DEFS + s + vignette + captions(t);
}
export const scenes = () => S;
