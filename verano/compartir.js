// Compartir un récord recién anotado (botón "Compartir" de la pizarra, records.js): arma una imagen vertical 1080x1920
// lista para la historia de Instagram, con el arroba del club, y la pasa al menú de compartir del celular. En la compu
// (o si el navegador no comparte archivos) la descarga y copia el texto al portapapeles.
import { cartel } from './verano.js';

const CUENTA = '@fctopsecret', LINK = 'topsecret.ar/verano';
const ESCUDO = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/logos/rebrand/Clean%20logo%20Dorado.png';
const cargar = src => new Promise(r => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

async function imagen({ juego, n, unidad, puesto, nombre }) {
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const [fondo, escudo] = await Promise.all([cargar('https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/playa-dia.webp'), cargar(ESCUDO)]);
  c.fillStyle = '#0d1a30'; c.fillRect(0, 0, W, H);
  if (fondo) { const k = Math.max(W / fondo.width, H / fondo.height), w = fondo.width * k, h = fondo.height * k; c.drawImage(fondo, (W - w) / 2, (H - h) / 2, w, h); }
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(7,10,24,.55)'); g.addColorStop(.35, 'rgba(7,10,24,.82)'); g.addColorStop(.75, 'rgba(7,10,24,.88)'); g.addColorStop(1, 'rgba(7,10,24,.6)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const oro = '#ffcf53', claro = '#f6f1e3';
  const texto = (t, y, font, color, sombra = true) => { c.font = font; c.fillStyle = color; c.shadowColor = sombra ? 'rgba(0,0,0,.6)' : 'transparent'; c.shadowBlur = sombra ? 24 : 0; c.fillText(t, W / 2, y); c.shadowBlur = 0; };
  const ajustar = (t, max, peso, tam) => { let s = tam; do { c.font = `${peso} ${s}px 'Arial Black',system-ui,sans-serif`; s -= 4; } while (c.measureText(t).width > max && s > 30); return c.font; };
  if (escudo) { const h = 200, w = escudo.width * h / escudo.height; c.drawImage(escudo, W / 2 - w / 2, 300, w, h); }
  texto('VERANO EN RÍO · TOP SECRET FC', 590, "800 34px system-ui,sans-serif", oro);
  texto('NUEVO RÉCORD', 720, ajustar('NUEVO RÉCORD', 900, 'italic 900', 120), claro);
  texto(juego.toUpperCase(), 800, "800 46px system-ui,sans-serif", 'rgba(246,241,227,.8)');
  texto(String(n), 1110, ajustar(String(n), 900, '900', 330), oro);
  texto(unidad.toUpperCase(), 1200, "900 58px system-ui,sans-serif", claro);
  // puesto en una píldora
  const pt = `PUESTO ${puesto} DE LA PIZARRA`; c.font = "900 44px system-ui,sans-serif"; const pw = c.measureText(pt).width + 80;
  c.fillStyle = 'rgba(255,207,83,.16)'; c.strokeStyle = oro; c.lineWidth = 4; c.beginPath(); c.roundRect(W / 2 - pw / 2, 1265, pw, 86, 43); c.fill(); c.stroke();
  texto(pt, 1324, "900 44px system-ui,sans-serif", oro, false);
  if (nombre) texto(nombre, 1440, ajustar(nombre, 860, '800', 60), claro);
  texto('¿Me superás?', 1560, "italic 900 64px system-ui,sans-serif", claro);
  texto(CUENTA, 1650, "900 60px system-ui,sans-serif", oro);
  texto(LINK, 1720, "700 40px system-ui,sans-serif", 'rgba(246,241,227,.75)');
  return new Promise(r => cv.toBlob(r, 'image/png'));
}

export async function compartirRecord(d) {
  const txt = `Hice ${d.n} ${d.unidad} en ${d.juego} en Verano en Río y quedé ${d.puesto}° en la pizarra. ¿Me superás? ${CUENTA} https://${LINK}/`;
  cartel('Armando tu imagen…', 1200);
  const blob = await imagen(d);
  if (!blob) { cartel('No se pudo armar la imagen', 1600); return; }
  const archivo = new File([blob], `record-verano-${d.n}.png`, { type: 'image/png' });
  try {
    if (navigator.canShare?.({ files: [archivo] })) { await navigator.share({ files: [archivo], text: txt }); return; }
  } catch (e) { if (e?.name === 'AbortError') return; }
  // Compu o navegador sin compartir archivos: descargar la imagen y copiar el texto.
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = archivo.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  try { await navigator.clipboard.writeText(txt); } catch {}
  cartel(`Imagen descargada: subila a tu historia y arrobá ${CUENTA}`, 3200);
}
