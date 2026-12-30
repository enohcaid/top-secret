"""Efectos de sonido sintetizados del video de fin de año (golpes, barridos, subida y brillo). python efectos-fin.py salida.wav"""
import sys, numpy as np, wave
from scipy.signal import butter, sosfilt
SR, B, D = 44100, 60 / 134, 47.0; L = np.zeros((int(SR * D) + SR, 2)); g = np.random.default_rng(27)
def poner(x, t, v=1., pan=0.):
    i = int(max(0, t) * SR); x = x[:len(L) - i] * v; L[i:i + len(x), 0] += x * (1 - max(0, pan)); L[i:i + len(x), 1] += x * (1 + min(0, pan))
def banda(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def barrido(d, a=300, b=5000):
    n = int(d * SR); r = g.standard_normal(n); k = np.linspace(0, 1, n); y = sum(banda(r, f, f * 1.8) * np.exp(-((k - c) / .22) ** 2) for f, c in zip(np.geomspace(a, b, 5), np.linspace(.25, .75, 5))); y *= np.sin(np.pi * k) ** 1.5; return y / np.abs(y).max()
def golpe(d=1.3, f0=130, f1=38):
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 22); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.2) + banda(g.standard_normal(n), 900, 7000) * np.exp(-t * 38) * .35; return np.tanh(y * 1.5) / 1.1
def brillo(d=2.):
    n = int(d * SR); y = np.zeros(n)
    for _ in range(46):
        i = int(g.random() ** 1.6 * n * .75); t = np.arange(n - i) / SR; y[i:] += np.sin(2 * np.pi * g.choice([2093, 2637, 3136, 4186, 5274, 6272]) * t) * np.exp(-t * 9) * g.random()
    return y / np.abs(y).max()
for b, d, p in [(4, .7, 0), (8, .5, -.4), (9.6, .4, .5), (11.2, .4, -.5), (14.2, .6, 0), (20, .4, .5), (22, .3, -.5), (24, .3, .5), (26, .3, -.5), (28, .45, 0), (30.5, .3, -.5), (33, .3, .5), (36, .6, 0), (40.5, .8, 0), (54.6, .7, 0), (64, .45, 0), (66, .35, -.5), (68, .45, 0), (72, .35, .5), (75.5, .5, 0), (77.5, .4, 0), (79.5, .35, -.5), (84, .8, 0)]: poner(barrido(d), b * B - d * .55, .17, p)
for b, v in [(0, .3), (4, .42), (28, .4), (32, .42), (51, .95), (54.6, .45), (64, .45), (81, .4), (84, .5), (97.5, .5)]: poner(golpe(2.2 if b == 51 else 1.3), b * B, v * .55)
n = int(3.2 * B * SR); k = np.linspace(0, 1, n); poner(banda(g.standard_normal(n), 500, 8000) * k ** 2.6 * .3 + np.sin(2 * np.pi * np.cumsum(180 + 900 * k ** 2) / SR) * k ** 2.4 * .1, 51 * B - n / SR, .75)
for b, v in [(41.5, .06), (44, .06), (51, .13), (55, .07), (84.5, .08), (98, .09)]: poner(brillo(), b * B, v)
L = np.clip(L[:int(SR * D)], -1, 1)
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((L * 32000).astype('<i2').tobytes())
