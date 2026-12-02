// Props for Shorts about English: words as physical things. A word is a tile (a rounded key with depth) that can
// drop, snap, shake, be stamped right or wrong, or wear a disguise. Also: an email card, a slot to fill, a chalkboard,
// an inbox, a question bubble, a study-at-night set. Everything is a pure function of its arguments.
import { clamp, lerp, E, wob, bump, pop, rnd, noise, n2, T, G, star } from "./kit.js";
import { C } from "./palette.js";

// colours for this series (C stays the shared palette): green means correct, red means wrong, yellow marks the -ing
export const K = {
  right: "#2BD99A", rightLo: "#119E6C", wrong: C.red, wrongLo: C.redLo, ing: C.sun, ingLo: "#D08A00",
  tile: C.cream, tileLo: "#D9C9A6", verb: "#7FD3FF", verbLo: "#3D97C9", prep: "#FFD8EC", prepLo: "#E58AB8",
  board: "#1F4B3F", boardLo: "#163A31", chalk: "#F1F5EA", wood: "#9C6A3C", woodLo: "#6E4626",
};

// text width in the browser (Cairo 900 for Arabic and Latin alike), cached
let ctx = null; const cache = new Map();
export function textW(txt, fs, font = "Cairo") {
  const k = `${font}|${fs}|${txt}`; if (cache.has(k)) return cache.get(k);
  if (!ctx) ctx = document.createElement("canvas").getContext("2d");
  ctx.font = `900 ${fs}px ${font}`; const w = ctx.measureText(txt).width; cache.set(k, w); return w;
}
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// A word tile centred at the origin. Returns { svg, w, h } so callers can lay tiles out.
//   fill/lo: face and depth colours; ink: text colour; press 0..1 pushes the face down into its base (a key press)
export function tile(txt, { fs = 88, fill = K.tile, lo = K.tileLo, ink = C.ink, pad = 34, press = 0, op = 1, glow = 0, rtl = false, minW = 0 } = {}) {
  const tw = textW(txt, fs), w = Math.max(minW, tw + pad * 2), h = fs * 1.28, r = Math.min(30, h * 0.32), fy = -h / 2 - 8 + 16 * press;
  const g = glow > 0.01 ? `<rect x="${n2(-w / 2 - 22)}" y="${n2(-h / 2 - 22)}" width="${n2(w + 44)}" height="${n2(h + 60)}" rx="${n2(r + 20)}" fill="${fill}" opacity="${n2(0.4 * glow)}" filter="url(#wBlur)"/>` : "";
  const svg = `<g opacity="${n2(op)}">${g}<rect x="${n2(-w / 2 + 8)}" y="${n2(-h / 2 + 20)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(r)}" fill="${C.ink}" opacity=".35"/>
    <rect x="${n2(-w / 2)}" y="${n2(-h / 2 + 8)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(r)}" fill="${lo}"/>
    <rect x="${n2(-w / 2)}" y="${n2(fy)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(r)}" fill="${fill}"/>
    <path d="M${n2(-w / 2 + r)} ${n2(fy + 10)} H${n2(w / 2 - r)}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>
    <text y="${n2(fy + h / 2 + fs * 0.36)}" text-anchor="middle" ${rtl ? 'direction="rtl" ' : ""}font-family="Cairo" font-weight="900" font-size="${fs}" fill="${ink}">${esc(txt)}</text></g>`;
  return { svg, w, h };
}
// several tiles in a row centred at the origin (left to right), with a gap; parts: [{ txt, ...tileOptions, dy, k }]
export function row(parts, gap = 22) {
  const ts = parts.map((p) => ({ p, t: tile(p.txt, p) })), W = ts.reduce((a, q) => a + q.t.w, 0) + gap * (ts.length - 1);
  let x = -W / 2; const xs = [];
  const svg = ts.map(({ p, t }) => { const cx = x + t.w / 2; xs.push(cx); x += t.w + gap; const k = p.k ?? 1; return k <= 0.001 ? "" : G(T(cx + (p.dx || 0), p.dy || 0, p.rot || 0, k), t.svg); }).join("");
  return { svg, W, xs, ws: ts.map((q) => q.t.w) };
}

// a tiny fedora like Peek's (black, pink band), sitting on a tile: the disguise in "the other to"
export const fedora = (s = 1, tilt = -8) => `<g transform="scale(${s}) rotate(${tilt})"><ellipse cx="0" cy="6" rx="96" ry="18" fill="#050508"/><ellipse cx="0" cy="0" rx="96" ry="17" fill="#23232B"/>
  <path d="M-58 0 C-62 -44 -40 -70 0 -68 C40 -70 62 -44 58 0 C40 10 -40 10 -58 0Z" fill="#17171D"/><path d="M-58 -16 C-30 -6 30 -6 58 -16 L58 0 C40 10 -40 10 -58 0Z" fill="${C.pink}"/>
  <path d="M-36 -48 C-30 -60 -14 -64 0 -64" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18"/></g>`;

// stamps
export const check = (s = 1, c = K.right) => `<g transform="scale(${s})"><circle r="70" fill="${c}"/><circle r="70" fill="none" stroke="#fff" stroke-width="10" opacity=".35"/><path d="M-32 2 L-8 26 L34 -22" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`;
export const cross = (s = 1) => `<g transform="scale(${s})"><circle r="70" fill="${K.wrong}"/><path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#fff" stroke-width="18" stroke-linecap="round"/></g>`;
// a hand-drawn strike / squiggle under a word of width w
export const strike = (w, k, c = K.wrong, sw = 14) => k <= 0 ? "" : `<path d="M${n2(-w / 2 - 10)} 6 C${n2(-w / 6)} -12 ${n2(w / 6)} 18 ${n2(w / 2 + 10)} -4" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${n2(w * 1.3)}" stroke-dashoffset="${n2(w * 1.3 * (1 - k))}"/>`;
export const squiggle = (w, k, t, c = K.wrong) => { if (k <= 0) return ""; let d = `M${n2(-w / 2)} 0`; const n = Math.max(4, Math.round(w / 26)); for (let i = 1; i <= n; i++) d += ` Q${n2(-w / 2 + (i - 0.5) * w / n)} ${i % 2 ? -12 : 12} ${n2(-w / 2 + i * w / n)} 0`;
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${n2(w * 1.6)}" stroke-dashoffset="${n2(w * 1.6 * (1 - k))}" transform="translate(0 ${n2(Math.sin(t * 6) * 2)})"/>`; };
// a dashed slot to put a word into
export const slot = (w, h, t, lit = 0) => `<rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="28" fill="#fff" opacity="${n2(0.06 + 0.08 * lit)}"/><rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="28" fill="none" stroke="${lit > 0.5 ? K.right : C.cream}" stroke-width="8" stroke-dasharray="26 18" stroke-dashoffset="${n2(-t * 40)}" opacity=".8"/>`;
// a label tag hanging on a string: (x,y) is where the string starts
export const tag = (txt, sw, fs = 64, fill = C.pink, ink = "#fff") => { const w = textW(txt, fs) + 70; return `<g transform="rotate(${n2(sw)})"><path d="M0 0 V60" stroke="${C.cream}" stroke-width="6"/>
  <rect x="${n2(-w / 2 + 6)}" y="68" width="${n2(w)}" height="${n2(fs * 1.5)}" rx="24" fill="${C.ink}" opacity=".35"/><rect x="${n2(-w / 2)}" y="60" width="${n2(w)}" height="${n2(fs * 1.5)}" rx="24" fill="${fill}"/><circle cx="0" cy="78" r="9" fill="${C.ink}" opacity=".5"/>
  <text y="${n2(60 + fs * 1.06)}" text-anchor="middle" direction="rtl" font-family="Cairo" font-weight="900" font-size="${fs}" fill="${ink}">${esc(txt)}</text></g>`; };

// icons for the example cards
export const icon = {
  clock: (t) => `<circle r="54" fill="${C.red}"/><circle r="42" fill="${C.cream}"/><path d="M0 0 V-28 M0 0 L20 10" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><circle cx="-40" cy="-46" r="18" fill="${C.red}" transform="rotate(${n2(Math.sin(t * 40) * 8)} -40 -46)"/><circle cx="40" cy="-46" r="18" fill="${C.red}" transform="rotate(${n2(-Math.sin(t * 40) * 8)} 40 -46)"/><path d="M-34 52 l-10 14 M34 52 l10 14" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`,
  pan: (t) => `<rect x="34" y="-10" width="70" height="20" rx="10" fill="${C.ink}"/><ellipse cx="-12" cy="0" rx="58" ry="52" fill="#3B3F4C"/><ellipse cx="-12" cy="-4" rx="44" ry="38" fill="#565B6B"/><ellipse cx="-14" cy="-6" rx="20" ry="17" fill="#fff"/><circle cx="-12" cy="-6" r="10" fill="${C.sun}"/>${[0, 1, 2].map((i) => `<path d="M${-36 + i * 22} -60 q-10 -16 0 -32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${n2(0.4 + 0.3 * Math.sin(t * 4 + i))}"/>`).join("")}`,
  badge: () => `<path d="${star(60, 44, 10)}" fill="${C.pink}"/><circle r="38" fill="${C.pinkLo}"/><text y="16" text-anchor="middle" font-family="Anton" font-size="46" fill="#fff">A1</text>`,
  sun: (t) => `<g transform="rotate(${n2(t * 30)})">${[...Array(8)].map((_, i) => `<rect x="-6" y="-62" width="12" height="20" rx="6" fill="${C.sun}" transform="rotate(${i * 45})"/>`).join("")}</g><circle r="34" fill="${C.sun}"/><circle cx="-10" cy="-10" r="10" fill="#fff" opacity=".5"/>`,
  tie: () => `<circle r="56" fill="#5B6BD6"/><circle cy="-14" r="22" fill="#F2C9A0"/><path d="M-34 44 C-30 14 30 14 34 44Z" fill="#2A2F6B"/><path d="M0 16 l-8 8 l8 22 l8 -22Z" fill="${C.red}"/>`,
};

// a white example card: icon on the left, an English phrase in one or two rows, one part highlighted (the -ing)
//   rows: [[{ txt, hi }, ...], ...]
export function exampleCard(rows, ic, t, { fs = 74, w = 940 } = {}) {
  if (!Array.isArray(rows[0])) rows = [rows];
  const h = 70 + rows.length * fs * 1.25, gap = 18, x0 = -w / 2 + 190;
  const widest = Math.max(...rows.map((r) => r.reduce((a, p) => a + textW(p.txt, fs), 0) + gap * (r.length - 1))), s = Math.min(1, (w - 230) / widest);
  let out = "";
  rows.forEach((r, ri) => { let x = x0; const y = -h / 2 + 35 + fs * 1.25 * s * (ri + 0.5) + (1 - s) * fs * 0.3 * rows.length;
    r.forEach((p) => { const ww = textW(p.txt, fs) * s, cx = x + ww / 2; x += ww + gap * s;
      out += (p.hi ? `<rect x="${n2(cx - ww / 2 - 10)}" y="${n2(y - fs * 0.6 * s)}" width="${n2(ww + 20)}" height="${n2(fs * 1.16 * s)}" rx="16" fill="${K.ing}" opacity="${n2(p.hi)}"/>` : "")
        + `<text x="${n2(cx)}" y="${n2(y + fs * 0.34 * s)}" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="${n2(fs * s)}" fill="${C.ink}">${esc(p.txt)}</text>`; }); });
  return `<rect x="${-w / 2 + 10}" y="${n2(-h / 2 + 10)}" width="${w}" height="${n2(h)}" rx="44" fill="${C.ink}" opacity=".35"/><rect x="${-w / 2}" y="${n2(-h / 2)}" width="${w}" height="${n2(h)}" rx="44" fill="${C.white}"/>
    <g transform="translate(${-w / 2 + 100} 0) scale(1.15)">${ic}</g>${out}`;
}

// an email card (x, y = top-left), the last line written word by word: words [{ txt, k (0..1 shown), red, ing }]
export function emailCard(t, { x = 90, y = 250, w = 900, h = 760, words = [], cursor = true, lines = 3 } = {}) {
  let body = ""; for (let i = 0; i < lines; i++) body += `<rect x="70" y="${250 + i * 64}" width="${[640, 700, 520][i % 3]}" height="26" rx="13" fill="#D9DEEA"/>`;
  return `<g transform="translate(${x} ${y})"><rect x="14" y="26" width="${w}" height="${h}" rx="46" fill="${C.ink}" opacity=".4"/><rect width="${w}" height="${h}" rx="46" fill="${C.white}"/>
    <path d="M0 46 a46 46 0 0 1 46 -46 H${w - 46} a46 46 0 0 1 46 46 V120 H0Z" fill="#EEF1F8"/>
    ${[0, 1, 2].map((i) => `<circle cx="${60 + i * 44}" cy="60" r="14" fill="${[C.red, C.sun, K.right][i]}"/>`).join("")}
    <circle cx="96" cy="182" r="34" fill="${C.lilac}"/><rect x="146" y="160" width="260" height="22" rx="11" fill="#B9C0D3"/><rect x="146" y="194" width="170" height="18" rx="9" fill="#D9DEEA"/>
    <g transform="translate(${-30} 20)">${body}</g></g>`;
}

// the chalkboard from school, with a wooden frame
export const chalkboard = (x, y, w, h) => `<g transform="translate(${x} ${y})"><rect x="-22" y="-22" width="${w + 44}" height="${h + 44}" rx="26" fill="${K.woodLo}"/><rect x="-14" y="-14" width="${w + 28}" height="${h + 28}" rx="20" fill="${K.wood}"/>
  <rect width="${w}" height="${h}" rx="10" fill="${K.board}"/><path d="M40 ${h * 0.3} C${w * 0.3} ${h * 0.2} ${w * 0.6} ${h * 0.45} ${w - 40} ${h * 0.35}" stroke="#fff" stroke-width="40" opacity=".03" fill="none"/>
  <rect x="${w * 0.62}" y="${h + 8}" width="90" height="22" rx="8" fill="${K.chalk}"/><rect x="${w * 0.62 + 110}" y="${h + 10}" width="120" height="30" rx="8" fill="#5A4636"/></g>`;

// the study at night: deep blue, a warm lamp glow, faint letters drifting up (always alive)
export function study(t, { lamp = 1, letters = 1, tint = 0 } = {}) {
  let ls = ""; const abc = "abcdefghijklmnopqrstuvwxyz";
  for (let i = 0; i < 18; i++) { const sp = 18 + rnd(i * 2.7) * 26, y = 1980 - ((t * sp + rnd(i * 9.1) * 2100) % 2100), x = 60 + rnd(i * 4.3) * 960 + Math.sin(t * 0.7 + i) * 24;
    ls += `<text x="${n2(x)}" y="${n2(y)}" font-family="Cairo" font-weight="900" font-size="${n2(40 + rnd(i * 1.3) * 60)}" fill="${i % 4 ? C.lilac : C.pinkHi}" opacity="${n2((0.08 + 0.1 * rnd(i * 5.5)) * letters)}" transform="rotate(${n2(Math.sin(t * 0.5 + i) * 12)} ${n2(x)} ${n2(y)})">${abc[(i * 7) % 26]}</text>`; }
  return `<rect width="1080" height="1920" fill="url(#wStudy)"/><ellipse cx="860" cy="260" rx="620" ry="560" fill="url(#wLamp)" opacity="${n2(0.85 * lamp * (0.94 + 0.06 * noise(t * 3, 4)))}"/>
    ${tint ? `<rect width="1080" height="1920" fill="${C.red}" opacity="${n2(0.18 * tint)}"/>` : ""}${ls}
    <path d="M0 1560 H1080 V1920 H0Z" fill="#120C30" opacity=".55"/><rect y="1556" width="1080" height="10" fill="${C.lilac}" opacity=".18"/>`;
}

export const wordDefs = `<filter id="wBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  <linearGradient id="wStudy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151036"/><stop offset=".6" stop-color="${C.indigo}"/><stop offset="1" stop-color="#3B2C8C"/></linearGradient>
  <radialGradient id="wLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".42"/><stop offset=".55" stop-color="#FF9CCB" stop-opacity=".1"/><stop offset="1" stop-color="#FF9CCB" stop-opacity="0"/></radialGradient>`;

// ---------------------------------------------------------------- time props (s02: since / for)
// A wall calendar centred at the origin: rings, a red header, a big label ("2020"), a grid of days. circle 0..1
// draws a marker ring round the label; flip 0..1 is a page turning over (the label underneath is `next`).
export function calendar(t, { label = "2020", next = "", circle = 0, flip = 0, w = 420, h = 470, ink = C.ink, mark = C.pink } = {}) {
  const grid = [...Array(20)].map((_, i) => `<rect x="${n2(-w / 2 + 40 + (i % 5) * (w - 80) / 5)}" y="${n2(h * 0.18 + Math.floor(i / 5) * 46)}" width="${n2((w - 80) / 5 - 12)}" height="32" rx="8" fill="#E3E6EF"/>`).join("");
  const page = (txt) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="34" fill="${C.white}"/><path d="M${-w / 2} ${-h / 2 + 34} a34 34 0 0 1 34 -34 H${w / 2 - 34} a34 34 0 0 1 34 34 V${-h / 2 + 90} H${-w / 2}Z" fill="${C.red}"/>
    <text y="${n2(-h * 0.02)}" text-anchor="middle" font-family="Anton" font-size="${n2(h * 0.27)}" fill="${ink}">${esc(txt)}</text>${grid}`;
  const rings = [-1, 1].map((s) => `<rect x="${n2(s * w * 0.25 - 12)}" y="${n2(-h / 2 - 30)}" width="24" height="62" rx="12" fill="#4A4F60"/>`).join("");
  const turning = flip > 0 && flip < 1 ? `<g transform="translate(0 ${-h / 2}) scale(1 ${n2(Math.cos(flip * Math.PI))}) translate(0 ${h / 2})" opacity="${n2(1 - flip * 0.4)}">${page(label)}</g>` : "";
  const ring = circle > 0 ? `<ellipse cx="0" cy="${n2(-h * 0.11)}" rx="${n2(w * 0.4)}" ry="${n2(h * 0.2)}" fill="none" stroke="${mark}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${n2(w * 2.1)}" stroke-dashoffset="${n2(w * 2.1 * (1 - circle))}" transform="rotate(-8)"/>` : "";
  return `<rect x="${-w / 2 + 12}" y="${-h / 2 + 18}" width="${w}" height="${h}" rx="34" fill="${C.ink}" opacity=".35"/>${page(flip > 0 && flip < 1 ? next : label)}${turning}${ring}${rings}`;
}
// A wall clock (radius r) showing hour:minute; circle 0..1 rings the number `mark`.
export function clock(t, { hour = 7, minute = 0, r = 190, circle = 0, mark = 7, color = C.pink } = {}) {
  const ang = (h) => (h % 12) * 30 * Math.PI / 180;
  let nums = ""; for (let i = 1; i <= 12; i++) { const a = ang(i); nums += `<text x="${n2(Math.sin(a) * r * 0.76)}" y="${n2(-Math.cos(a) * r * 0.76 + r * 0.09)}" text-anchor="middle" font-family="Anton" font-size="${n2(r * 0.24)}" fill="${C.ink}">${i}</text>`; }
  const ha = ((hour % 12) + minute / 60) * 30, ma = minute * 6;
  const ring = circle > 0 ? `<circle cx="${n2(Math.sin(ang(mark)) * r * 0.76)}" cy="${n2(-Math.cos(ang(mark)) * r * 0.76)}" r="${n2(r * 0.2)}" fill="none" stroke="${color}" stroke-width="12" stroke-dasharray="${n2(r * 1.3)}" stroke-dashoffset="${n2(r * 1.3 * (1 - circle))}" transform="rotate(-90 ${n2(Math.sin(ang(mark)) * r * 0.76)} ${n2(-Math.cos(ang(mark)) * r * 0.76)})"/>` : "";
  return `<circle cx="10" cy="16" r="${r + 18}" fill="${C.ink}" opacity=".35"/><circle r="${r + 18}" fill="#4A4F60"/><circle r="${r}" fill="${C.white}"/>${nums}${ring}
    <rect x="-9" y="${n2(-r * 0.48)}" width="18" height="${n2(r * 0.52)}" rx="9" fill="${C.ink}" transform="rotate(${n2(ha)})"/><rect x="-6" y="${n2(-r * 0.7)}" width="12" height="${n2(r * 0.74)}" rx="6" fill="${C.ink}" transform="rotate(${n2(ma)})"/>
    <rect x="-3" y="${n2(-r * 0.74)}" width="6" height="${n2(r * 0.84)}" rx="3" fill="${C.red}" transform="rotate(${n2(t * 36)})"/><circle r="16" fill="${C.ink}"/>`;
}
// A counting hand: a big white cartoon glove, fingers raised = n (0..5, fractional = a finger rising).
export function countHand(n, { cuff = K.verb } = {}) {
  const fingers = [[-78, -118, 0.86, -14], [-28, -150, 1, -4], [22, -156, 1.04, 4], [70, -136, 0.92, 12]];
  const up = (i) => clamp(n - (i + 1) + 1);                                         // index: 0 = first finger raised
  const f = fingers.map(([x, y, s, r], i) => { const k = up(i + 1); const len = lerp(40, 120, k) * s;
    return `<rect x="${x - 24}" y="${n2(-50 - len)}" width="48" height="${n2(len + 40)}" rx="24" fill="${C.white}" transform="rotate(${r * k} ${x} -50)"/>`; }).join("");
  const tk = up(0), thumb = `<rect x="-26" y="-26" width="52" height="${n2(lerp(60, 120, tk))}" rx="26" fill="${C.white}" transform="translate(-108 20) rotate(${n2(lerp(-30, -62, tk))})"/>`;
  return `<g><ellipse cx="10" cy="150" rx="140" ry="24" fill="${C.ink}" opacity=".3"/>${f}${thumb}<rect x="-110" y="-70" width="210" height="190" rx="80" fill="${C.white}"/>
    <path d="M-60 60 C-30 80 30 80 60 60" fill="none" stroke="#D9DEEA" stroke-width="8" stroke-linecap="round"/><rect x="-92" y="104" width="174" height="60" rx="24" fill="${cuff}"/></g>`;
}
// a marker pen (pink), tip at the origin
export const marker = (c = C.pink) => `<g transform="rotate(-35)"><rect x="-20" y="-210" width="40" height="160" rx="16" fill="${c}"/><rect x="-20" y="-210" width="40" height="50" rx="16" fill="${C.ink}" opacity=".25"/><path d="M-16 -52 L16 -52 L6 -6 L-6 -6Z" fill="#F1F5EA"/><path d="M-6 -6 L6 -6 L0 6Z" fill="${c}"/></g>`;
// a countdown ring: k = time left 0..1
export const timerRing = (k, r = 70) => `<circle r="${r}" fill="${C.ink}" opacity=".55"/><circle r="${r - 10}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="14"/><circle r="${r - 10}" fill="none" stroke="${k > 0.3 ? C.sun : C.red}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${n2(2 * Math.PI * (r - 10))}" stroke-dashoffset="${n2(2 * Math.PI * (r - 10) * (1 - k))}" transform="rotate(-90)"/>`;
// a stopwatch showing s seconds
export const stopwatch = (s, r = 170) => `<rect x="-34" y="${-r - 70}" width="68" height="50" rx="12" fill="#4A4F60"/><circle cx="10" cy="16" r="${r + 16}" fill="${C.ink}" opacity=".35"/><circle r="${r + 16}" fill="#4A4F60"/><circle r="${r}" fill="${C.white}"/>
  <circle r="${r * 0.82}" fill="none" stroke="${K.verb}" stroke-width="16" stroke-dasharray="${n2(2 * Math.PI * r * 0.82)}" stroke-dashoffset="${n2(2 * Math.PI * r * 0.82 * (1 - (s % 60) / 60))}" transform="rotate(-90)"/>
  <text y="${n2(r * 0.2)}" text-anchor="middle" font-family="Anton" font-size="${n2(r * 0.62)}" fill="${C.ink}">${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}</text>`;
