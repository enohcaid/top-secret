"""Control de caras de una imagen generada: cuenta la gente y dice a qué jugador se parece cada cara, comparando con sus renders.
  python scripts/controlar-caras.py imagen.png [--esperados gt1,gt2] [--cuantos N]
No reemplaza mirar la imagen: es una alarma. Con la cara muy inclinada o de menos de 60 px se equivoca. Modelos en fuentes/ia/modelos (YuNet y SFace, de opencv_zoo). Corre en CPU."""
import sys, os, glob, argparse, numpy as np, cv2
sys.stdout.reconfigure(encoding='utf-8')
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = os.path.join(RAIZ, 'fuentes', 'ia', 'modelos')
cv2.setNumThreads(2)
det = cv2.FaceDetectorYN.create(os.path.join(M, 'face_detection_yunet_2023mar.onnx'), '', (320, 320), .65, .3, 50)
rec = cv2.FaceRecognizerSF.create(os.path.join(M, 'face_recognition_sface_2021dec.onnx'), '')

def leer(p, fondo=90):
    im = cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_UNCHANGED)
    if im is None: raise SystemExit('No se pudo leer ' + p)
    if im.ndim == 2: return cv2.cvtColor(im, cv2.COLOR_GRAY2BGR)
    if im.shape[2] == 4: a = im[..., 3:] / 255.; return (im[..., :3] * a + fondo * (1 - a)).astype(np.uint8)
    return im

def caras(im, giros=(0, 1, 2, 3), lados=(1400, 640)):
    """Busca en los cuatro giros (rondas vistas desde abajo) y a dos escalas. Devuelve [(x, y, tam, puntaje, vector)] sobre la imagen original."""
    H, W = im.shape[:2]; todas = []
    for esc in sorted({min(1, l / max(H, W)) for l in lados}):
        ch = cv2.resize(im, None, fx=esc, fy=esc)
        for g in giros:
            r = ch if g == 0 else cv2.rotate(ch, [cv2.ROTATE_90_CLOCKWISE, cv2.ROTATE_180, cv2.ROTATE_90_COUNTERCLOCKWISE][g - 1])
            h, w = r.shape[:2]; det.setInputSize((w, h)); _, f = det.detect(r)
            for c in ([] if f is None else f):
                x, y = c[0] + c[2] / 2, c[1] + c[3] / 2
                x, y = [(x, y), (y, w - 1 - x), (w - 1 - x, h - 1 - y), (h - 1 - y, x)][g]
                v = rec.feature(rec.alignCrop(r, c)).flatten(); todas.append((x / esc, y / esc, max(c[2], c[3]) / esc, float(c[14]), v / np.linalg.norm(v)))
    todas.sort(key=lambda c: -c[3]); sal = []
    for c in todas:
        if all((c[0] - o[0]) ** 2 + (c[1] - o[1]) ** 2 > (.55 * max(c[2], o[2])) ** 2 for o in sal): sal.append(c)
    return sal

def galeria():
    g = {}
    for d in sorted(glob.glob(os.path.join(RAIZ, 'Renders', '*', ''))):
        gt = os.path.basename(d[:-1]); fs = [f for n in ('Frente5', 'Frente4', 'Brazos4', 'Pose4') for f in glob.glob(d + n + '.png')]
        if not fs: continue
        clave = [(f, os.path.getmtime(f)) for f in fs]; vs = []
        for f, _ in clave:
            c = caras(leer(f), (0,), (900,))
            if c: vs.append(max(c, key=lambda c: c[2])[4])
        if vs: g[gt] = np.array(vs)
    return g

def main():
    a = argparse.ArgumentParser(); a.add_argument('imagen', nargs='+'); a.add_argument('--esperados', default=''); a.add_argument('--cuantos', type=int); a = a.parse_args()
    cache = os.path.join(M, 'galeria-caras.npz'); ult = max(os.path.getmtime(f) for f in glob.glob(os.path.join(RAIZ, 'Renders', '*', '*4.png')) + [__file__])
    if os.path.exists(cache) and os.path.getmtime(cache) > ult: z = np.load(cache); G = {k: z[k] for k in z.files}
    else: G = galeria(); np.savez(cache, **G)
    esp = [e for e in a.esperados.split(',') if e]; mal = 0
    for e in esp:
        if e not in G: print('sin cara de referencia:', e)
    for p in a.imagen:
        cs = sorted(caras(leer(p)), key=lambda c: -c[2]); filas = []
        for c in cs:
            r = sorted(((float((v @ c[4]).max()), k) for k, v in G.items()), reverse=True); filas.append(dict(x=round(c[0]), y=round(c[1]), tam=round(c[2]), det=round(c[3], 2), top=[(k, round(s, 2)) for s, k in r[:3]], v=c[4]))
        # sin parecido con nadie y con detección floja suele ser un escudo, una rodilla o un pliegue, no una cara
        for f in filas: f['cara'] = f['det'] >= .87 or f['top'][0][1] >= .363
        ok = [f for f in filas if f['cara']]; print(f'{os.path.basename(p)}: {len(ok)} caras' + (f' (+{len(filas) - len(ok)} descartadas)' if len(ok) < len(filas) else ''))
        for f in ok: print(f"  ({f['x']},{f['y']}) {f['tam']}px det {f['det']}  " + '  '.join(f'{k} {s}' for k, s in f['top']))
        av = []
        if a.cuantos and len(ok) != a.cuantos: av.append(f'se esperaban {a.cuantos} caras y hay {len(ok)}')
        for f in ok:
            if f['tam'] >= 60 and f['top'][0][1] < .4: av.append(f"la cara de ({f['x']},{f['y']}) no se parece a nadie del plantel: ¿inventada?")
        for k in {f['top'][0][0] for f in ok}:
            r = [f for f in ok if f['top'][0][0] == k and f['top'][0][1] >= .5]
            if len(r) > 1: av.append(f'{k} parece estar {len(r)} veces')
        for e in esp:
            if e in G and ok:
                s = max(float((G[e] @ f['v']).max()) for f in ok)
                if s < .4: av.append(f'no encuentro a {e} (parecido {s:.2f})')
        for x in av: print('  OJO:', x)
        mal |= bool(av)
    sys.exit(mal)
if __name__ == '__main__': main()
