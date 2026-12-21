// Pelotas ilustradas (hoja de ChatGPT recortada): fútbol y futvóley. Se dibujan girando en canvas;
// mientras la imagen no cargó, se dibuja una de reemplazo.
const IMG = { futbol: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-968fc069c7/pelota-1.webp', futvoley: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-968fc069c7/pelota-2.webp' };
const cache = {};
const cargar = t => cache[t] ||= Object.assign(new Image(), { src: IMG[t] });
cargar('futbol'); cargar('futvoley');

export function dibujarPelota(c, x, y, r, giro = 0, tipo = 'futbol') {
  const im = cargar(tipo);
  c.save(); c.translate(x, y); c.rotate(giro);
  if (im.complete && im.naturalWidth) c.drawImage(im, -r, -r, r * 2, r * 2);
  else { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = '#1d1d2a'; c.lineWidth = 2; c.stroke(); }
  c.restore();
}
export const urlPelota = (tipo = 'futbol') => IMG[tipo];
