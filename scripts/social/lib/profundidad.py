"""Mapa de profundidad (claro = cerca) de fotos, para mover la camara en 3D sobre una imagen fija.
python scripts/social/lib/profundidad.py a.jpg b.jpg ...  ->  a-prof.png b-prof.png   (Depth Anything V2 small, CPU)"""
import sys, os, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
o = ort.SessionOptions(); o.intra_op_num_threads = 4
s = ort.InferenceSession('fuentes/ia/modelos/depth-anything-v2-small.onnx', o, providers=['CPUExecutionProvider'])
for f in sys.argv[1:]:
    d = os.path.splitext(f)[0] + '-prof.png'
    if os.path.exists(d): continue
    im = Image.open(f).convert('RGB'); w, h = im.size; k = 700 / max(w, h); W, H = [max(14, round(v * k / 14) * 14) for v in (w, h)]
    x = (np.asarray(im.resize((W, H), Image.LANCZOS), np.float32) / 255 - [.485, .456, .406]) / [.229, .224, .225]
    y = s.run(None, {s.get_inputs()[0].name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    lo, hi = np.percentile(y, [1, 99]); y = np.clip((y - lo) / (hi - lo), 0, 1)
    Image.fromarray((y * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2.2)).save(d); print(d, flush=True)
