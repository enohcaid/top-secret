"""HIGHER THAN ONCE — Thrive (Tacet Sin) · dark trap × house · 124 BPM · D minor

Concepto: la noche que se sale a perseguir el primer subidón, ese que una vez voló la cabeza y
que no vuelve igual. Se sabe de antemano y se sale igual, hasta que amanece.

Emoción por sección:
  intro      — la calle antes de entrar: pad oscuro filtrado, la llamada apenas insinuada
  verse      — medio tiempo trap, el pulso de caminar solo: 808 que respira, hats con redobles
               de 1/32, huecos para el rap; el verso 2 cambia el patrón y suma un contracanto
  pre-chorus — la subida: el bombo se va, los claps aceleran, la llamada sube y la cortan
  chorus     — la pista: bombo en negras, hat abierto a contratiempo, clap en 2 y 4, sub con
               sidechain, stabs filtrados y la llamada completa (el subidón casi llega)
  bridge     — la mañana: sin bombo, la progresión del estribillo, la llamada a media velocidad
  chorus     — último intento: la llamada duplicada una octava arriba, más capas

Rasgo distintivo: "la llamada que persigue" — un motivo de chops vocales sintéticos (formantes)
que en el pre-estribillo sube escalón por escalón y se corta justo antes de llegar; en el
estribillo llega arriba y cae; en el puente va a media velocidad, como un recuerdo.

Estructura (72 compases, 124 BPM, ~139 s):
  intro 4 · verse 12 · pre-chorus 4 · chorus 8 · verse 12 · chorus 12 · bridge 8 · chorus 12
"""
import json
import os
import sys

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from componer import (SR, hz, t_arr, lp, hp, saw, env_adsr, poner, repitch, reverb_ir, con_reverb,
                      delay_pingpong, paneo, saturar, ochocientos, clap, bombo, hat, pad, pluck, vox)

BPM = 124
BEAT = 60 / BPM
BAR = 4 * BEAT
S = BEAT / 4
rng = np.random.default_rng(20261231)

SEC = [('intro', 4), ('verse', 12), ('pre-chorus', 4), ('chorus', 8),
       ('verse', 12), ('chorus', 12), ('bridge', 8), ('chorus', 12)]
CH = {'Dm': ([50, 57, 62, 65], 38), 'Bb': ([53, 58, 62, 65], 34), 'Gm': ([55, 58, 62, 67], 31),
      'A': ([57, 61, 64, 69], 33), 'C': ([55, 60, 64, 67], 36)}
VERSE = ['Dm', 'Dm', 'Bb', 'C']
CHOR = ['Dm', 'Bb', 'Gm', 'A']
PRE = ['Bb', 'Gm', 'A', 'A']
PROG = {'intro': VERSE, 'verse': VERSE, 'pre-chorus': PRE, 'chorus': CHOR, 'bridge': CHOR}
# La llamada: 4 compases (paso en 1/16, midi, largo en 1/16)
CALL = [[(0, 74, 3), (4, 77, 3), (8, 81, 6)],
        [(0, 77, 3), (4, 74, 3), (8, 70, 6)],
        [(0, 74, 3), (4, 79, 3), (8, 82, 6)],
        [(0, 81, 3), (4, 77, 3), (8, 76, 2), (12, 73, 4)]]
VF = {1: [(12, 74, 3)], 3: [(8, 76, 3), (12, 72, 4)]}          # fragmentos del verso (huecos)
VF2 = {0: [(14, 77, 2)], 1: [(8, 77, 2), (11, 74, 3)], 3: [(8, 76, 3), (12, 72, 4)]}
PRE_CALL = {2: [(10, 74, 2), (13, 77, 3)], 3: [(0, 79, 2), (3, 81, 2), (6, 82, 2)]}   # sube y se corta

N = int((sum(c for _, c in SEC) * BAR + 3.0) * SR)
bus = {k: np.zeros((2, N)) for k in ('drums', 'bajo', 'arm', 'mel', 'fx')}
sc = np.zeros(N)
n808 = []
K, CL, H, HO = bombo(1.2), clap(), hat(), hat(True)
scurve = np.exp(-t_arr(0.3) * 10)
hum = lambda s=0.004: rng.normal(0, s)


# ── Instrumentos propios ─────────────────────────────────────────────────────
def stab(ch, dur, fc, oct_=12):
    t = t_arr(dur + 0.3)
    x = sum(saw(hz(m + oct_), t, d) for m in ch for d in (-0.006, 0.0, 0.006))
    return lp(x * np.exp(-t * 9) * np.minimum(t / 0.004, 1), fc, 2) * 0.06


def reese(m, dur):
    t = t_arr(dur)
    x = saw(hz(m), t, 0.006) + saw(hz(m), t, -0.006) + 0.5 * saw(hz(m) * 2, t, 0.01)
    return lp(x, 420) * env_adsr(len(t), 0.01, 0.1, 0.9, 0.1, dur * 0.95) * 0.1


def riser(dur):
    n = int(dur * SR)
    x = hp(rng.standard_normal((2, n)), 2500)
    return x * np.linspace(0, 1, n) ** 2 * 0.1


# ── Helpers de arreglo ───────────────────────────────────────────────────────
def kick(t, v=0.95, duck=True):
    poner(bus['drums'], paneo(K, 0) * v, t)
    if duck:
        i = int(t * SR)
        L = min(len(scurve), N - i)
        sc[i:i + L] = np.maximum(sc[i:i + L], scurve[:L])


def h(t, v, p=0.3):
    poner(bus['drums'], paneo(H * v, p), t)


def ohat(t, v=0.6):
    o = HO[:int(2.6 * S * SR)].copy()
    o[-200:] *= np.linspace(1, 0, 200)
    poner(bus['drums'], paneo(o * v, -0.3), t)


def roll(t, n, step, v0=0.35, v1=0.9, up=0.05):
    for j in range(n):
        poner(bus['drums'], paneo(repitch(H, 1 + j * up) * (v0 + (v1 - v0) * j / n), 0.3), t + j * step)


def llamada(t0, notas, esc=1.0, vol=1.0, shift=0, voc='o', pan=0.0):
    for st, m, l in notas:
        x = vox(m + shift, max(l * S * esc * 0.95, 0.12), voc, rng)
        poner(bus['mel'], paneo(x * vol, pan), t0 + st * S * esc + hum(0.003))


def b808(t, root, pat, gl0):
    for k, (s, iv, l, g) in enumerate(pat):
        n808.append((t + s * S, root + iv, l * S, gl0 if (k == 0 and g == 0) else g))


# ── Composición ──────────────────────────────────────────────────────────────
c0, ini, vn, cn, prev_root = 0, [], 0, 0, None
for si, (nm, L) in enumerate(SEC):
    ini.append(c0)
    vn += nm == 'verse'
    cn += nm == 'chorus'
    for c in range(L):
        cg = c0 + c
        t = cg * BAR
        name = PROG[nm][c % 4]
        ch, root = CH[name]
        q = c % 4
        last = c == L - 1
        gl0 = 0.07 if (prev_root is not None and prev_root != root) else 0
        if nm == 'intro':
            poner(bus['arm'], pad(ch, BAR, 650) * 1.1, t)
            if c >= 2:
                for s in range(2, 16, 4):
                    h(t + s * S + hum(), 0.4)
                llamada(t, CALL[c - 2], vol=0.55, voc='o', pan=0.15)
            if c == 3:
                poner(bus['fx'], riser(BAR), t)
        elif nm == 'verse':
            v2 = vn == 2
            kicks = [0, 3, 10, 14] if v2 else ([0, 10, 14] if q == 3 else [0, 10])
            for s in kicks:
                kick(t + s * S + hum(0.003), 0.9, False)
            poner(bus['drums'], paneo(CL, 0.05) * 0.75, t + 8 * S + hum(0.003))
            if not v2:
                for s in range(0, 16, 2):
                    if q == 3 and s >= 12:
                        break
                    h(t + s * S + hum(), 0.75 if s % 4 == 0 else 0.4)
                if q == 3:
                    roll(t + 12 * S, 8, S / 2)
                if q == 2:
                    ohat(t + 6 * S)
            else:
                for s in range(16):
                    if q == 1 and s >= 12:
                        break
                    if q == 3 and s >= 12:
                        break
                    if rng.random() < 0.18:
                        continue
                    h(t + s * S + (0.3 * S if s % 2 else 0) + hum(0.003), [0.8, 0.3, 0.5, 0.3][s % 4])
                if q == 1:
                    for j in range(3):
                        h(t + 12 * S + j * BEAT / 3 / 1.0 * 1.0, 0.5 + 0.12 * j)
                if q == 3:
                    roll(t + 12 * S, 8, S / 2)
                ohat(t + 14 * S, 0.5)
            if v2:
                pat = [(0, 0, 3, 0), (3, 12, 2, 0.05), (10, 0, 3, 0), (14, 7 if q == 3 else -5, 2, 0.05)]
            elif q == 3:
                pat = [(0, 0, 7, 0), (8, 12, 2, 0.05), (10, 0, 3, 0), (14, 7, 2, 0.05)]
            else:
                pat = [(0, 0, 7, 0), (10, 0, 4, 0)]
            b808(t, root, pat, gl0)
            poner(bus['arm'], pad([m - 12 for m in ch], BAR, 600) * 0.8, t)
            if q in ((0, 1, 2, 3) if v2 else (0, 2)):
                poner(bus['arm'], paneo(stab(ch, 0.4, 800, 0), -0.2) * 0.8, t + 11 * S)
            llamada(t, (VF2 if v2 else VF).get(q, []), vol=0.7, voc='o')
            if v2 and q % 2 == 1:
                for s in (12, 14):
                    poner(bus['mel'], paneo(pluck(ch[3] + 12, 0.25, 3000) * 0.7, 0.55), t + s * S + hum())
        elif nm == 'pre-chorus':
            if q < 2:
                for s in (0, 10):
                    kick(t + s * S, 0.9, False)
                poner(bus['drums'], paneo(CL, 0.05) * 0.75, t + 8 * S)
                for s in range(0, 16, 2):
                    h(t + s * S + hum(), 0.6 if s % 4 == 0 else 0.35)
            elif q == 2:
                for s in (0, 8):
                    kick(t + s * S, 0.9, False)
                for s in (8, 12, 14):
                    poner(bus['drums'], paneo(CL, 0.05) * 0.6, t + s * S)
                for s in range(16):
                    h(t + s * S + hum(), 0.5 if s % 2 == 0 else 0.3)
            else:
                for j in range(16):
                    poner(bus['drums'], paneo(repitch(CL, 1 + j * 0.03), 0) * (0.25 + 0.04 * j), t + j * S)
                roll(t, 16, S, 0.3, 0.9, 0.03)
            b808(t, root, [(0, 0, 12, gl0)] if q == 3 else [(0, 0, 6, 0), (8, 0, 6, 0.06)], gl0)
            poner(bus['arm'], pad(ch, BAR, 900 + 500 * q) * 0.8, t)
            poner(bus['arm'], paneo(stab(ch, 0.5, 500 + 700 * q), 0.2) * (0.5 + 0.1 * q), t + 3 * S)
            poner(bus['arm'], paneo(stab(ch, 0.5, 500 + 700 * q), -0.2) * (0.5 + 0.1 * q), t + 10 * S)
            llamada(t, PRE_CALL.get(q, []), vol=0.8, voc='o')
            if q == 2:
                poner(bus['fx'], riser(2 * BAR), t)
        elif nm == 'chorus':
            for s in (0, 4, 8, 12):
                kick(t + s * S + hum(0.002))
            for s in (4, 12):
                poner(bus['drums'], paneo(CL, 0.05) * 0.78, t + s * S + hum(0.003))
            for s in range(16):
                if q == 3 and s >= 14:
                    break
                if s % 4 == 2:
                    ohat(t + s * S + hum(), 0.6)
                else:
                    h(t + s * S + (0.2 * S if s % 2 else 0) + hum(), 0.4 if s % 2 == 0 else 0.22)
            if q == 3:
                roll(t + 14 * S, 4, S / 2, 0.4, 0.9)
            b808(t, root, [(2, 0, 3, 0), (6, 12, 2, 0.05), (10, 0, 3, 0), (14, 7, 2, 0.05)], gl0)
            poner(bus['bajo'], paneo(reese(root + 12, BAR * 0.95), 0) * 0.8, t)
            poner(bus['arm'], pad(ch, BAR, 2600) * 0.9, t)
            for k, s in enumerate((3, 6, 10, 13)):
                poner(bus['arm'], paneo(stab(ch, 0.45, 2500), 0.35 * (-1) ** k) * 0.7, t + s * S + hum(0.003))
            llamada(t, CALL[q], vol=1.0, voc='o')
            if cn >= 2:
                for k, idx in enumerate([0, 1, 2, 3, 2, 1, 3, 2]):
                    poner(bus['mel'], paneo(pluck(ch[idx] + 12, 0.2, 4000) * 0.6, 0.6 * (-1) ** k), t + k * 2 * S + hum())
            if cn == 3:
                llamada(t, CALL[q], vol=0.5, shift=12, voc='a', pan=0.4)
        else:  # bridge: la canción despojada, sin bombo, la llamada a media velocidad
            b808(t, root, [(0, 0, 14, gl0)], gl0)
            poner(bus['arm'], pad(ch, BAR, 1800) * 0.9, t)
            if c % 2 == 0:
                poner(bus['arm'], paneo(stab(ch, 1.0, 900, 0), 0.1) * 0.8, t)
            if c == 0:
                for b in range(4):
                    llamada(t + b * BAR * 2, CALL[b], esc=2, vol=0.9, voc='o')
            if c >= 4:
                for s in range(2, 16, 4):
                    h(t + s * S + hum(), 0.35)
            if c == 6:
                poner(bus['fx'], riser(2 * BAR), t)
            if last:
                for j in range(8):
                    poner(bus['drums'], paneo(repitch(CL, 1 + j * 0.04), 0) * (0.25 + 0.06 * j), t + 2 * BEAT + j * BEAT / 4)
        prev_root = root
    c0 += L

# Swell en reversa antes de cada estribillo
ir = reverb_ir(dur=2.6, brillo=6000)
ir_sala = reverb_ir(dur=0.6, decay=8, brillo=7000, seed=11)
for si, (nm, _) in enumerate(SEC):
    if nm == 'chorus':
        sw = con_reverb(pad([m + 12 for m in CH['Dm'][0]], BEAT, 2600), ir, 0.9)[:, :int(BEAT * 2.2 * SR)][:, ::-1]
        poner(bus['fx'], sw * 0.8, ini[si] * BAR - sw.shape[1] / SR)

bus['bajo'] += paneo(ochocientos(n808, N / SR, 2.4), 0) * 0.9

# ── Mezcla ───────────────────────────────────────────────────────────────────
scc = np.clip(sc, 0, 1)
arm = con_reverb(hp(bus['arm'], 130) * (1 - 0.6 * scc), ir, 0.3)
mel = delay_pingpong(bus['mel'], BEAT * 0.75, 0.4, 0.3)
mel = con_reverb(mel * (1 - 0.3 * scc), ir, 0.4)
bajo = bus['bajo'] * (1 - 0.7 * scc)
drums = con_reverb(saturar(bus['drums'], 0.12), ir_sala, 0.07)
body = drums + bajo * 0.9 + arm * 0.9 + mel * 0.9

# Cortes antes de los estribillos (la subida se queda sin llegar)
dip = np.ones(N)
for si in (2, 6):
    te = (ini[si] + SEC[si][1]) * BAR
    dip[int((te - BEAT * 0.7) * SR):int(te * SR)] = 0.05
body *= lp(dip, 60, 1)
mix = body + bus['fx']

# Dinámica por sección
env = np.ones(N)
nivel = {'intro': 0.42, 'verse': 0.72, 'pre-chorus': 0.85, 'chorus': 1.0, 'bridge': 0.7}
for si, (nm, L) in enumerate(SEC):
    env[int(ini[si] * BAR * SR):int((ini[si] + L) * BAR * SR)] = nivel[nm]
env = lp(env, 3, 1)
mix = hp(mix * env, 28)
mix = mix / (np.percentile(np.abs(mix[:, ::7]), 99.95) + 1e-9) * 0.85
mix = np.tanh(mix * 1.15) / np.tanh(1.15)
mix /= np.abs(mix).max() + 1e-9
mix = mix[:, :int((sum(c for _, c in SEC) * BAR + 2.5) * SR)]
mix[:, -int(2 * SR):] *= np.linspace(1, 0, int(2 * SR))
sf.write(sys.argv[1], (mix * 0.95).T, SR, subtype='PCM_16')

print('SECCIONES=' + json.dumps([{'nombre': nm, 'inicio': round(ini[i] * BAR, 2),
                                  'fin': round((ini[i] + L) * BAR, 2), 'compases': L}
                                 for i, (nm, L) in enumerate(SEC)]))
