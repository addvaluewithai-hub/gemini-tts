// English Shorts s01 — "I look forward to hear from you": the Short, scene by scene. Peek alone; the words are the
// props. Every action is timed to a spoken word: W(line, word) is when that word starts in the cut voice track.
import { clamp, lerp, E, tw, kf, pop, unpop, wob, bump, on, rnd, noise, n2, T, G, star } from "./kit.js";
import { C } from "./palette.js";
import { setDefs, stage, endCard, vignette } from "./sets.js";
import { propDefs, sparkle, motes } from "./props.js";
import { peekAt } from "./peekact.js";
import { K, textW, esc, tile, row, fedora, check, cross, strike, squiggle, slot, tag, icon, exampleCard, emailCard, chalkboard, study, wordDefs } from "./words.js";

let D, S, BL = [];
const W = (n, i) => D.lines[n - 1].words[i].s, WE = (n, i) => D.lines[n - 1].words[i].e, LS = (n) => D.lines[n - 1].t0, LE = (n) => D.lines[n - 1].t1;
const env = (t) => { const x = t * 60, i = Math.floor(x); if (i < 0 || i + 1 >= D.env.length) return 0; return lerp(D.env[i], D.env[i + 1], x - i); };
export function setup(data) {
  D = data;
  S = { s2: LS(3) - 0.16, s3: LS(4) - 0.14, s4: LS(6) - 0.16, s5: LS(7) - 0.14, s6: LS(8) - 0.16, s7: LS(9) - 0.14, s8: LS(10) - 0.16, end: D.voice_end + 0.3, total: D.total };
  BL = []; for (let i = 0, t = 0.9; t < D.total; i++) { BL.push(t); t += 1.9 + rnd(i * 5.3) * 2.2; }
  buildCaps();
}
const pk = (t, track, x, y, s, rot = 0) => peekAt(t, track, env, { x, y, s, rot, blinks: BL, card: "" });

// ---------------------------------------------------------------- captions: the spoken words, a few at a time
// Words already written large on screen as they are said (the email sentence, the correction, the trick sentence,
// the example cards, the rule, the question) are not captioned a second time.
let CAPS = [];
const BIG = { 1: [[6, 12]], 2: [[0, 2]], 6: [[7, 12]], 7: [[3, 13], [15, 21]], 8: [[0, 8]], 10: [[0, 8]] };
const clean = (w) => w.replace(/[«»]/g, "").replace(/[.،:!]+$/g, "").replace(/\.\.$/, "");
function buildCaps() {
  CAPS = [];
  for (const L of D.lines) {
    const skip = BIG[L.n] || []; let cur = [], mine = [];
    const flush = (hard) => { if (cur.length) { mine.push({ words: cur, hard }); cur = []; } };
    L.words.forEach((w, i) => { if (skip.some(([a, b]) => i >= a && i <= b)) { flush(true); return; }
      cur.push({ s: w.s, e: w.e, txt: clean(w.w) }); const soft = /(\.\.|[،:])$/.test(w.w), hard = !soft && /[.؟!]$/.test(w.w);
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
  const y = t < S.s2 ? 1075 : t < S.s3 ? 1560 : t < S.s4 ? 1225 : t < S.s5 ? 1175 : t < S.s6 ? 1040 : t < S.s7 ? 1480 : t < S.s8 ? 1290 : 1480;
  return `<g transform="translate(540 ${y}) scale(${n2(k)})"><rect x="${n2(-wd / 2 - 46)}" y="${n2(-fs * 0.86)}" width="${n2(wd + 92)}" height="${n2(fs * 1.5)}" rx="${n2(fs * 0.42)}" fill="${C.ink}" opacity=".72"/>
    <text y="${n2(fs * 0.2)}" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="${n2(fs)}">${spans}</text></g>`;
}

const DEFS = `<defs>${setDefs}${propDefs}${wordDefs}</defs>`;
const circleClip = (id, x, y, r, inner) => `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
const cam = (inner, s, fx = 540, fy = 960, tx = 540, ty = 960, rot = 0) => `<g transform="translate(${n2(tx)} ${n2(ty)}) rotate(${n2(rot)}) scale(${n2(s)}) translate(${n2(-fx)} ${n2(-fy)})">${inner}</g>`;
const flash = (t, t0, d = 0.12, color = "#fff") => { const k = 1 - clamp((t - t0) / d); return t >= t0 && k > 0 ? `<rect width="1080" height="1920" fill="${color}" opacity="${n2(k * 0.7)}"/>` : ""; };
// a tile that drops in at t0 and lands with a bounce and a squash
const dropIn = (t, t0, x, y, svg, { from = -260, rot = 0, d = 0.42 } = {}) => {
  if (t < t0) return ""; const yy = kf(t, [[t0, y + from], [t0 + d, y, E.outBounce]]), sq = wob(t, t0 + d * 0.45, 5, 7, 0.12);
  return G(T(x, yy, rot + wob(t, t0 + d * 0.5, 3, 6, 4)), G(`scale(${n2(1 + sq)} ${n2(1 - sq)})`, svg));
};
const sparks = (t, t0, x, y, n = 6, r = 120, c = "#fff") => { if (t < t0 || t > t0 + 0.7) return ""; const k = (t - t0) / 0.7; let s = "";
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.3, d = r * E.out3(k); s += `<path d="${star(26 * (1 - k) + 4)}" transform="translate(${n2(x + Math.cos(a) * d)} ${n2(y + Math.sin(a) * d)})" fill="${c}"/>`; } return s; };

// ---------------------------------------------------------------- 1. the hook: the last line of an email
// L1 «آخر سطر في إيميلات ناس كتير: I look forward to hear from you. فيه غلطة. شايفها؟»  L2 «hear. المفروض hearing.»
const CARD = { x: 90, y: 190, w: 900, h: 780 }, R1 = 730, R2 = 868, FS1 = 96;
function sentence(t) {
  // row 1: I look forward to — row 2: hear(ing) from you.   Each word types in on its own word time.
  const show = (i) => clamp((t - W(1, i) + 0.06) / 0.14), r1 = ["I", "look", "forward", "to"];
  const g1 = r1.map((w) => textW(w, FS1)), gap = 26, w1 = g1.reduce((a, b) => a + b, 0) + gap * 3; let x = 540 - w1 / 2, out = "";
  r1.forEach((w, i) => { const k = show(6 + i), cx = x + g1[i] / 2; x += g1[i] + gap; if (k <= 0) return;
    out += `<text x="${n2(cx)}" y="${n2(R1 + (1 - k) * 18)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${FS1}" fill="${C.ink}" opacity="${n2(k)}">${w}</text>`; });
  // the corrected word grows from "hear" to "hearing"
  const fix = t >= W(2, 2) - 0.05, hw = textW("hear", FS1), ingw = textW("ing", FS1), grow = tw(t, W(2, 2) - 0.05, W(2, 2) + 0.25, 0, ingw, E.outBack);
  const fw = textW("from", FS1), yw = textW("you.", FS1), w2 = hw + grow + fw + yw + gap * 2; let x2 = 540 - w2 / 2;
  const kh = show(10), hx = x2 + (hw + grow) / 2; x2 += hw + grow + gap;
  const fx = x2 + fw / 2; x2 += fw + gap; const yx = x2 + yw / 2;
  const red = t >= W(2, 0) - 0.08 && !fix, shake = t >= W(2, 0) - 0.08 && t < W(2, 2) ? Math.sin(t * 60) * 7 * clamp(1 - (t - W(2, 0)) / 0.6, 0.15, 1) : 0;
  if (kh > 0) {
    const sk = tw(t, W(2, 0), W(2, 0) + 0.35, 0, 1, E.out2) * (fix ? tw(t, W(2, 2) - 0.1, W(2, 2) + 0.05, 1, 0) : 1);
    out += G(T(hx + shake, R1 + 0 + R2 - R1), `${fix ? `<rect x="${n2(-(hw + grow) / 2 + hw - 6)}" y="${n2(-FS1 * 0.86)}" width="${n2(grow + 14)}" height="${n2(FS1 * 1.16)}" rx="18" fill="${K.ing}" opacity="${n2(clamp(grow / ingw))}"/>` : ""}
      <text x="${n2(-(hw + grow) / 2)}" y="${n2((1 - kh) * 18)}" font-family="Cairo" font-weight="900" font-size="${FS1}" fill="${red ? K.wrong : C.ink}" opacity="${n2(kh)}">hear${fix ? `<tspan>${"ing".slice(0, Math.round(clamp(grow / ingw) * 3))}</tspan>` : ""}</text>
      <g transform="translate(${n2(-(hw + grow) / 2 + hw / 2)} -26)">${strike(hw + 10, sk)}</g>`);
  }
  [["from", fx, 11], ["you.", yx, 12]].forEach(([w, cx, i]) => { const k = show(i); if (k > 0) out += `<text x="${n2(cx)}" y="${n2(R2 + (1 - k) * 18)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${FS1}" fill="${C.ink}" opacity="${n2(k)}">${w}</text>`; });
  // the typing cursor
  const last = [6, 7, 8, 9, 10, 11, 12].filter((i) => t >= W(1, i)).pop();
  if (t < W(1, 13) && t > 0.2) { const cxp = last === undefined ? 540 - w1 / 2 - 20 : last <= 9 ? 540 + w1 / 2 + 14 : last === 10 ? hx + hw / 2 + 14 : last === 11 ? fx + fw / 2 + 14 : yx + yw / 2 + 14;
    const cyp = last === undefined || last <= 8 ? R1 : R2; if (Math.sin(t * 12) > -0.2) out += `<rect x="${n2(cxp)}" y="${n2(cyp - 78)}" width="9" height="96" rx="4" fill="${C.pink}"/>`; }
  if (fix) out += sparks(t, W(2, 2) + 0.1, hx + hw / 2 + 40, R2 - 40, 7, 170, K.ing);
  return { svg: out, hx, hw };
}
function sHook(t) {
  const bg = study(t);
  const lift = tw(t, 0, 0.6, 30, 0, E.out3), card = G(T(0, lift), emailCard(t, { ...CARD, lines: 3 }));
  // a «sign-off» line: the last line of the email, under a faint "regards" and the signature bars
  const s = sentence(t);
  // the Send button waits at the bottom of the card (this is the line just before you press it)
  const sendK = 1 + 0.04 * Math.sin(t * 5), send = G(T(CARD.x + CARD.w - 200, CARD.y + 60 + lift, 0, sendK * 0.8), `<rect x="-100" y="-38" width="200" height="76" rx="38" fill="${C.blue}"/><path d="M-30 -18 L34 0 L-30 18 L-18 0Z" fill="#fff"/>`);
  // «فيه غلطة»: a red badge on the card's corner
  const fixT = W(2, 2) + 0.2, bx = CARD.x + CARD.w - 70, by = CARD.y + 66;
  const badge = t >= W(1, 13) - 0.05 && t < fixT ? G(T(bx, by, wob(t, W(1, 13), 4, 5, 12), pop(t, W(1, 13) - 0.05, 0.3) * unpop(t, fixT - 0.12, 0.12)), `<circle r="48" fill="${K.wrong}"/><rect x="-8" y="-28" width="16" height="36" rx="8" fill="#fff"/><circle cy="22" r="9" fill="#fff"/>`)
    : t >= fixT ? G(T(bx, by, 0, pop(t, fixT, 0.32) * 0.72), check(1)) + sparks(t, fixT, bx, by, 6, 110) : "";
  // «شايفها؟»: a magnifier wanders over the sentence in the pause, lands on "hear" exactly as it is said
  const m0 = W(1, 15), land = W(2, 0) - 0.12, outT = W(2, 1) + 0.1;
  let mag = "";
  if (t > m0 - 0.1 && t < outT + 0.4) {
    const p = clamp((t - m0) / (land - m0)), wander = (1 - p) * 120;
    const mx = lerp(840, s.hx, E.io3(p)) + Math.sin(t * 5.3) * wander, my = lerp(1100, R2 - 30, E.io3(p)) + Math.cos(t * 4.1) * wander * 0.5 + (t > outT ? tw(t, outT, outT + 0.4, 0, 900, E.in3) : 0);
    const ms = pop(t, m0 - 0.1, 0.3);
    mag = G(T(mx, my, -24, ms), `<rect x="62" y="70" width="40" height="190" rx="20" fill="${C.pink}" transform="rotate(-38)"/><circle r="120" fill="#C9F1FF" opacity=".28"/><circle r="120" fill="none" stroke="${C.ink}" stroke-width="22"/><circle r="120" fill="none" stroke="${C.pinkHi}" stroke-width="10"/><path d="M-70 -40 A90 90 0 0 1 -30 -84" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`);
  }
  const track = [[0, { emote: "thinking", gesture: "chin", look: -0.55, lookY: -0.7 }], [W(1, 6) - 0.1, { emote: "neutral", look: -0.6, lookY: -0.8 }, 0.25],
    [W(1, 13) - 0.1, { emote: "sly", gesture: "point", look: -0.5, lookY: -0.7 }, 0.2], [W(1, 15) - 0.08, { emote: "skeptical", gesture: "present", look: 0, lookY: 0 }, 0.2],
    [LE(1) + 0.25, { emote: "smug", gesture: "chin", look: 0.1, lookY: -0.1 }, 0.3], [W(2, 0) - 0.15, { emote: "surprised", gesture: "point", look: -0.6, lookY: -0.8 }, 0.14],
    [W(2, 1), { emote: "serious", gesture: "point", look: -0.4, lookY: -0.5 }, 0.2], [W(2, 2) - 0.05, { emote: "grin", gesture: "cheer", look: 0, lookY: 0 }, 0.18], [LE(2) + 0.2, { emote: "smug", gesture: "pockets" }, 0.25]];
  const hop = bump(t, W(2, 2) - 0.05, 0.4) * 40;
  const p = pk(t, track, 800, 1470 - hop, 0.82);
  return cam(bg + card + send + s.svg + badge + p + mag, tw(t, 0, S.s2, 1.0, 1.05, E.out2), 540, 760, 540, 760 + wob(t, W(2, 0), 6, 6, 8));
}

// ---------------------------------------------------------------- 2. the objection: «إزاي؟ ما احنا اتعلمنا إن بعد to.. فعل عادي!»
function sObject(t) {
  const a = S.s2, wall = `<rect width="1080" height="1920" fill="${C.teal0}"/><rect width="1080" height="1920" fill="url(#pTile)" opacity=".5"/><rect y="1500" width="1080" height="420" fill="#08343E"/>`;
  const board = chalkboard(110, 210, 860, 560);
  const write = (txt, x, y, t0, fs, rtl = false) => { const k = tw(t, t0 - 0.05, t0 + 0.3, 0, 1, E.lin); if (k <= 0) return ""; const w = textW(txt, fs) + 20;
    return `<clipPath id="ck${n2(x)}"><rect x="${n2(rtl ? x + w / 2 - w * k : x - w / 2)}" y="${n2(y - fs)}" width="${n2(w * k)}" height="${n2(fs * 1.4)}"/></clipPath><g clip-path="url(#ck${n2(x)})"><text x="${n2(x)}" y="${n2(y)}" text-anchor="middle" ${rtl ? 'direction="rtl" ' : ""}font-family="Cairo" font-weight="900" font-size="${fs}" fill="${K.chalk}" opacity=".93">${txt}</text></g>`; };
  const chalk = write("to", 300, 540, W(3, 6), 170) + write("+", 520, 530, W(3, 6) + 0.25, 130) + write("فعل", 760, 540, W(3, 7), 160, true)
    + (t > W(3, 8) ? `<path d="M220 640 C400 680 700 610 870 650" fill="none" stroke="${K.chalk}" stroke-width="12" stroke-linecap="round" opacity=".85" stroke-dasharray="700" stroke-dashoffset="${n2(700 * (1 - tw(t, W(3, 8), W(3, 8) + 0.3, 0, 1)))}"/>` : "");
  const dust = motes(t, 14, K.chalk, { seed: 11, speed: 10, size: 4, op: 0.35, y0: 220, h: 560, x0: 110, w: 860 });
  const track = [[a, { emote: "annoyed", gesture: "pockets", look: 0 }], [W(3, 0) - 0.1, { emote: "surprised", gesture: "shrug", look: 0, lookY: -0.1 }, 0.14],
    [W(3, 1), { emote: "annoyed", gesture: "count", look: 0.3 }, 0.2], [W(3, 6) - 0.12, { emote: "annoyed", gesture: "point", look: -0.5, lookY: -0.8 }, 0.18],
    [W(3, 8) - 0.08, { emote: "furious", gesture: "shrug", look: 0, lookY: 0 }, 0.14], [LE(3) + 0.15, { emote: "annoyed", gesture: "hips" }, 0.2]];
  const jump = bump(t, W(3, 0) - 0.1, 0.36) * 60 + bump(t, W(3, 8) - 0.08, 0.3) * 30;
  const p = pk(t, track, 540, 1360 - jump, 1.42, wob(t, W(3, 0), 5, 6, 3));
  return cam(wall + board + chalk + dust + p, tw(t, a, S.s3, 1.04, 1.0), 540, 900, 540 + wob(t, W(3, 0), 7, 7, 10), 900);
}

// ---------------------------------------------------------------- 3. the two "to"s: L4 «صح. to go، to eat. بس دي to تانية خالص.. لابسة نفس الهدوم.»
// L5 «دي معناها «إلى».. حرف جر. وبعده الفعل بياخد ing.»
const TFS = 124;
function sTiles(t) {
  const a = S.s3, lone = W(4, 7) - 0.1, dress = W(4, 10) - 0.08, off = W(5, 0) - 0.05, ila = W(5, 2) - 0.05, harf = W(5, 3) - 0.05, verb = W(5, 6) - 0.12, ing = W(5, 8) - 0.06;
  const sx = kf(t, [[a, 540], [lone, 540], [lone + 0.4, 700, E.io3], [verb, 700], [verb + 0.4, 580]]);
  const bg = stage(t, { spot: 1, sx, sy: 1120, sw: 480 });
  // the two pairs: "to go", "to eat" (left), which slide away and dim when the other "to" arrives
  const side = tw(t, W(4, 5) - 0.1, W(4, 5) + 0.35, 0, 1), fade = tw(t, W(5, 5) - 0.2, W(5, 5) + 0.3, 1, 0);
  const px = lerp(540, 215, side), ps = lerp(1, 0.6, side), hatOn = (t0) => (t >= t0 ? G(T(0, -78 - 30 * (1 - pop(t, t0, 0.32)), -10, pop(t, t0, 0.32) * 0.66), fedora(1)) : "");
  const pair = (y, t1, t2, w2, hat) => {
    const toT = tile("to", { fs: TFS }), vT = tile(w2, { fs: TFS, fill: K.verb, lo: K.verbLo }), gap = 14, Wd = toT.w + vT.w + gap;
    const snap = t >= t2 + 0.3 ? 1 : 0, x1 = -Wd / 2 + toT.w / 2, x2 = Wd / 2 - vT.w / 2;
    return G(T(px, y, 0, ps), dropIn(t, t1, x1 - 20 * (1 - snap), 0, toT.svg + (hat ? hatOn(dress + 0.12) : "")) + dropIn(t, t2, x2 + 20 * (1 - snap), 0, vT.svg));
  };
  const pairs = fade > 0.01 ? `<g opacity="${n2(fade * lerp(1, 0.55, side))}">${pair(lerp(560, 430, side), W(4, 1) - 0.1, W(4, 2) - 0.1, "go", true)}${pair(lerp(840, 640, side), W(4, 3) - 0.1, W(4, 4) - 0.1, "eat", false)}</g>` : "";
  // the other "to": arrives in the same clothes (the hat), then the disguise comes off and it is a preposition
  const reveal = tw(t, off, off + 0.3, 0, 1), ly = 800, VFS = 150;
  const lt = tile("to", { fs: 180, fill: reveal > 0.5 ? K.prep : K.tile, lo: reveal > 0.5 ? K.prepLo : K.tileLo, glow: bump(t, off, 0.6) });
  const hearT = tile("hear", { fs: VFS, fill: K.verb, lo: K.verbLo }), ingT = tile("ing", { fs: VFS, fill: K.ing, lo: K.ingLo, glow: bump(t, ing, 0.7) });
  const tot = lt.w + 24 + hearT.w + ingT.w - 6, fx0 = 540 - tot / 2 + lt.w / 2;
  const lx = kf(t, [[lone, 760], [verb, 760], [verb + 0.35, fx0, E.io3]]);
  let hat = "";
  if (t >= dress) { const fly = t >= off ? (t - off) : 0, hx = fly * 900, hy = -100 - 26 * (1 - pop(t, dress, 0.32)) - fly * 1400 + fly * fly * 900;
    hat = G(T(hx, hy - 30, -10 + fly * 400, pop(t, dress, 0.32) * 1.2), fedora(1)); }
  const arrow = t >= ila ? G(T(0, -280, 0, pop(t, ila, 0.34) * 1.15), `<rect x="-170" y="-62" width="340" height="124" rx="62" fill="${C.ink}" opacity=".5"/><text x="50" y="30" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="86" fill="${C.cream}">إلى</text><path d="M-150 0 H-60 M-90 -30 L-56 0 L-90 30" fill="none" stroke="${C.sun}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" transform="translate(${n2(Math.sin(t * 6) * 6)} 0)"/>`) : "";
  const tg = t >= harf ? G(T(0, 100), tag("حرف جر", 6 * Math.sin((t - harf) * 3.2) * Math.exp(-(t - harf) * 0.9) + 2 * Math.sin(t * 1.7) + 30 * (1 - pop(t, harf, 0.4)), 80)) : "";
  const loneSvg = t >= lone ? dropIn(t, lone, lx, ly, lt.svg + hat + arrow + tg, { from: -420 }) : "";
  // the verb "hear" slides in after it, then "ing" clicks on
  const vx = kf(t, [[verb + 0.2, 1400], [verb + 0.55, fx0 + lt.w / 2 + 24 + hearT.w / 2, E.outBack]]), click = t >= ing ? kf(t, [[ing, -300], [ing + 0.28, 0, E.outBack]]) : -300;
  const verbSvg = t >= verb + 0.2 ? G(T(vx, ly + (lone <= t ? 0 : 0)), hearT.svg) + (t >= ing ? G(T(vx + hearT.w / 2 + ingT.w / 2 - 6, ly + click, wob(t, ing + 0.28, 5, 6, 6)), ingT.svg) + sparks(t, ing + 0.25, vx + hearT.w / 2, ly, 8, 220, K.ing) : "") : "";
  // Peek, small, bottom-left: nods, watches, touches his own hat at «لابسة نفس الهدوم»
  const track = [[a, { emote: "grin", gesture: "pockets", look: 0.3, lookY: -0.4, bobY: 0 }], [W(4, 0) + 0.05, { emote: "grin", look: 0.3, lookY: -0.2, bobY: 14 }, 0.12], [W(4, 0) + 0.25, { emote: "neutral", look: 0.4, lookY: -0.6, bobY: 0 }, 0.18],
    [lone, { emote: "skeptical", look: 0.8, lookY: -0.6 }, 0.2], [dress, { emote: "sly", armR: { x: 830, y: 250, front: true }, look: 0.5, lookY: -0.9 }, 0.22], [W(4, 12) + 0.2, { emote: "smug", armR: { x: 840, y: 260, front: true }, look: 0, lookY: 0 }, 0.2],
    [off, { emote: "serious", gesture: "pockets", look: 0.7, lookY: -0.6 }, 0.2], [harf, { emote: "serious", gesture: "point", look: 0.7, lookY: -0.6 }, 0.2], [ing - 0.05, { emote: "grin", gesture: "cheer", look: 0.4, lookY: -0.4 }, 0.16], [LE(5) + 0.2, { emote: "smug", gesture: "pockets" }, 0.2]];
  const p = pk(t, track, 210, 1640 - bump(t, ing - 0.05, 0.35) * 30, 0.62);
  return cam(bg + pairs + loneSvg + verbSvg + p, tw(t, a, S.s4, 1.0, 1.04), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 4. the trick: «طب تعرفها إزاي؟ حط اسم مكان الفعل: I look forward to the weekend. ماشية؟ يبقى ing.»
function sSlot(t) {
  const a = S.s4, put = W(6, 3) - 0.1, fly = W(6, 5), land = W(6, 11) - 0.12, ok = W(6, 13) - 0.08, swap = W(6, 14) - 0.1, ing = W(6, 15) - 0.06;
  const bg = study(t);
  const lit = (i) => bump(t, W(6, i) - 0.04, 0.3);
  const r1 = row([{ txt: "I", fs: 118, k: pop(t, a + 0.05, 0.3), press: lit(7) }, { txt: "look", fs: 118, k: pop(t, a + 0.12, 0.3), press: lit(8) }, { txt: "forward", fs: 118, k: pop(t, a + 0.19, 0.3), press: lit(9) }]);
  const toT = tile("to", { fs: 118, fill: K.prep, lo: K.prepLo, press: lit(10) }), SW = 560, sy = 760, toX = 540 - (toT.w + 30 + SW) / 2 + toT.w / 2, slX = toX + toT.w / 2 + 30 + SW / 2;
  const filled = t >= land + 0.3 && t < swap + 0.1, good = t >= ok ? 1 : 0;
  const sl = G(T(slX, sy), slot(SW, 180, t, filled || t >= ing + 0.2 ? 1 : 0) + (t < land ? `<text y="34" text-anchor="middle" font-family="Anton" font-size="100" fill="${C.cream}" opacity="${n2(0.5 + 0.2 * Math.sin(t * 4))}">?</text>` : ""));
  // "the weekend", with a little sun, floats in on «حط», flies to the slot, lands on "the"
  const wk = tile("the weekend", { fs: 96, fill: C.cream, lo: K.tileLo, minW: 0 });
  let weekend = "";
  if (t >= put) { const p = tw(t, fly, land + 0.3, 0, 1, E.io3), out = t >= swap ? tw(t, swap, swap + 0.45, 0, 1, E.in3) : 0;
    const x = lerp(660, slX, p) + out * 700, y = lerp(960, sy, p) - out * 600 + Math.sin(t * 3) * 10 * (1 - p), r = lerp(-6, 0, p) + out * 50;
    weekend = G(T(x, y, r, pop(t, put, 0.34) * lerp(1, Math.min(1, (SW - 20) / wk.w), p)), wk.svg + G(T(wk.w / 2 - 10, -70, 0, 0.75), icon.sun(t))); }
  const okStamp = t >= ok && t < swap + 0.2 ? G(T(slX + SW / 2 - 10, sy - 130, 0, pop(t, ok, 0.3) * 0.62 * unpop(t, swap, 0.2)), check(1)) : "";
  // then "hearing" drops into the same place: "hear" + "ing"
  let hearing = "";
  if (t >= swap + 0.15) { const hT = tile("hear", { fs: 112, fill: K.verb, lo: K.verbLo }), iT = tile("ing", { fs: 112, fill: K.ing, lo: K.ingLo, glow: bump(t, ing, 0.6) }), Wd = hT.w + iT.w - 6;
    hearing = dropIn(t, swap + 0.15, slX, sy, G(T(-Wd / 2 + hT.w / 2, 0), hT.svg) + (t >= ing ? G(T(Wd / 2 - iT.w / 2, kf(t, [[ing, -200], [ing + 0.26, 0, E.outBack]])), iT.svg) : ""))
      + sparks(t, ing + 0.2, slX + Wd / 2 - iT.w / 2, sy, 8, 200, K.ing) + (t >= ing + 0.25 ? G(T(slX + SW / 2 - 10, sy - 130, 0, pop(t, ing + 0.25, 0.3) * 0.62), check(1)) : ""); }
  const track = [[a, { emote: "thinking", gesture: "chin", look: 0.5, lookY: -0.6 }], [put, { emote: "sly", gesture: "present", look: 0.6, lookY: -0.3 }, 0.22],
    [land, { emote: "neutral", gesture: "point", look: 0.7, lookY: -0.7 }, 0.2], [ok - 0.05, { emote: "grin", gesture: "present", look: 0, lookY: 0 }, 0.16],
    [swap, { emote: "serious", gesture: "point", look: 0.7, lookY: -0.7 }, 0.2], [ing - 0.05, { emote: "proud", gesture: "cheer", look: 0, lookY: 0 }, 0.16], [LE(6) + 0.2, { emote: "smug", gesture: "pockets" }, 0.2]];
  const p = pk(t, track, 230, 1610 - bump(t, ing - 0.05, 0.35) * 30, 0.7);
  return cam(bg + G(T(540, 540), r1.svg) + G(T(toX, sy), toT.svg) + sl + weekend + okStamp + hearing + p, tw(t, a, S.s5, 1.0, 1.04), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 5. the same in three more: L7
function sCards(t) {
  const a = S.s5, c1 = W(7, 3) - 0.14, c2 = W(7, 9) - 0.14, c3 = W(7, 15) - 0.14, beg = W(7, 21) - 0.02, flick = beg + 0.42;
  const hi = (i) => tw(t, W(7, i) - 0.05, W(7, i) + 0.15, 0, 1);
  const card = (t0, y, parts, ic) => dropIn(t, t0, 540, y, exampleCard(parts, ic, t), { from: -500, d: 0.48 });
  const cards = card(c1, 330, [[{ txt: "I'm used to" }], [{ txt: "waking", hi: hi(6) }, { txt: "up early" }]], icon.clock(t))
    + card(c2, 595, [[{ txt: "when it comes to" }], [{ txt: "cooking", hi: hi(13) }]], icon.pan(t))
    + card(c3, 860, [[{ txt: "I object to" }, { txt: "being", hi: hi(18) }], [{ txt: "called a beginner" }]], icon.badge());
  // «beginner»: a sticker slaps onto Peek's coat; he is offended, then flicks it away
  const PX = 540, PY = 1420, PS = 0.8, chest = { x: PX + (690 - 600) * PS, y: PY + (720 - 430) * PS };
  let sticker = "";
  if (t >= beg) { const f = t >= flick + 0.18 ? t - flick - 0.18 : 0, sk = pop(t, beg, 0.22);
    sticker = G(T(chest.x + f * 1400, chest.y - f * 900 + f * f * 1500, -12 + f * 720, sk * (1 + wob(t, beg + 0.2, 6, 8, 0.15))), `<rect x="-160" y="-52" width="320" height="104" rx="22" fill="${K.wrong}"/><rect x="-150" y="-42" width="300" height="84" rx="16" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/><text y="22" text-anchor="middle" font-family="Anton" font-size="62" letter-spacing="3" fill="#fff">BEGINNER</text>`)
      + (t < beg + 0.15 ? flash(t, beg, 0.12, "#fff") : ""); }
  const track = [[a, { emote: "neutral", gesture: "pockets", look: 0, lookY: -0.8 }], [c1, { emote: "neutral", look: -0.2, lookY: -0.9 }, 0.2], [c2, { emote: "grin", look: 0.2, lookY: -0.8 }, 0.2],
    [c3, { emote: "proud", gesture: "hips", look: 0, lookY: -0.6 }, 0.2], [beg + 0.05, { emote: "furious", gesture: "shrug", look: 0, lookY: 0.4 }, 0.12],
    [beg + 0.2, { emote: "annoyed", armR: { x: 690, y: 720, front: true }, look: 0.3, lookY: 0.5 }, 0.16], [flick + 0.1, { emote: "proud", armR: { x: 1010, y: 500, front: true }, look: 0, lookY: -0.2 }, 0.12], [flick + 0.6, { emote: "smug", gesture: "hips" }, 0.25]];
  const p = pk(t, track, PX, PY - bump(t, beg, 0.3) * -30, PS, wob(t, beg + 0.05, 6, 6, 4));
  return cam(study(t) + cards + p + sticker, tw(t, a, S.s6, 1.0, 1.03), 540, 900, 540 + wob(t, beg, 9, 7, 9), 900);
}

// ---------------------------------------------------------------- 6. the rule, written as it is said: «القاعدة: لو to حرف جر.. الفعل بعدها بياخد ing.»
function sRule(t) {
  const a = S.s6, bg = stage(t, { spot: 1, sx: 540, sy: 1420, sw: 520 });
  const fin = (i) => tw(t, W(8, i) - 0.06, W(8, i) + 0.12, 0, 1);
  const ar = (txt, x, y, i, fs, fill = C.cream) => { const k = fin(i); return k <= 0 ? "" : `<text x="${n2(x)}" y="${n2(y + (1 - k) * 24)}" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="${fs}" fill="${fill}" opacity="${n2(k)}">${txt}</text>`; };
  const head = t >= W(8, 0) - 0.06 ? G(T(540, 330, 0, pop(t, W(8, 0) - 0.06, 0.3)), `<rect x="-170" y="-64" width="340" height="112" rx="56" fill="${C.pink}"/><text y="22" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="70" fill="#fff">القاعدة</text>`) : "";
  // row 1 (read right to left): لو | to | حرف جر
  const toT = tile("to", { fs: 120, fill: K.prep, lo: K.prepLo });
  const r1 = ar("لو", 860, 640, 1, 120) + (fin(2) > 0 ? G(T(590, 600, 0, pop(t, W(8, 2) - 0.06, 0.3)), toT.svg) : "") + ar("حرف جر", 270, 640, 3, 120, C.pinkHi);
  // row 2: الفعل بعدها بياخد — then a big "ing", its letters bouncing as they are said
  const r2 = fin(5) > 0 ? `<text x="540" y="890" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="112" fill="${C.cream}">${[5, 6, 7].map((i) => `<tspan fill-opacity="${n2(fin(i))}">${["الفعل", "بعدها", "بياخد"][i - 5]}</tspan>`).join(" ")}</text>` : "";
  let ingBig = "";
  if (t >= W(8, 8) - 0.08) { const k = pop(t, W(8, 8) - 0.08, 0.4), gs = 220, iw = textW("ing", gs) + 120, e8 = WE(8, 8), d = Math.max(0.6, e8 - W(8, 8));
    const letters = ["i", "n", "g"].map((c, j) => { const lt = W(8, 8) + j * d / 3, b = bump(t, lt - 0.03, 0.3); const lw = textW("ing", gs), x0 = -lw / 2 + textW("ing".slice(0, j), gs) + textW(c, gs) / 2;
      return `<text x="${n2(x0)}" y="${n2(gs * 0.34 - b * 40)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${gs}" fill="${C.ink}">${c}</text>`; }).join("");
    ingBig = G(T(540, 1180, wob(t, W(8, 8), 4, 5, 4), k), `<rect x="${n2(-iw / 2 + 12)}" y="-112" width="${n2(iw)}" height="250" rx="60" fill="${C.ink}" opacity=".4"/><rect x="${n2(-iw / 2)}" y="-110" width="${n2(iw)}" height="250" rx="60" fill="${K.ingLo}"/><rect x="${n2(-iw / 2)}" y="-128" width="${n2(iw)}" height="250" rx="60" fill="${K.ing}"/>${letters}`)
      + sparks(t, W(8, 8) + 0.1, 540, 1180, 10, 320, K.ing); }
  return cam(bg + head + r1 + r2 + ingBig, tw(t, a, S.s7, 1.0, 1.05), 540, 860, 540, 860);
}

// ---------------------------------------------------------------- 7. the payoff: «وخلي بالك: من النهارده هتشوفها في كل إيميل.. حتى من مديرك. وهتسكت.»
function sInbox(t) {
  const a = S.s7, see = W(9, 4) - 0.05, boss = W(9, 8) - 0.15, hush = W(9, 11) - 0.08;
  const bg = study(t, { tint: tw(t, boss, boss + 0.4, 0, 0.5) });
  const PX0 = 100, PY0 = 230, PW = 880, PH = 920, RH = 150;
  const scroll = (t - a) * 60 + tw(t, see, see + 1.2, 0, 220, E.io3);
  const avatar = [C.lilac, K.right, C.orange, C.blue, C.pink, C.teal2, C.sun];
  let rows = "";
  for (let i = 0; i < 9; i++) { const y = PY0 + 140 + i * RH - scroll % RH - (Math.floor(scroll / RH) ? 0 : 0); if (y < PY0 + 110 || y > PY0 + PH - 40) continue;
    const j = (i + Math.floor(scroll / RH)) % 7, sq = t >= see + i * 0.16 ? tw(t, see + i * 0.16, see + i * 0.16 + 0.3, 0, 1) : 0;
    rows += `<g transform="translate(${PX0 + 40} ${n2(y)})"><circle cx="40" cy="0" r="38" fill="${avatar[j]}"/><rect x="104" y="-40" width="${220 + (j * 37) % 120}" height="22" rx="11" fill="#B9C0D3"/>
      <text x="104" y="34" font-family="Cairo" font-weight="900" font-size="40" fill="#8D94A8">…look forward to <tspan fill="${sq > 0.5 ? K.wrong : "#8D94A8"}">hear</tspan> from you</text>
      <g transform="translate(${n2(104 + textW("…look forward to ", 40) + textW("hear", 40) / 2)} 50)">${squiggle(textW("hear", 40), sq, t)}</g><rect y="${RH / 2}" width="${PW - 80}" height="3" fill="#E5E8F0"/></g>`; }
  const panel = `<rect x="${PX0 + 14}" y="${PY0 + 26}" width="${PW}" height="${PH}" rx="50" fill="${C.ink}" opacity=".4"/><rect x="${PX0}" y="${PY0}" width="${PW}" height="${PH}" rx="50" fill="${C.white}"/>
    <clipPath id="cInbox"><rect x="${PX0}" y="${PY0 + 110}" width="${PW}" height="${PH - 130}"/></clipPath><path d="M${PX0} ${PY0 + 50} a50 50 0 0 1 50 -50 H${PX0 + PW - 50} a50 50 0 0 1 50 50 V${PY0 + 110} H${PX0}Z" fill="#EEF1F8"/>
    <rect x="${PX0 + 50}" y="${PY0 + 42}" width="200" height="28" rx="14" fill="#B9C0D3"/><circle cx="${PX0 + PW - 70}" cy="${PY0 + 56}" r="26" fill="${C.red}"/><text x="${PX0 + PW - 70}" y="${PY0 + 70}" text-anchor="middle" font-family="Anton" font-size="34" fill="#fff">${Math.min(99, 3 + Math.floor((t - a) * 9))}</text>
    <g clip-path="url(#cInbox)">${rows}</g>`;
  // «حتى من مديرك»: the boss's email slides over everything
  let bossRow = "";
  if (t >= boss) { const k = pop(t, boss, 0.4), sq = tw(t, W(9, 10), W(9, 10) + 0.35, 0, 1);
    bossRow = G(T(540, 700, wob(t, boss + 0.3, 3, 5, 3), k), `<rect x="-470" y="-128" width="960" height="256" rx="44" fill="${C.ink}" opacity=".45"/><rect x="-480" y="-140" width="960" height="256" rx="44" fill="${C.white}" stroke="${C.sun}" stroke-width="12"/>
      <g transform="translate(-380 -30) scale(1.2)">${icon.tie()}</g><rect x="-280" y="-90" width="260" height="26" rx="13" fill="#5B6BD6"/><path d="${star(30, 13, 5)}" transform="translate(10 -77)" fill="${C.sun}"/>
      <text x="-280" y="20" font-family="Cairo" font-weight="900" font-size="54" fill="${C.ink}">look forward to <tspan fill="${K.wrong}">hear</tspan>…</text>
      <g transform="translate(${n2(-280 + textW("look forward to ", 54) + textW("hear", 54) / 2)} 44)">${squiggle(textW("hear", 54) + 10, sq, t)}</g>`); }
  // Peek: sees it everywhere; even from the boss; says nothing (sweats, looks away)
  const track = [[a, { emote: "neutral", gesture: "pockets", look: -0.4, lookY: -0.6 }], [see, { emote: "skeptical", look: -0.6, lookY: -0.7 }, 0.2], [boss, { emote: "surprised", gesture: "facepalm", look: -0.3, lookY: -0.5 }, 0.14],
    [W(9, 10) + 0.2, { emote: "worried", gesture: "pockets", look: -0.5, lookY: -0.6 }, 0.2], [hush, { emote: "blank", gesture: "pockets", look: 0.95, lookY: 0.2, sweat: 0.6, tilt: 6 }, 0.25], [LE(9) + 0.3, { emote: "blank", look: 0.95, lookY: 0.3, sweat: 1, tilt: 8 }, 0.5]];
  const p = pk(t, track, 790, 1600, 0.74);
  const whistle = t > LE(9) ? [0, 1, 2].map((i) => { const u = ((t - LE(9)) * 1.4 + i / 3) % 1; return `<text x="${n2(940 + u * 60)}" y="${n2(1210 - u * 120)}" font-family="Anton" font-size="${n2(44 - u * 10)}" fill="${C.cream}" opacity="${n2((1 - u) * 0.8)}">♪</text>`; }).join("") : "";
  return cam(bg + panel + bossRow + p + whistle, tw(t, a, S.s8, 1.0, 1.04), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 8. the question: «صحّحها في الكومنتات: I'm used to wake up early.»
const ASK_AR = ["صحّحها", "في", "الكومنتات"], ASK_EN = ["I'm", "used", "to", "wake", "up", "early."];
function askBubble(t, x, y, k, show, wrong) {
  if (k <= 0) return "";
  const ar = ASK_AR.map((w, i) => `<tspan fill="${C.pink}" fill-opacity="${n2(show(i))}">${w}</tspan>`).join(" ");
  const fe = 74, ws = ASK_EN.map((w) => textW(w, fe)), gap = 20, Wd = ws.reduce((a, b) => a + b, 0) + gap * 5; let xx = -Wd / 2, en = "", wx = 0;
  ASK_EN.forEach((w, i) => { const cx = xx + ws[i] / 2; xx += ws[i] + gap; const red = w === "wake" && wrong > 0; if (w === "wake") wx = cx;
    en += `<text x="${n2(cx)}" y="70" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${fe}" fill="${red ? K.wrong : C.ink}" opacity="${n2(show(3 + i))}">${w}</text>`; });
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><path d="M120 150 l70 130 l-170 -110Z" fill="${C.cream}"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.ink}" opacity=".35" transform="translate(10 16)"/><rect x="-470" y="-185" width="940" height="360" rx="90" fill="${C.cream}"/>
    <text y="-50" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="84">${ar}</text>${en}
    <g transform="translate(${n2(wx)} 96)">${squiggle(textW("wake", fe) + 10, wrong, t)}</g>
    <g transform="translate(-362 -182)"><rect x="-74" y="-46" width="148" height="92" rx="46" fill="${C.pink}"/>${[0, 1, 2].map((i) => `<circle cx="${-36 + i * 36}" cy="${n2(-8 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="12" fill="#fff"/>`).join("")}</g></g>`;
}
const downArrow = (t, x, y, k) => k <= 0 ? "" : G(T(x, y + 18 * Math.abs(Math.sin(t * 4)), 0, k), `<circle r="70" fill="${C.pink}"/><path d="M0 -34 V28 M-26 4 L0 30 L26 4" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
function sAsk(t) {
  const a = S.s8, q = W(10, 0) - 0.12, wake = W(10, 6) + 0.15;
  const show = (i) => tw(t, W(10, i) - 0.05, W(10, i) + 0.08, 0, 1);
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [q, { emote: "sly", gesture: "point", look: 0, lookY: 0 }, 0.2], [W(10, 3) - 0.1, { emote: "skeptical", gesture: "presentHigh", look: -0.2, lookY: -0.8 }, 0.2],
    [wake, { emote: "wink", gesture: "point", look: 0, lookY: 0 }, 0.16], [LE(10) + 0.2, { emote: "smug", gesture: "hips", look: 0 }, 0.25]];
  const p = pk(t, track, 470, 1440, 0.98);
  const bub = askBubble(t, 540, 520 + (t > q + 0.5 ? Math.sin(t * 4) * 5 : 0), pop(t, q - 0.05, 0.32), show, tw(t, wake, wake + 0.35, 0, 1));
  return cam(study(t), 1.02) + p + bub + downArrow(t, 880, 1120, pop(t, LE(10) - 0.1, 0.3));
}
function sEnd(t) {
  const a = S.end + 0.22, bellT = a + 0.05, swing = wob(t, bellT + 0.1, 2.4, 1.6, 26);
  const bell = G(T(540, 420, 0, 0.9 * pop(t, bellT, 0.35)), `<g transform="rotate(${n2(swing)} 0 -150)"><circle cx="0" cy="-158" r="22" fill="none" stroke="${C.sun}" stroke-width="12"/><path d="M-120 60 C-96 30 -96 -20 -90 -50 C-80 -110 -44 -140 0 -140 C44 -140 80 -110 90 -50 C96 -20 96 30 120 60Z" fill="${C.sun}"/><rect x="-140" y="56" width="280" height="30" rx="15" fill="#E0951A"/><circle cx="0" cy="104" r="26" fill="#E0951A"/></g>`);
  const bub = askBubble(t, 540, 1000 + (t > a + 0.8 ? Math.sin(t * 5) * 6 : 0), pop(t, a + 0.3, 0.34), () => 1, 1);
  return endCard(t) + bell + bub + downArrow(t, 860, 1330, pop(t, a + 0.6, 0.3));
}

// ---------------------------------------------------------------- thumbnail
function thumb() {
  const t = 2.0, toT = tile("to", { fs: 150, fill: K.prep, lo: K.prepLo }), hT = tile("hear", { fs: 150, fill: K.verb, lo: K.verbLo }), iT = tile("ing", { fs: 150, fill: K.ing, lo: K.ingLo, glow: 1 });
  const pkS = peekAt(100, [[0, { emote: "surprised", gesture: "point", look: -0.4, lookY: -0.7 }]], () => 0.5, { x: 640, y: 1380, s: 1.08, blinks: [], card: "" });
  const hx = 540 - (hT.w + iT.w - 6) / 2 + hT.w / 2, ix = hx + hT.w / 2 + iT.w / 2 - 6;
  return study(t) + G(T(300, 520, -6), toT.svg + G(T(0, -150, -10, 1.15), fedora(1))) + G(T(hx, 800, 2), hT.svg) + G(T(ix, 790, 6), iT.svg) + G(T(ix + 40, 610, 0, 0.9), check(1)) + sparks(t, 1.7, ix, 790, 8, 240, K.ing) + pkS;
}

// ---------------------------------------------------------------- the cut
export function frame(t) {
  if (t < 0) return DEFS + thumb();
  t = Math.max(0, Math.min(t, S.total - 1e-3));
  let s;
  const whip = (t0, A, B, dir = 1) => { const k = tw(t, t0 - 0.16, t0 + 0.16, 0, 1, E.io3); let streak = ""; const b = bump(t, t0 - 0.16, 0.32); if (b > 0.05) for (let i = 0; i < 9; i++) streak += `<rect x="${n2(rnd(i * 3.3) * 1080 - 200)}" y="${n2(rnd(i * 7.1) * 1920)}" width="${n2(300 + rnd(i) * 500)}" height="${n2(6 + rnd(i * 2) * 10)}" rx="6" fill="#fff" opacity="${n2(0.25 * b)}"/>`;
    return `<g transform="translate(${n2(-1080 * k * dir)} 0)">${A(t)}</g><g transform="translate(${n2(1080 * (1 - k) * dir)} 0)">${B(t)}</g>${streak}`; };
  if (t < S.s2 - 0.16) s = sHook(t);
  else if (t < S.s2 + 0.16) s = whip(S.s2, sHook, sObject);
  else if (t < S.s3) s = sObject(t);
  else if (t < S.s3 + 0.4) { const r = tw(t, S.s3, S.s3 + 0.4, 0, 1900, E.io3); s = sObject(t) + circleClip("iris1", 330, 470, r, sTiles(t)) + `<circle cx="330" cy="470" r="${n2(r)}" fill="none" stroke="${K.chalk}" stroke-width="${n2(tw(t, S.s3, S.s3 + 0.4, 40, 0))}"/>`; }
  else if (t < S.s4 - 0.18) s = sTiles(t);
  else if (t < S.s4 + 0.2) { const k = tw(t, S.s4 - 0.18, S.s4 + 0.2, 0, 1, E.io3); s = `<g transform="translate(0 ${n2(-1920 * k)})">${sTiles(t)}</g><g transform="translate(0 ${n2(1920 * (1 - k))})">${sSlot(t)}</g>`; }
  else if (t < S.s5) s = sSlot(t);
  else if (t < S.s5 + 0.36) { const r = tw(t, S.s5, S.s5 + 0.36, 0, 1900, E.io3); s = sSlot(t) + circleClip("iris2", 760, 720, r, sCards(t)); }
  else if (t < S.s6 - 0.24) s = sCards(t);
  else if (t < S.s6) { const r = tw(t, S.s6 - 0.24, S.s6, 1900, 0, E.in3); s = `<rect width="1080" height="1920" fill="#0C0822"/>` + circleClip("iris3", 540, 1100, r, sCards(t)) + (r < 300 ? `<path d="${star(300 - r, 90, 8)}" transform="translate(540 1100) rotate(${n2(t * 200)})" fill="#fff" opacity="${n2(r / 300)}"/>` : ""); }
  else if (t < S.s6 + 0.3) { const r = tw(t, S.s6, S.s6 + 0.3, 0, 1900, E.out3); s = `<rect width="1080" height="1920" fill="#0C0822"/>` + circleClip("iris4", 540, 900, r, sRule(t)); }
  else if (t < S.s7 - 0.16) s = sRule(t);
  else if (t < S.s7 + 0.16) s = whip(S.s7, sRule, sInbox);
  else if (t < S.s8 - 0.2) s = sInbox(t);
  else if (t < S.s8 + 0.2) { const r = tw(t, S.s8 - 0.2, S.s8 + 0.2, 0, 1900, E.io3); s = sInbox(t) + circleClip("iris5", 540, 700, r, sAsk(t)); }
  else if (t < S.end) s = sAsk(t);
  else if (t < S.end + 0.3) s = sAsk(t) + `<circle cx="540" cy="900" r="${n2(tw(t, S.end, S.end + 0.3, 0, 1900, E.in2))}" fill="#0C0822"/>`;
  else s = sEnd(t) + `<rect width="1080" height="1920" fill="#0C0822" opacity="${n2(tw(t, S.end + 0.3, S.end + 0.5, 1, 0))}"/>`;
  return DEFS + s + vignette + captions(t);
}
export const scenes = () => S;
