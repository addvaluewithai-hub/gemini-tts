// English Shorts s03 v2 — said / told, after the owner's notes (faster voice, less like a lesson, real jokes, a harder
// last question). One story: "My doctor ___ me to stay home." A phone chat to the boss, a crying dictionary, said as a
// nightclub bouncer (the person can't come straight after it; "to" walks them in), told as a hug that ends up hugging a
// whole building, the boss replying 🤨. Peek in shots only.
// W(line, word) is when that word starts in the cut voice track.
import { clamp, lerp, E, tw, kf, pop, unpop, wob, bump, rnd, n2, T, G, star } from "./kit.js";
import { C } from "./palette.js";
import { setDefs, stage, endCard, vignette } from "./sets.js";
import { propDefs } from "./props.js";
import { peekAt } from "./peekact.js";
import { K, textW, esc, tile, check, cross, squiggle, study, wordDefs, timerRing, icon } from "./words.js";

let D, S, BL = [];
const W = (n, i) => D.lines[n - 1].words[i].s, WE = (n, i) => D.lines[n - 1].words[i].e, LS = (n) => D.lines[n - 1].t0, LE = (n) => D.lines[n - 1].t1;
const env = (t) => { const x = t * 60, i = Math.floor(x); if (i < 0 || i + 1 >= D.env.length) return 0; return lerp(D.env[i], D.env[i + 1], x - i); };
export function setup(data) {
  D = data;
  S = { s2: LS(3) - 0.16, s3: LS(4) - 0.16, s4: LS(5) - 0.16, s5: LS(7) - 0.16, s6: LS(8) - 0.16, s7: LS(9) - 0.16, s8: LS(10) - 0.16, end: D.voice_end + 0.3, total: D.total };
  BL = []; for (let i = 0, t = 0.9; t < D.total; i++) { BL.push(t); t += 1.9 + rnd(i * 5.3) * 2.2; }
  buildCaps();
}
const pk = (t, track, x, y, s, rot = 0) => peekAt(t, track, env, { x, y, s, rot, blinks: BL, card: "" });
const SAID = { fill: C.pink, lo: C.pinkLo, ink: "#fff" }, TOLD = { fill: K.verb, lo: K.verbLo, ink: C.ink }, ME = { fill: C.cream, lo: K.tileLo, ink: C.ink }, TO = { fill: C.sun, lo: K.ingLo, ink: C.ink };

// ---------------------------------------------------------------- captions
let CAPS = [];
const BIG = { 3: [[2, 8], [22, 24]], 4: [[4, 11]], 5: [[3, 9]], 6: [[1, 7]], 7: [[2, 9], [14, 14]], 9: [[6, 10]], 10: [[0, 20]] };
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
  const y = t < S.s2 ? 1470 : t < S.s3 ? 1640 : t < S.s4 ? 1600 : t < S.s5 ? 1480 : t < S.s6 ? 1300 : t < S.s7 ? 1450 : t < S.s8 ? 900 : 1480;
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



// ---------------------------------------------------------------- shared drawings
const PH = { x: 130, y: 130, w: 820, h: 1250 };
function phone(t, inner, { header = true } = {}) {
  const { x, y, w, h } = PH, sx = x + 24, sy = y + 24, sw = w - 48, sh = h - 48;
  return `<rect x="${x + 16}" y="${y + 30}" width="${w}" height="${h}" rx="96" fill="${C.ink}" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="96" fill="#15122B"/>
    <clipPath id="cPh"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="74"/></clipPath><g clip-path="url(#cPh)"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="#ECE5DD"/>
    ${[...Array(14)].map((_, i) => `<circle cx="${n2(sx + 40 + rnd(i * 3.7) * (sw - 80))}" cy="${n2(sy + 200 + rnd(i * 5.1) * (sh - 300))}" r="${n2(10 + rnd(i) * 16)}" fill="#D7CCC0" opacity=".5"/>`).join("")}
    ${header ? `<rect x="${sx}" y="${sy}" width="${sw}" height="150" fill="#1F6F64"/><path d="M${sx + 50} ${sy + 95} l-18 -18 l18 -18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(${sx + 130} ${sy + 92}) scale(.85)">${icon.tie()}</g><rect x="${sx + 200}" y="${sy + 62}" width="200" height="24" rx="12" fill="#fff" opacity=".85"/><rect x="${sx + 200}" y="${sy + 100}" width="120" height="18" rx="9" fill="#fff" opacity=".45"/>` : ""}
    ${inner}</g><rect x="${x + w / 2 - 70}" y="${y + 40}" width="140" height="22" rx="11" fill="#15122B"/>`;
}
// a chat bubble at (x,y) top-left, width w, height h; out = my message (green, tail right)
const bubbleBox = (x, y, w, h, out = true) => `<rect x="${x + 4}" y="${y + 8}" width="${w}" height="${h}" rx="30" fill="#000" opacity=".08"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${out ? "#DCF8C6" : "#fff"}"/><path d="${out ? `M${x + w - 20} ${y} l40 0 l-30 34Z` : `M${x + 20} ${y} l-40 0 l30 34Z`}" fill="${out ? "#DCF8C6" : "#fff"}"/>`;
const emojiSkeptic = (s = 1) => `<g transform="scale(${s})"><circle r="120" fill="#FFCC33"/><circle r="120" fill="none" stroke="#E0A800" stroke-width="8"/><ellipse cx="-42" cy="-10" rx="16" ry="20" fill="#5B3A00"/><ellipse cx="42" cy="-14" rx="16" ry="22" fill="#5B3A00"/>
  <path d="M-70 -54 L-18 -44" stroke="#5B3A00" stroke-width="12" stroke-linecap="round"/><path d="M20 -66 Q48 -92 74 -62" fill="none" stroke="#5B3A00" stroke-width="12" stroke-linecap="round"/><path d="M-40 60 L44 50" stroke="#5B3A00" stroke-width="12" stroke-linecap="round"/></g>`;
const thumbsUp = (s = 1) => `<g transform="scale(${s})"><rect x="-80" y="-10" width="56" height="130" rx="18" fill="#E0A800"/><path d="M-20 -10 L10 -110 Q20 -140 46 -120 Q60 -100 48 -50 L110 -50 Q140 -48 132 -16 L116 90 Q108 120 76 120 L-20 120Z" fill="#FFCC33"/><path d="M40 -6 H118 M36 34 H112 M32 74 H108" stroke="#E0A800" stroke-width="8" stroke-linecap="round"/></g>`;
// the dictionary, crying
function cryingBook(t, t0) {
  const k = pop(t, t0, 0.4), sob = Math.sin(t * 18) * 4;
  const tears = [-1, 1].map((sd) => [0, 1, 2].map((i) => { const u = ((t - t0) * 1.6 + i / 3) % 1; return `<path d="M${sd * 52} ${n2(-4 + u * 160)} c-10 14 -10 26 0 26 c10 0 10 -12 0 -26Z" fill="${C.sky}" opacity="${n2(1 - u)}" transform="translate(${n2(sd * u * 30)} 0)"/>`; }).join("")).join("");
  return G(T(540, 1150 + sob, Math.sin(t * 9) * 3, k), `<rect x="-170" y="-200" width="340" height="400" rx="26" fill="${C.redLo}"/><rect x="-150" y="-200" width="320" height="400" rx="22" fill="${C.red}"/><rect x="-150" y="-200" width="30" height="400" fill="${C.redLo}"/>
    <rect x="-90" y="-150" width="220" height="44" rx="8" fill="${C.sun}"/><text x="20" y="-118" text-anchor="middle" font-family="Anton" font-size="34" fill="${C.ink}">DICTIONARY</text>
    <g transform="translate(20 10)"><path d="M-70 -20 q22 -20 44 0 M26 -20 q22 -20 44 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-36 70 q36 -40 72 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>${tears}</g>`);
}
const shades = `<g><rect x="-110" y="-46" width="96" height="52" rx="18" fill="#0B0B12"/><rect x="14" y="-46" width="96" height="52" rx="18" fill="#0B0B12"/><rect x="-16" y="-36" width="32" height="10" rx="5" fill="#0B0B12"/><path d="M-96 -36 l30 0" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/></g>`;
const heart = (x, y, s, c = C.pink, op = 1) => `<path d="M0 30 C-40 0 -40 -40 0 -20 C40 -40 40 0 0 30Z" transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})" fill="${c}" opacity="${n2(op)}"/>`;

// ---------------------------------------------------------------- 1. the hook (L1–L2): a message to the boss on a phone
// L1 «جاوب بسرعة: said ولا told؟»  L2 «لو قلت said.. يبقى ترجمت «قالّي» حرف بحرف.. والقاموس دلوقتي بيعيّط.»
const blank = (t, w = 200) => `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="24" fill="#fff" stroke="${C.ink}" stroke-width="6" stroke-dasharray="18 12" stroke-dashoffset="${n2(-t * 30)}" opacity=".8"/>`;
function draft(t, slotSvg, { y = 420 } = {}) {
  const r1 = sentenceCard([{ txt: "My" }, { txt: "doctor" }, { slot: 210, svg: slotSvg }, { txt: "me" }], { fs: 74, gap: 16 }), r2 = sentenceCard([{ txt: "to" }, { txt: "stay" }, { txt: "home." }], { fs: 74, gap: 16 });
  return bubbleBox(180, y, 720, 300) + G(T(540, y + 100), r1) + G(T(540, y + 220), r2);
}
function keyboard(y) { let k = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 10 - (r === 3 ? 5 : r); c++) { const kw = r === 3 ? 120 : 64; k += `<rect x="${n2(170 + c * (r === 3 ? 140 : 74) + r * 18)}" y="${y + 70 + r * 84}" width="${kw}" height="68" rx="12" fill="#fff" opacity=".9"/>`; }
  return `<rect x="154" y="${y}" width="772" height="460" fill="#D1D5DB"/>${k}`; }
function sHook(t) {
  const tSaid = W(2, 2) - 0.08, wrong = W(2, 6) - 0.1, arab = W(2, 5) - 0.1, book = W(2, 8) - 0.1, ring1 = LS(2) + 0.1;
  const inSlot = t >= tSaid + 0.3, red = t >= wrong;
  const slotSvg = inSlot ? G(T(0, 0, wob(t, wrong, 6, 6, 8)), saidT(70, red ? { fill: K.wrong, lo: K.wrongLo } : {}).svg) : blank(t);
  const sugY = 900, sug = (x, svg, gone) => (gone ? "" : G(T(x, sugY + 20 * (1 - pop(t, 0.12, 0.3)), 0, 1 + 0.04 * Math.sin(t * 7 + x)), svg));
  const fly = t >= tSaid && !inSlot ? G(T(lerp(360, 540 + 75, clamp((t - tSaid) / 0.3)), lerp(sugY, 520, E.io3(clamp((t - tSaid) / 0.3)))), saidT(90).svg) : "";
  const kb = keyboard(970) + `<rect x="154" y="${sugY - 70}" width="772" height="140" fill="#C3C8D0"/>` + sug(360, saidT(96).svg, t >= tSaid) + sug(720, toldT(96).svg, false);
  const ring = t < ring1 + 0.3 ? G(T(840, 230, 0, 0.65 * pop(t, 0.1, 0.3) * unpop(t, ring1, 0.3)), timerRing(clamp(1 - (t - 0.1) / (ring1 - 0.1)))) : "";
  const lit = t >= arab && t < book ? G(T(300, 790, -4, pop(t, arab, 0.3) * 0.9), `<rect x="-130" y="-56" width="260" height="112" rx="56" fill="${C.cream}"/><text y="24" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="76" fill="${C.ink}">قالّي</text>`)
    + G(T(530, 790, 0, pop(t, arab + 0.15, 0.3)), `<path d="M-60 0 H40 m-20 -20 l20 20 l-20 20" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`) + G(T(770, 790, 4, pop(t, arab + 0.25, 0.3) * 0.9), `<rect x="-150" y="-54" width="300" height="108" rx="54" fill="${K.wrong}"/><text y="22" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="70" fill="#fff">said me</text>`) : "";
  const screen = draft(t, slotSvg) + kb + lit + fly + ring;
  const track = [[0, { emote: "grin", gesture: "point", look: -0.5, lookY: -0.8 }], [W(1, 2), { emote: "grin", gesture: "present", look: -0.3, lookY: -0.3 }, 0.2], [LE(1) + 0.1, { emote: "smug", gesture: "chin", look: -0.4, lookY: -0.5 }, 0.3],
    [tSaid, { emote: "sly", gesture: "pockets", look: 0, lookY: 0 }, 0.2], [wrong - 0.05, { emote: "wink", gesture: "point", look: 0 }, 0.15], [book, { emote: "surprised", gesture: "shrug", look: -0.5, lookY: -0.4 }, 0.15]];
  const bk = t >= book ? cryingBook(t, book) : "";
  return cam(study(t) + phone(t, screen) + bk + pk(t, track, 900, 1730, 0.64), tw(t, 0, S.s2, 1.0, 1.05, E.out2), 540, 760, 540, 760 + wob(t, wrong, 6, 6, 8));
}

// ---------------------------------------------------------------- 2. the bouncer (L3)
// «Cambridge بيقول: say does not take an indirect object. يعني said زي البودي جارد: الشخص مايعدّيش بعدها على طول.. لازم to تدخّله: said to me.»
function club(t) {
  let bricks = ""; for (let r = 0; r < 26; r++) for (let c = 0; c < 8; c++) bricks += `<rect x="${(c * 150 + (r % 2) * 75) - 40}" y="${r * 75}" width="140" height="65" rx="8" fill="#3A2A55" opacity="${n2(0.35 + 0.25 * rnd(r * 9 + c))}"/>`;
  const flick = 0.8 + 0.2 * Math.max(Math.sin(t * 23), Math.sin(t * 7.3)), neon = (c, d) => `<rect x="${330 - d}" y="${620 - d}" width="${420 + 2 * d}" height="760" rx="40" fill="none" stroke="${c}" stroke-width="${12 + d / 2}" opacity="${n2((d ? 0.25 : 1) * flick)}"/>`;
  const rope = `<path d="M150 1440 Q340 1540 540 1440" fill="none" stroke="#B3122E" stroke-width="20" stroke-linecap="round"/>` + [150, 540].map((x) => `<rect x="${x - 14}" y="1400" width="28" height="200" rx="10" fill="#D8A93A"/><circle cx="${x}" cy="1395" r="24" fill="#F2C94C"/>`).join("");
  return `<rect width="1080" height="1920" fill="#1C1430"/>${bricks}<rect x="330" y="620" width="420" height="760" rx="40" fill="#0D0A18"/>${neon(C.pink, 28)}${neon(C.pink, 0)}<rect y="1600" width="1080" height="320" fill="#120C22"/>${rope}`;
}
function bouncerTile(t, palm = 0) {
  const tl = saidT(150), w = tl.w;
  const arm = (sd) => `<path d="M${sd * (w / 2 - 20)} 20 Q${sd * (w / 2 + 60)} ${80 - palm * 120} ${sd * (w / 2 + (sd > 0 ? 70 + palm * 60 : 20))} ${sd > 0 ? 100 - palm * 230 : 110}" fill="none" stroke="${C.pinkLo}" stroke-width="40" stroke-linecap="round"/>`;
  return arm(-1) + arm(1) + tl.svg + G(T(0, -10, 0, 0.95), shades) + (palm > 0.5 ? `<circle cx="${n2(w / 2 + 130)}" cy="-130" r="38" fill="${C.pinkLo}"/>` : "");
}
function sBouncer(t) {
  const a = S.s2, q0 = W(3, 2) - 0.06, said0 = W(3, 10) - 0.1, meIn = W(3, 14) - 0.1, stop = W(3, 15) - 0.1, toIn = W(3, 19) - 0.1, walk = W(3, 21) - 0.1, fin = W(3, 22) - 0.1;
  const show = (i) => tw(t, W(3, i) - 0.06, W(3, i) + 0.12, 0, 1);
  const quote = ["say", "does", "not", "take", "an", "indirect", "object."];
  const banner = G(T(0, -40 * (1 - pop(t, a + 0.05, 0.4))), `<rect x="70" y="150" width="940" height="330" rx="40" fill="${C.white}"/><path d="M70 190 a40 40 0 0 1 40 -40 H970 a40 40 0 0 1 40 40 V220 H70Z" fill="#1F2A44"/><rect x="100" y="164" width="40" height="44" rx="6" fill="${C.sun}"/><text x="160" y="200" font-family="Cairo" font-weight="900" font-size="40" fill="#fff">Cambridge Dictionary</text>
    <text x="540" y="320" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="70" fill="${C.ink}">${quote.slice(0, 4).map((w, j) => `<tspan fill-opacity="${n2(show(2 + j))}" ${j === 0 ? `fill="${C.pinkLo}"` : ""}>${w}</tspan>`).join(" ")}</text>
    <text x="540" y="420" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="70" fill="${C.ink}">${quote.slice(4).map((w, j) => `<tspan fill-opacity="${n2(show(6 + j))}">${w}</tspan>`).join(" ")}</text>`);
  const palm = t >= stop && t < toIn ? bump(t, stop, toIn - stop) * 1.4 : 0;
  const bouncer = t >= said0 ? G(T(540, 1060 + 40 * (1 - pop(t, said0, 0.35)), 0, pop(t, said0, 0.35)), bouncerTile(t, clamp(palm))) : "";
  // "me" walks up, gets stopped, bounces back; "to" (with a VIP pass) walks it in
  let meX = 1250, meY = 1180, meR = 0;
  if (t >= meIn) meX = lerp(1250, 830, E.out3(clamp((t - meIn) / 0.4)));
  if (t >= stop) { meX = 830 + 110 * E.outBack(clamp((t - stop) / 0.3)); meR = wob(t, stop, 5, 5, 12); }
  const toX = t >= toIn ? lerp(-200, 720, E.out3(clamp((t - toIn) / 0.4))) : -300;
  const pass = `<path d="M-30 -60 L0 -10 L30 -60" fill="none" stroke="${C.sun}" stroke-width="8"/><rect x="-36" y="-14" width="72" height="44" rx="8" fill="${C.sun}"/><text y="18" text-anchor="middle" font-family="Anton" font-size="26" fill="${C.ink}">VIP</text>`;
  let row = "";
  if (t < fin) row = G(T(meX, meY, meR), meT(110).svg) + (t >= toIn ? G(T(toX, 1180), toT(100).svg + G(T(0, 100), pass)) : "");
  else { const k = E.outBack(clamp((t - fin) / 0.35)), s1 = saidT(110), t1 = toT(100), m1 = meT(110), Wd = s1.w + t1.w + m1.w + 30; let x = 540 - Wd / 2;
    const xs = [x + s1.w / 2, x + s1.w + 15 + t1.w / 2, x + s1.w + t1.w + 30 + m1.w / 2];
    row = G(T(lerp(540, xs[0], k), 1480), s1.svg) + G(T(lerp(720, xs[1], k), lerp(1180, 1480, k)), t1.svg) + G(T(lerp(940, xs[2], k), lerp(1180, 1480, k)), m1.svg) + sparks(t, fin + 0.3, 540, 1480, 9, 300, C.sun); }
  const flash = t >= fin && t < fin + 0.2 ? `<rect width="1080" height="1920" fill="${C.pink}" opacity="${n2(0.35 * (1 - (t - fin) / 0.2))}"/>` : "";
  return cam(club(t) + banner + bouncer + row + flash, tw(t, a, S.s3, 1.0, 1.05), 540, 1000, 540 + wob(t, stop, 8, 6, 12), 1000);
}

// ---------------------------------------------------------------- 3. the hug (L4): «أما told؟ دي حضن: told me.. told us.. told the whole building.»
function sHug(t) {
  const a = S.s3, h1 = W(4, 4) - 0.1, h2 = W(4, 6) - 0.1, h3 = W(4, 8) - 0.1;
  const bg = `<rect width="1080" height="1920" fill="#FF9CCB"/><circle cx="540" cy="900" r="${n2(900 + 40 * Math.sin(t * 2))}" fill="#FFB45E" opacity=".5"/>` + [...Array(14)].map((_, i) => { const u = ((t * 0.25 + rnd(i * 3.3)) % 1); return heart(80 + rnd(i * 7.1) * 920, 1900 - u * 2000, 1.2 + rnd(i) * 1.6, "#fff", 0.35 * (1 - u)); }).join("");
  const stage3 = t >= h3, k3 = stage3 ? E.out3(clamp((t - h3) / 0.6)) : 0;
  const zoom = lerp(1, 0.7, k3);
  // the target: me, then us, then a whole building rising behind
  const tgt = t < h2 ? meT(130) : tile("us", { fs: 130, ...ME });
  const building = stage3 ? `<g transform="translate(540 ${n2(lerp(2300, 1400, k3))})"><rect x="-300" y="-1100" width="600" height="1100" rx="20" fill="#6A6FB8"/>${[...Array(10)].map((_, r) => [...Array(4)].map((_, c) => `<rect x="${-250 + c * 130}" y="${-1050 + r * 105}" width="90" height="70" rx="10" fill="${rnd(r * 4 + c) > 0.4 ? "#FFE38A" : "#3C4080"}"/>`).join("")).join("")}<rect x="-70" y="-160" width="140" height="160" rx="10" fill="#3C4080"/></g>` : "";
  const ty = 980, told = toldT(130), tgW = tgt.w, hugK = t >= h1 ? pop(t, h1, 0.3) : 0;
  const pops = (t0) => (t >= t0 && t < t0 + 1.2 ? [...Array(8)].map((_, i) => { const u = (t - t0) / 1.2, an = i / 8 * 6.283; return heart(540 + Math.cos(an) * 260 * u, ty - 200 + Math.sin(an) * 260 * u - 100 * u, 1.4, C.pink, 1 - u); }).join("") : "");
  let scene;
  if (!stage3) {
    // told on the left, the target on the right; two arms wrap round the target
    const tx = 380, gx = tx + told.w / 2 + 30 + tgW / 2, R = gx + tgW / 2 + 30, sq = 1 + 0.05 * Math.sin(t * 6);
    const arms = t >= h1 ? [-1, 1].map((sd) => `<path d="M${n2(tx + told.w / 2 - 20)} ${n2(ty + sd * 30)} Q${n2(gx)} ${n2(ty + sd * 190 * sq)} ${n2(R)} ${n2(ty + sd * 10)}" fill="none" stroke="${K.verbLo}" stroke-width="40" stroke-linecap="round"/><circle cx="${n2(R)}" cy="${n2(ty + sd * 10)}" r="30" fill="${K.verbLo}"/>`).join("") : "";
    scene = (t >= h1 ? G(T(gx, ty, 0, hugK), tgt.svg) : "") + arms + G(T(tx, ty, wob(t, h1, 5, 6, 4)), told.svg);
  } else {
    // the whole building: told in front, its arms stretched all the way round it
    const tx = 540, by = lerp(2300, 1500, k3), top = by - 1100, armL = `<path d="M${tx - told.w / 2 + 20} ${ty + 200} Q${n2(160)} ${n2(lerp(ty, top + 400, k3))} ${n2(240 + 60 * (1 - k3))} ${n2(lerp(ty - 200, top + 120, k3))}" fill="none" stroke="${K.verbLo}" stroke-width="44" stroke-linecap="round"/>`;
    const armR = `<path d="M${tx + told.w / 2 - 20} ${ty + 200} Q${n2(920)} ${n2(lerp(ty, top + 400, k3))} ${n2(840 - 60 * (1 - k3))} ${n2(lerp(ty - 200, top + 120, k3))}" fill="none" stroke="${K.verbLo}" stroke-width="44" stroke-linecap="round"/>`;
    scene = building + armL + armR + G(T(tx, ty + 200, wob(t, h3, 4, 5, 6)), told.svg);
  }
  scene += pops(h1) + pops(h2) + pops(h3 + 0.4);
  return bg + cam(scene, zoom * tw(t, a, S.s4, 1.0, 1.04), 540, stage3 ? lerp(900, 1000, k3) : 900, 540, 900);
}

// ---------------------------------------------------------------- 4. the chat (L5–L6)
// L5 «تخيّل تبعت لمديرك: My doctor said me to stay home. هيصدّق إنك عيّان.. بس مش هيصدّق الإنجليزي.»
// L6 «الصح: My doctor told me to stay home. شخص بعد الفعل على طول؟ told.»
function sChat(t) {
  const a = S.s4, sent = W(5, 9) + 0.25, reply = W(5, 10) - 0.1, but = W(5, 13) - 0.1, fix = W(6, 3) - 0.1, ok = W(6, 7) + 0.1;
  const show = (i) => clamp((t - W(5, i) + 0.06) / 0.14);
  // my message, typed as it is read
  const wordsA = ["My", "doctor", "said", "me", "to", "stay", "home."];
  const fixed = t >= fix, fk = fixed ? E.outBack(clamp((t - fix) / 0.3)) : 0;
  const r1 = sentenceCard(wordsA.slice(0, 4).map((w, i) => (w === "said" ? { slot: 170, svg: fixed ? G(T(0, 0, 0, fk), toldT(62).svg) : `<text y="22" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="68" fill="${t >= reply ? K.wrong : C.ink}" opacity="${n2(show(3 + i))}">said</text>${t >= reply ? `<g transform="translate(0 40)">${squiggle(120, tw(t, reply, reply + 0.3, 0, 1), t)}</g>` : ""}` } : { txt: w, k: show(3 + i), color: w === "me" && fixed ? K.verbLo : C.ink })), { fs: 68, gap: 14 });
  const r2 = sentenceCard(wordsA.slice(4).map((w, i) => ({ txt: w, k: show(7 + i) })), { fs: 68, gap: 14 });
  const ticks = t >= sent ? `<path d="M820 ${n2(640)} l14 14 l26 -28 M842 654 l26 -28" fill="none" stroke="${t >= reply ? "#34B7F1" : "#8A8F98"}" stroke-width="6" stroke-linecap="round"/>` : "";
  const mine = bubbleBox(180, 400, 720, 280) + G(T(540, 500), r1) + G(T(540, 610), r2) + ticks;
  const typing = t >= sent && t < reply ? bubbleBox(200, 760, 200, 100, false) + [0, 1, 2].map((i) => `<circle cx="${250 + i * 50}" cy="${n2(810 - 10 * Math.max(0, Math.sin(t * 10 - i)))}" r="12" fill="#9AA0A6"/>`).join("") : "";
  const theirs = t >= reply ? bubbleBox(200, 760, 340, 320, false) + G(T(370, 920, 0, pop(t, reply, 0.4)), fixed && t >= ok ? thumbsUp(0.9) : emojiSkeptic(1.05)) : "";
  const screen = mine + typing + theirs;
  // Peek pops up on «بس» with a facepalm
  let peek = ""; if (t >= but - 0.1 && t < fix + 0.2) { const k = tw(t, but - 0.1, but + 0.2, 0, 1, E.outBack) * tw(t, fix - 0.2, fix + 0.2, 1, 0, E.in3);
    peek = pk(t, [[but - 0.1, { emote: "annoyed", gesture: "facepalm", look: 0 }], [W(5, 15), { emote: "eyeroll", gesture: "facepalm", look: 0.3 }, 0.2]], 820, 2100 - 520 * k, 0.9, -6); }
  const bg = `<rect width="1080" height="1920" fill="#0F5B69"/><rect width="1080" height="1920" fill="url(#pTile)" opacity=".6"/>`;
  return cam(bg + phone(t, screen) + peek, tw(t, a, S.s5, 1.0, 1.04), 540, 760, 540, 760 + wob(t, reply, 5, 6, 8));
}

// ---------------------------------------------------------------- 5. quick round (L7): «يلا بسرعة: He.. me the news? told! She.. to me? اوعى! to في النص.. said!»
const QUIZ = [{ w: [2, 6], pre: "He", post: "me the news?", ans: "told", bg: "#FF7A3D" }, { w: [7, 14], pre: "She", post: "to me?", ans: "said", trap: 10, bg: "#12808A" }];
function sQuiz(t) {
  const a = S.s5;
  let q = 0; for (let i = 0; i < 2; i++) if (t >= W(7, QUIZ[i].w[0]) - 0.15) q = i;
  const Q = QUIZ[q], t0 = W(7, Q.w[0]) - 0.15, tA = W(7, Q.w[1]) - 0.06, ans = t >= tA, trap = Q.trap ? W(7, Q.trap) - 0.1 : 1e9;
  const bg = `<rect width="1080" height="1920" fill="${Q.bg}"/>` + [...Array(12)].map((_, i) => `<path d="${star(30 + rnd(i) * 30, 10, 4)}" transform="translate(${n2(rnd(i * 3.1) * 1080)} ${n2((rnd(i * 7.7) * 1920 + t * 60) % 1920)}) rotate(${n2(t * 40 + i * 30)})" fill="#fff" opacity=".25"/>`).join("");
  const ansT = Q.ans === "told" ? toldT(84) : saidT(84);
  const slotSvg = ans ? G(T(0, kf(t, [[tA, -120], [tA + 0.3, 0, E.outBounce]])), ansT.svg) : blank(t, 220);
  const parts = [{ txt: Q.pre }, { slot: 230, svg: slotSvg }, ...Q.post.split(" ").map((w) => ({ txt: w, color: Q.trap && w === "to" && t >= trap ? K.ingLo : C.ink }))];
  const card = G(T(540, 560, wob(t, t0 + 0.3, 3, 6, 3) + wob(t, trap, 6, 6, 6), pop(t, t0, 0.3)), `<rect x="-478" y="-118" width="980" height="250" rx="60" fill="${C.ink}" opacity=".3"/><rect x="-490" y="-130" width="980" height="250" rx="60" fill="${C.white}" ${t >= trap && !ans ? `stroke="${C.red}" stroke-width="12"` : ""}/>${sentenceCard(parts, { fs: 84, gap: 18 })}`);
  const good = (w) => ans && Q.ans === w, dim = (w) => (ans && Q.ans !== w ? 0.3 : 1);
  const btn = (x, w, svg) => G(T(x, 900 + (good(w) ? -bump(t, tA, 0.35) * 50 : 0), 0, good(w) ? 1.2 : 1), `<g opacity="${dim(w)}">${svg}</g>`);
  const ring = !ans ? G(T(900, 300, 0, 0.7 * pop(t, t0, 0.3)), timerRing(clamp(1 - (t - t0) / Math.max(0.3, Math.min(tA, trap) - t0)))) : G(T(900, 300, 0, 0.7 * pop(t, tA, 0.25)), check(1));
  let peek = ""; if (t >= trap - 0.1 && t < tA + 0.6) { const inK = tw(t, trap - 0.1, trap + 0.15, 0, 1, E.outBack) * tw(t, tA + 0.2, tA + 0.6, 1, 0, E.in3);
    peek = pk(t, [[trap - 0.1, { emote: "surprised", gesture: "stop", look: -0.5, lookY: -0.6 }], [tA - 0.05, { emote: "grin", gesture: "cheer", look: -0.3 }, 0.15]], 1300 - 420 * inK, 1400, 0.8, -8 * inK); }
  return cam(bg + card + btn(330, "said", saidT(130, { glow: good("said") ? 1 : 0 }).svg) + btn(750, "told", toldT(130, { glow: good("told") ? 1 : 0 }).svg) + ring + sparks(t, tA + 0.1, Q.ans === "said" ? 330 : 750, 900, 8, 220, "#fff") + peek, tw(t, a, S.s6, 1.0, 1.03), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 6. «ومن غير شخص خالص؟ دي حلقة جاية.»
function sEdge(t) {
  const a = S.s6, q = W(8, 1) - 0.1, next = W(8, 4) - 0.1;
  const slotP = `<rect x="-120" y="-70" width="240" height="140" rx="30" fill="none" stroke="${C.cream}" stroke-width="8" stroke-dasharray="20 14" stroke-dashoffset="${n2(-t * 30)}"/><circle cy="-14" r="24" fill="${C.cream}" opacity=".35"/><path d="M-40 46 C-36 10 36 10 40 46Z" fill="${C.cream}" opacity=".35"/>`;
  const row = t >= q ? G(T(540, 760, 0, pop(t, q, 0.3) * 1.3), G(T(-150, 0), tile("said / told", { fs: 80, fill: C.cream, lo: K.tileLo }).svg) + G(T(240, 0), slotP)) + G(T(540, 470, 0, pop(t, q + 0.2, 0.3)), `<text y="70" text-anchor="middle" font-family="Anton" font-size="260" fill="${C.sun}">?</text>`) : "";
  const film = t >= next ? G(T(540, 1100, Math.sin(t * 2) * 3, pop(t, next, 0.35) * 1.4), `<rect x="-230" y="-90" width="460" height="180" rx="24" fill="${C.ink}"/>${[...Array(6)].map((_, i) => `<rect x="${-200 + i * 72}" y="-76" width="40" height="22" rx="6" fill="${C.cream}" opacity=".5"/><rect x="${-200 + i * 72}" y="54" width="40" height="22" rx="6" fill="${C.cream}" opacity=".5"/>`).join("")}<path d="M-20 -30 L30 0 L-20 30Z" fill="${C.pink}"/>`) : "";
  return cam(study(t) + row + film, tw(t, a, S.s7, 1.0, 1.04), 540, 800, 540, 800);
}

// ---------------------------------------------------------------- 7. «ولو حد سألك اتعلمت ده منين؟ A little alien told me.»
function sAlien(t) {
  const a = S.s7, en0 = W(9, 6) - 0.06, show = (i) => clamp((t - W(9, i) + 0.06) / 0.14);
  const words = ["A", "little", "alien"].map((w, i) => ({ txt: w, k: show(6 + i), color: C.cream }));
  const st = W(9, 9) - 0.06, k = t >= W(9, 10) - 0.06 ? E.outBack(clamp((t - W(9, 10) + 0.06) / 0.25)) : 0;
  const oT = toldT(110), mT = meT(110), Wd = oT.w + mT.w - 4;
  const pair = (t >= st ? G(T(540 - Wd / 2 + oT.w / 2 - (1 - k) * 120, 560, 0, pop(t, st, 0.3)), oT.svg) : "") + (t >= W(9, 10) - 0.1 ? G(T(540 + Wd / 2 - mT.w / 2 + (1 - k) * 120, 560, 0, pop(t, W(9, 10) - 0.1, 0.3)), mT.svg) + sparks(t, W(9, 10) + 0.15, 540, 560, 8, 220, C.sky) : "");
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [W(9, 5), { emote: "sly", gesture: "chin", look: 0 }, 0.2], [en0, { emote: "proud", gesture: "hips", look: 0 }, 0.2], [W(9, 9), { emote: "wink", gesture: "point", look: 0 }, 0.15]];
  let stars = ""; for (let i = 0; i < 30; i++) stars += `<circle cx="${n2(rnd(i * 3.1) * 1080)}" cy="${n2(rnd(i * 7.7) * 1920)}" r="${n2(2 + rnd(i) * 4)}" fill="#fff" opacity="${n2(0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 + i)))}"/>`;
  return cam(`<rect width="1080" height="1920" fill="url(#gEnd)"/>${stars}` + G(T(540, 390), sentenceCard(words, { fs: 96 })) + pair + pk(t, track, 540, 1420, 1.0), tw(t, a, S.s8, 1.0, 1.03), 540, 900, 540, 900);
}

// ---------------------------------------------------------------- 8. «املا الفراغين في الكومنتات: He.. to me that he.. his boss everything.»
const downArrow = (t, x, y, k) => k <= 0 ? "" : G(T(x, y + 18 * Math.abs(Math.sin(t * 4)), 0, k), `<circle r="70" fill="${C.pink}"/><path d="M0 -34 V28 M-26 4 L0 30 L26 4" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
function askBubble(t, x, y, k, show) {
  if (k <= 0) return "";
  const ar = ["املا", "الفراغين", "في", "الكومنتات"].map((w, i) => `<tspan fill="${C.pink}" fill-opacity="${n2(show(i))}">${w}</tspan>`).join(" ");
  const bl = (op) => `<rect x="-60" y="-6" width="120" height="14" rx="7" fill="${C.ink}" opacity="${n2(op * (0.45 + 0.55 * Math.abs(Math.sin(t * 4))))}"/>`;
  const r1 = sentenceCard([{ txt: "He", k: show(4) }, { slot: 120, svg: bl(show(4)) }, { txt: "to", k: show(5) }, { txt: "me", k: show(6) }, { txt: "that", k: show(7) }, { txt: "he", k: show(8) }], { fs: 68, gap: 14 });
  const r2 = sentenceCard([{ slot: 120, svg: bl(show(9)) }, { txt: "his", k: show(9) }, { txt: "boss", k: show(10) }, { txt: "everything.", k: show(11) }], { fs: 68, gap: 14 });
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><path d="M120 190 l70 130 l-170 -110Z" fill="${C.cream}"/><rect x="-470" y="-205" width="940" height="420" rx="90" fill="${C.ink}" opacity=".35" transform="translate(10 16)"/><rect x="-470" y="-205" width="940" height="420" rx="90" fill="${C.cream}"/>
    <text y="-80" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="62">${ar}</text><g transform="translate(0 30)">${r1}</g><g transform="translate(0 130)">${r2}</g>
    <g transform="translate(-362 -202)"><rect x="-74" y="-46" width="148" height="92" rx="46" fill="${C.pink}"/>${[0, 1, 2].map((i) => `<circle cx="${-36 + i * 36}" cy="${n2(-8 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="12" fill="#fff"/>`).join("")}</g></g>`;
}
function sAsk(t) {
  const a = S.s8, q = W(10, 0) - 0.12, show = (i) => tw(t, W(10, i) - 0.05, W(10, i) + 0.08, 0, 1);
  const track = [[a, { emote: "sly", gesture: "pockets", look: 0 }], [q, { emote: "sly", gesture: "point", look: 0 }, 0.2], [W(10, 4) - 0.1, { emote: "skeptical", gesture: "presentHigh", look: -0.2, lookY: -0.8 }, 0.2], [LE(10) + 0.1, { emote: "wink", gesture: "point", look: 0 }, 0.2]];
  return cam(study(t), 1.02) + pk(t, track, 470, 1460, 0.98) + askBubble(t, 540, 560 + (t > q + 0.5 ? Math.sin(t * 4) * 5 : 0), pop(t, q - 0.05, 0.32), show) + downArrow(t, 880, 1150, pop(t, LE(10) - 0.1, 0.3));
}
function sEnd(t) {
  const a = S.end + 0.22, bellT = a + 0.05, swing = wob(t, bellT + 0.1, 2.4, 1.6, 26);
  const bell = G(T(540, 380, 0, 0.9 * pop(t, bellT, 0.35)), `<g transform="rotate(${n2(swing)} 0 -150)"><circle cx="0" cy="-158" r="22" fill="none" stroke="${C.sun}" stroke-width="12"/><path d="M-120 60 C-96 30 -96 -20 -90 -50 C-80 -110 -44 -140 0 -140 C44 -140 80 -110 90 -50 C96 -20 96 30 120 60Z" fill="${C.sun}"/><rect x="-140" y="56" width="280" height="30" rx="15" fill="#E0951A"/><circle cx="0" cy="104" r="26" fill="#E0951A"/></g>`);
  return endCard(t) + bell + askBubble(t, 540, 1000 + (t > a + 0.8 ? Math.sin(t * 5) * 6 : 0), pop(t, a + 0.3, 0.34), () => 1) + downArrow(t, 860, 1350, pop(t, a + 0.6, 0.3));
}
function thumb() {
  const pkS = peekAt(100, [[0, { emote: "annoyed", gesture: "facepalm", look: 0 }]], () => 0.5, { x: 760, y: 1500, s: 0.95, blinks: [], card: "" });
  return `<rect width="1080" height="1920" fill="#0F5B69"/>` + G(T(300, 500, -8), bouncerTile(2, 1)) + G(T(760, 560, 8), meT(150).svg) + G(T(300, 1150), emojiSkeptic(1.3)) + pkS;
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
  else if (t < S.s2 + 0.4) s = iris(S.s2, 0.4, 540, 1150, sHook, sBouncer, "i1");
  else if (t < S.s3 - 0.16) s = sBouncer(t);
  else if (t < S.s3 + 0.16) s = whip(S.s3, sBouncer, sHug);
  else if (t < S.s4) s = sHug(t);
  else if (t < S.s4 + 0.4) { const k = tw(t, S.s4, S.s4 + 0.4, 0, 1, E.io3); s = `<g transform="translate(0 ${n2(-1920 * k)})">${sHug(t)}</g><g transform="translate(0 ${n2(1920 * (1 - k))})">${sChat(t)}</g>`; }
  else if (t < S.s5 - 0.16) s = sChat(t);
  else if (t < S.s5 + 0.16) s = whip(S.s5, sChat, sQuiz);
  else if (t < S.s6) s = sQuiz(t);
  else if (t < S.s6 + 0.36) s = iris(S.s6, 0.36, 540, 700, sQuiz, sEdge, "i2");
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
