#!/usr/bin/env python3
"""Sound for English Shorts s01 (look forward to + -ing): every effect is synthesised here (no samples) and lands on
the same word cues as the picture (lookforward.js); a light music bed follows the scenes; mixed to about -15 LUFS.
usage: sound.py timeline.json data.json voice.wav out_mix.wav"""
import json, sys, subprocess, wave, re
import numpy as np
SR = 48000; TAU = 2 * np.pi
tl = json.load(open(sys.argv[1])); D = json.load(open(sys.argv[2])); TOTAL = D["total"]
W = lambda n, i: tl["lines"][n - 1]["words"][i]["s"]; LS = lambda n: tl["lines"][n - 1]["t0"]; LE = lambda n: tl["lines"][n - 1]["t1"]
WE = lambda n, i: tl["lines"][n - 1]["words"][i]["e"]
S = dict(s2=LS(3) - 0.16, s3=LS(4) - 0.14, s4=LS(6) - 0.16, s5=LS(7) - 0.14, s6=LS(8) - 0.16, s7=LS(9) - 0.14, s8=LS(10) - 0.16, end=tl["voice_end"] + 0.3)
rs = np.random.RandomState(7)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d, lo=0, hi=24000):
    n = int(d * SR); x = rs.randn(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.max(np.abs(y)) + 1e-9)
def env(t, a=0.005, r=8): return np.minimum(1, t / a) * np.exp(-t * r)
def sweepn(d, f0, f1, bw=0.5, g=1):           # noise whose band slides from f0 to f1: whooshes
    n = int(d * SR); out = np.zeros(n); k = 8
    for j in range(k):
        a, b = int(j * n / k), int((j + 1) * n / k); fc = f0 * (f1 / f0) ** ((j + .5) / k); seg = noise((b - a) / SR + 0.02, fc * (1 - bw / 2), fc * (1 + bw / 2))[:b - a]; out[a:b] = seg
    t = tt(d)[:n]; return out * np.sin(np.pi * t / d) ** 1.5 * g
def tone(f, d, r=6, a=0.004, harm=(1, 0.3, 0.1), vib=0):
    t = tt(d); ph = TAU * np.cumsum(np.full(len(t), 1.0) * (f if np.isscalar(f) else f)) / SR
    if vib: ph = ph + vib * np.sin(TAU * 6 * t)
    return sum(h * np.sin((i + 1) * ph) for i, h in enumerate(harm)) * env(t, a, r)
def glide(f0, f1, d, r=5, harm=(1, .2)): t = tt(d); return tone(f0 * (f1 / f0) ** (t / d), d, r, harm=harm)
note = lambda semi: 220.0 * 2 ** (semi / 12)       # semitones from A3
def add(*a):
    n = max(len(x) for x in a); out = np.zeros(n)
    for x in a: out[:len(x)] += x
    return out
class Bus:
    def __init__(s): s.x = np.zeros(int((TOTAL + 1) * SR))
    def put(s, t, y, g=1.0):
        a = int(max(0, t) * SR); b = min(len(s.x), a + len(y))
        if b > a: s.x[a:b] += y[:b - a] * g
fx = Bus(); mu = Bus()
# ---- effects
def thud(g=1, f=70): t = tt(0.35); return (np.sin(TAU * (f * t + 40 * (1 - np.exp(-t * 20)) / 20)) * np.exp(-t * 11) + noise(0.35, 80, 900) * np.exp(-t * 40) * 0.5) * g
def click(f=2400, g=1): t = tt(0.06); return (noise(0.06, 1500, 9000) * np.exp(-t * 160) + np.sin(TAU * f * t) * np.exp(-t * 110) * 0.5) * g
def ding(semi, g=1, d=0.9): return add(tone(note(semi + 24), d, 5, harm=(1, 0, 0.35, 0, 0.12)), tone(note(semi + 36), d * 0.6, 9, harm=(0.4,))) * g
def poof(g=1): return add(sweepn(0.5, 300, 1800, 0.9) * 0.8, glide(160, 70, 0.4, 7) * 0.7) * g
def hiss(d=0.5, g=1): t = tt(d); return noise(d, 3500, 11000) * np.minimum(1, t / 0.02) * np.exp(-t * (3.2 / d)) * g
def whoosh(d=0.4, up=True, g=1): return sweepn(d, 300 if up else 3000, 3000 if up else 300, 0.8, g)
def boing(g=1): t = tt(0.4); f = 260 + 220 * np.exp(-t * 9) * np.cos(TAU * 9 * t); return np.sin(TAU * np.cumsum(f) / SR) * env(t, 0.004, 8) * g
def cough(g=1): t = tt(0.2); return (noise(0.2, 300, 2600) * np.minimum(1, t / 0.008) * np.exp(-t * 24) + glide(200, 120, 0.2, 18) * 0.5) * g

def siren(d, g=1): t = tt(d); f = 700 + 260 * np.sign(np.sin(TAU * 3.2 * t)); return (np.sin(TAU * np.cumsum(f) / SR) * 0.6 + np.sin(2 * TAU * np.cumsum(f) / SR) * 0.2) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.08) * g
def water(d, g=1): t = tt(d); return noise(d, 500, 5000) * (0.6 + 0.4 * np.sin(TAU * 11 * t + 3 * np.sin(TAU * 3 * t))) * np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.15) * g
def chirp(g=1): return np.concatenate([glide(2600, 3900, 0.07, 20, (1,)), np.zeros(int(.04 * SR)), glide(3000, 4300, 0.06, 20, (1,))]) * g
def choir(d, g=1):
    t = tt(d); out = np.zeros(len(t))
    for semi, a in ((3, 1), (7, .8), (10, .8), (15, .6), (19, .4)):
        for det in (-0.06, 0.05): out += a * np.sin(TAU * note(semi + det) * t + 0.4 * np.sin(TAU * 5.2 * t))
    return out * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.4) * g / 6
def trill(d, g=1): t = tt(d); f = 1250 + 330 * np.sign(np.sin(TAU * 13 * t)); return np.sin(TAU * np.cumsum(f) / SR) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.1) * (0.7 + 0.3 * np.sin(TAU * 13 * t)) * g
def bell(g=1): t = tt(2.2); return sum(a * np.sin(TAU * f * t) * np.exp(-t * r) for f, a, r in ((1318, 1, 2.2), (2637, .5, 3.5), (3951, .3, 5), (5274, .15, 7), (1975, .25, 3))) * np.minimum(1, t / 0.002) * g

P = fx.put
land = lambda t0, d=0.42: t0 + d * 0.36            # when a dropped tile first touches down (outBounce)
# 1. the hook: typing, the error badge, the magnifier, the strike, the fix
for i in range(6, 13): P(W(1, i) - 0.02, click(2200 + 90 * i, 0.6), 0.22)
P(W(1, 13) - 0.05, glide(620, 360, 0.22, 7, (1, .3)), 0.12); P(W(1, 13) - 0.05, click(900), 0.3)
P(W(1, 15) - 0.1, whoosh(0.35), 0.18); P(W(2, 0) - 0.12, click(1300), 0.45); P(W(2, 0) - 0.1, thud(0.5, 120), 0.3)
P(W(2, 0), sweepn(0.3, 1500, 4000, 0.7), 0.16); P(W(2, 0) + 0.02, glide(420, 300, 0.25, 8, (1, .4)), 0.1)
for k in range(3): P(W(2, 2) - 0.05 + k * 0.08, ding([0, 4, 7][k], d=0.4), 0.13)
P(W(2, 2) + 0.2, click(1800), 0.35); P(W(2, 2) + 0.22, ding(12, d=0.6), 0.14)
# 2. the objection (whip, boing, chalk)
P(S["s2"] - 0.18, whoosh(0.36), 0.35); P(W(3, 0) - 0.1, boing(), 0.25)
for t0 in (W(3, 6) - 0.05, W(3, 6) + 0.2, W(3, 7) - 0.05): P(t0, sweepn(0.3, 2500, 5000, 0.5), 0.1)
P(W(3, 8), sweepn(0.3, 1800, 3500, 0.6), 0.1)
# 3. the tiles: drops, hats, the reveal, the click of ing
P(S["s3"], whoosh(0.4), 0.25)
for i, t0 in enumerate((W(4, 1) - 0.1, W(4, 2) - 0.1, W(4, 3) - 0.1, W(4, 4) - 0.1)): P(land(t0), thud(0.6, 100 + 15 * i), 0.35); P(land(t0), click(1100 + 120 * i), 0.3)
lone = W(4, 7) - 0.1; P(lone, whoosh(0.3, False), 0.18); P(land(lone), thud(1, 70), 0.5); P(land(lone), click(800), 0.35)
dress = W(4, 10) - 0.08; P(dress, tone(note(19), 0.25, 14), 0.12); P(dress + 0.12, tone(note(22), 0.25, 14), 0.1)
off = W(5, 0) - 0.05; P(off, whoosh(0.4), 0.22); P(off, glide(500, 1400, 0.35, 5, (1, .3)), 0.07)
P(W(5, 2) - 0.05, ding(7, d=0.5), 0.14); P(W(5, 3) - 0.05, click(1500), 0.3); P(W(5, 3), boing(0.6), 0.12)
verb = W(5, 6) - 0.12; P(verb, whoosh(0.3), 0.12); P(verb + 0.2, whoosh(0.35, False), 0.2); P(verb + 0.5, click(1000), 0.3)
ing = W(5, 8) - 0.06; P(ing + 0.26, click(3000), 0.6); [P(ing + 0.26 + k * 0.06, ding([7, 11, 14, 19][k], d=0.45), 0.11) for k in range(4)]
# 4. the trick: the slot
a4 = S["s4"]; P(a4 - 0.18, whoosh(0.38, False), 0.3)
for k in range(3): P(a4 + 0.05 + k * 0.07, click(1600 + 200 * k, 0.6), 0.2)
for i in range(7, 11): P(W(6, i) - 0.04, click(1900, 0.5), 0.15)
put = W(6, 3) - 0.1; P(put, ding(9, d=0.4), 0.12); P(W(6, 5), whoosh(0.5), 0.15); P(W(6, 11) + 0.15, click(900), 0.4); P(W(6, 11) + 0.17, thud(0.6, 110), 0.3)
ok = W(6, 13) - 0.08; P(ok, ding(12, d=0.5), 0.14); P(ok + 0.07, ding(16, d=0.6), 0.14)
swap = W(6, 14) - 0.1; P(swap, whoosh(0.35), 0.2); P(land(swap + 0.15), thud(0.7, 100), 0.35)
ing6 = W(6, 15) - 0.06; P(ing6 + 0.24, click(3000), 0.55); [P(ing6 + 0.24 + k * 0.06, ding([7, 11, 14, 19][k], d=0.45), 0.11) for k in range(4)]; P(ing6 + 0.25, ding(24, d=0.5), 0.1)
# 5. three more examples, and the BEGINNER sticker
P(S["s5"], whoosh(0.4), 0.25)
for i, t0 in enumerate((W(7, 3) - 0.14, W(7, 9) - 0.14, W(7, 15) - 0.14)): P(t0, whoosh(0.3, False), 0.15); P(land(t0, 0.48), thud(0.8, 85 + 12 * i), 0.4); P(land(t0, 0.48), tone(note(2 * i), 0.3, 12), 0.15)
for i in (6, 13, 18): P(W(7, i) - 0.05, sweepn(0.22, 1200, 2600, 0.6), 0.12)
beg = W(7, 21) - 0.02; P(beg, noise(0.12, 400, 6000) * np.exp(-tt(0.12) * 30), 0.5); P(beg, thud(0.8, 90), 0.45); P(beg + 0.05, glide(300, 180, 0.3, 6, (1, .4)), 0.12)
flick = W(7, 21) - 0.02 + 0.42; P(flick + 0.15, whoosh(0.3), 0.25); P(flick + 0.15, click(2600), 0.3)
# 6. the rule: words land softly; the big ing; its three letters
P(S["s6"] - 0.24, whoosh(0.3, False), 0.25); P(S["s6"], whoosh(0.3), 0.2)
for i in (0, 1, 2, 3, 5, 6, 7): P(W(8, i) - 0.06, thud(0.4, 140), 0.18)
i8 = W(8, 8); d8 = max(0.6, WE(8, 8) - i8); P(i8 - 0.08, thud(1.1, 60), 0.5); P(i8 - 0.05, choir(1.2), 0.25)
for j in range(3): P(i8 + j * d8 / 3 - 0.03, tone(note([12, 16, 19][j]), 0.35, 8, harm=(1, .3, .15)), 0.14)
# 7. the inbox: pings, the boss, the innocent whistle
P(S["s7"] - 0.18, whoosh(0.36), 0.3)
for i in range(6): P(W(9, 4) - 0.05 + i * 0.16, tone(1760, 0.1, 18, harm=(1, .2)), 0.06)
boss = W(9, 8) - 0.15; P(boss, whoosh(0.3, False), 0.2); P(boss + 0.15, thud(0.9, 55), 0.45); P(boss + 0.15, tone(note(-14), 0.9, 3, harm=(1, .5, .3)), 0.14)
end9 = LE(9) + 0.05
for k, (f0, f1) in enumerate(((1100, 1350), (1350, 1200), (1200, 1500))): P(end9 + k * 0.22, glide(f0, f1, 0.18, 6, (1,)), 0.05)
# 8. the question and the end card
P(S["s8"] - 0.2, whoosh(0.4), 0.3); q = W(10, 0) - 0.12; P(q, click(1400), 0.35); P(q + 0.02, ding(4, d=0.5), 0.15)
P(W(10, 6) + 0.15, sweepn(0.3, 1500, 3500, 0.6), 0.12); P(LE(10) - 0.1, boing(0.7), 0.15)
aE = S["end"]; P(aE, whoosh(0.4), 0.3); P(aE + 0.3, bell(), 0.28); P(aE + 0.85, bell(), 0.12); P(aE + 0.55, ding(11, d=0.7), 0.15)
# ---- music: a sneaky plucked bass and marimba that change character with the scenes
def pluck(semi, d=0.5, g=1): return tone(note(semi - 24), d, 7, 0.003, (1, .5, .25, .12)) * g
def marimba(semi, g=1): return add(tone(note(semi), 0.5, 9, 0.002, (1, 0, 0, .25)), tone(note(semi + 12), 0.2, 22, 0.002, (0.3,))) * g
def shaker(g=1): t = tt(0.06); return noise(0.06, 5000, 12000) * np.exp(-t * 70) * g
def pad(semis, d, g=1):
    t = tt(d); out = sum(np.sin(TAU * note(s) * t) + 0.5 * np.sin(TAU * note(s) * 1.003 * t) for s in semis); return out * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.5) * g / len(semis)
BPM = 104; beat = 60 / BPM
def section(t0, t1, riff, lead=None, shake=True, g=1.0):
    k = 0; t = t0
    while t < t1 - 0.05:
        s = riff[k % len(riff)]
        if s is not None: mu.put(t, pluck(s, 0.45), 0.5 * g)
        if lead and lead[k % len(lead)] is not None: mu.put(t, marimba(lead[k % len(lead)]), 0.22 * g)
        if shake and k % 2 == 1: mu.put(t, shaker(), 0.12 * g)
        k += 1; t += beat / 2
sneak = [0, None, 3, None, 5, 6, 7, None, 0, None, 3, None, 2, None, -2, None]; sneakLead = [None, None, None, 12, None, None, None, 15, None, None, None, 12, None, 10, None, None]
march = [0, 0, 7, None, 0, 0, 7, 5, 3, 3, 10, None, 3, 3, 7, 5]; marchLead = [12, None, 15, 12, 19, None, 15, None, 15, None, 19, 15, 22, None, 19, None]
calm = [3, None, None, None, 10, None, None, None, 8, None, None, None, 10, None, None, None]
happy = [3, None, 10, None, 7, None, 10, None, 8, None, 12, None, 10, None, 14, None]; happyLead = [15, 19, 22, None, 19, 22, 27, None, 20, 24, 27, None, 22, 26, 29, None]
section(0.0, S["s2"], sneak, sneakLead, g=0.85); section(S["s2"], S["s3"], march, None, g=0.8)
section(S["s3"], S["s5"], happy, happyLead, g=0.75); section(S["s5"], S["s6"] - 0.2, march, marchLead, g=0.8)
mu.put(S["s6"] + 0.2, pad([-12, -5, 0], S["s7"] - S["s6"] - 0.2), 0.14)
section(S["s7"] + 0.2, S["s8"], sneak, sneakLead, g=0.8); section(S["s8"] + 0.2, S["end"] - 0.05, happy, happyLead, g=0.8)
def load(p):
    f = wave.open(p); x = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float64) / 32768; assert f.getframerate() == SR; return x
def save(p, x):
    f = wave.open(p, "w"); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); f.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[3], "-af", "highpass=f=70,acompressor=threshold=-22dB:ratio=3:attack=4:release=90:makeup=2.2", "-ar", str(SR), sys.argv[4] + ".voice.wav"], check=True)
v = load(sys.argv[4] + ".voice.wav"); n = int(TOTAL * SR); voice = np.zeros(n); voice[:min(n, len(v))] = v[:n]
# duck the music a little under the voice
H = SR // 50; lv = np.array([np.sqrt(np.mean(voice[i:i + H] ** 2)) for i in range(0, n, H)]); talk = (lv > 0.01).astype(float); sm = np.zeros(len(talk)); q = 0.0
for i in range(len(talk)): q += (talk[i] - q) * (0.3 if talk[i] > q else 0.06); sm[i] = q
duck = np.repeat(1 - 0.45 * sm, H)[:n]
mix = voice + fx.x[:n] * float(sys.argv[5] if len(sys.argv) > 5 else 0.2) + mu.x[:n] * duck * float(sys.argv[6] if len(sys.argv) > 6 else 0.17)
fade = int(0.25 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
out = sys.argv[4]; save(out + ".raw.wav", mix * 0.7); save(out + ".fx.wav", fx.x[:n] * 0.5); save(out + ".music.wav", mu.x[:n] * 0.5)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", out + ".raw.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]); gain = -15.0 - I
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", out + ".raw.wav", "-af", f"volume={gain:.2f}dB,alimiter=limit=0.74:attack=3:release=60:level=disabled", "-ar", "48000", out], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print("integrated", re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1], "LUFS, true peak", re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1], "dBFS, gain applied", round(gain, 2))
