// Cosas que vuelan y flotan en la playa: todas se pueden tocar (desde lejos, sin caminar hasta el agua).
// Gaviotas que se espantan, un barrilete, una avioneta con cartel, un velero, una boya, una pelota inflable,
// un flotador y una botella con un mensaje. La avioneta y la botella esconden secretos.
// Todo es ilustración animé (https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/v-*.webp) pintada en dibujo(c, p, t, w, h, y0) de mundo.js; se mueve con mover(o, t, dt).
import { poner, cam, mar, globo, reaccionar, ORILLA } from './mundo.js';
import { sonidoEn, gaviota } from './sonido.js';

const LEJOS = 200; // alcance: se tocan desde donde estés
const TAU = Math.PI * 2;
const uno = a => a[Math.random() * a.length | 0];
// Hacia qué lado de la pantalla se mueve algo que avanza (vx, vz) en el mundo.
const ladoPantalla = (vx, vz) => Math.sign(vx * Math.cos(cam.yaw) - vz * Math.sin(cam.yaw)) || 1;
// Vaivén del agua en un punto (mismo período que las olas del dibujo).
const vaiven = (o, t, amp = .12) => Math.sin(t * 1.4 + o.x * .35 + o.z * .2) * amp + Math.sin(mar.fase * TAU + o.x * .1) * amp * .6;

// Imágenes: se cargan una sola vez.
const IMG = {};
const img = n => IMG[n] ||= Object.assign(new Image(), { src: `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-12257ce93e/${n}.webp` });
['v-gaviota-1', 'v-gaviota-2', 'v-gaviota-3', 'v-barrilete', 'v-avioneta', 'v-cartel', 'v-velero', 'v-boya', 'v-pelota-inflable', 'v-flotador', 'v-botella'].forEach(img);
// Pinta la imagen n centrada en (x, y) con un ancho o alto en px (el otro sale de la proporción).
// lado -1 la espeja; rot gira alrededor del centro. Devuelve [ancho, alto] pintados.
function pintar(c, n, x, y, { ancho, alto, lado = 1, rot = 0, esc } = {}) {
  const im = img(n); if (!im.naturalWidth) return [0, 0];
  const k = esc ?? (ancho ? ancho / im.naturalWidth : alto / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
  c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (lado < 0) c.scale(-1, 1); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
  return [w, h];
}

// Parte sumergida + ondas alrededor de lo que flota.
function flotando(c, p, t, w, dibujar) {
  c.save(); c.beginPath(); c.rect(p.x - w * 3, -1e4, w * 6, 1e4 + p.y + 1); c.clip(); dibujar(); c.restore();
  const k = p.k;
  for (let i = 0; i < 2; i++) {
    const f = ((t * .5 + i * .5) % 1), r = w * (.55 + f * .6);
    c.strokeStyle = `rgba(255,255,255,${.55 * (1 - f)})`; c.lineWidth = Math.max(1, k * .03);
    c.beginPath(); c.ellipse(p.x, p.y, r, Math.max(1.5, r * .16), 0, 0, TAU); c.stroke();
  }
}

export function armarVoladores({ secreto }) {
  // ── Gaviotas: vuelan en círculos; si las tocás, chillan, se espantan y vuelven al rato ──
  const DICHOS = ['¡Iiiih! Se espantó.', 'Se fue chillando. Tenía una papa frita en el pico.', 'Dio una vuelta y volvió a mirar la heladerita.', 'Ni te registró.'];
  [[-6, 22, 7, 6.5], [12, 28, 9, 9], [-20, 14, 6, 7.5]].forEach(([cx, cz, rad, alt], i) => poner({
    x: cx, z: cz, alto: 1.1, ancho: 1.7, sobre: alt, sinSombra: true, alcance: LEJOS, cx, cz, rad, alt, ang: i * 2.1, susto: 0,
    mover(o, t, dt) {
      o.susto = Math.max(0, o.susto - dt);
      const vel = o.susto > 0 ? .9 : .32, r = o.rad + (o.susto > 0 ? (6 - o.susto) * 3 : 0);
      o.ang += vel * dt * (i % 2 ? 1 : -1);
      const nx = o.cx + Math.cos(o.ang) * r, nz = o.cz + Math.sin(o.ang) * r * .6;
      o.vx = nx - o.x; o.vz = nz - o.z; o.x = nx; o.z = nz;
      const meta = o.alt + (o.susto > 0 ? 9 * Math.sin(Math.min(1, (6 - o.susto) / 2) * Math.PI / 2) : 0) + Math.sin(t * .7 + i) * .8;
      o.sobre += (meta - o.sobre) * Math.min(1, dt * 1.5);
    },
    dibujo(c, p, t, w, h, y0) {
      const lado = ladoPantalla(this.vx || 0, this.vz || 0), ritmo = this.susto > 0 ? 14 : 5;
      // aleteo: arriba, medio, planeo, medio… (asustada no planea)
      const ciclo = this.susto > 0 ? [1, 2] : [1, 2, 3, 3, 2], cuadro = ciclo[Math.floor(t * ritmo + i * 1.7) % ciclo.length];
      pintar(c, 'v-gaviota-' + cuadro, p.x, y0 + h * .5, { esc: w / 330, lado });
    },
    clic(o) {
      if (o.susto > 0) return;
      o.susto = 6; gaviota(o.x, o.z); sonidoEn('aleteo', o.x, o.z);
      globo(o, uno(DICHOS), 2200);
    },
  }));

  // ── Barrilete negro y dorado: se mece con el viento; tocarlo le hace dar un rulo ──
  const barrilete = poner({
    x: -15, z: 5, alto: 1.9, ancho: 1.2, sobre: 13, sinSombra: true, alcance: LEJOS, rulo: 0, toques: 0,
    mover(o, t, dt) { o.rulo = Math.max(0, o.rulo - dt); o.sobre = 13 + Math.sin(t * .6) * 1.2 + (o.rulo > 0 ? Math.sin((1.4 - o.rulo) / 1.4 * Math.PI) * 3 : 0); o.x = -15 + Math.sin(t * .27) * 2; },
    dibujo(c, p, t, w, h, y0) {
      const cx = p.x, cy = y0 + h * .4, giro = this.rulo > 0 ? (1.4 - this.rulo) / 1.4 * TAU : Math.sin(t * 1.6) * .18;
      // hilo hasta la arena (sale de la punta de abajo del rombo)
      c.strokeStyle = 'rgba(28,33,64,.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy + h * .02); c.quadraticCurveTo(cx + w * 2, (cy + p.y) / 2, cx + w * 1.2, p.y); c.stroke();
      pintar(c, 'v-barrilete', cx, cy, { alto: h * 1.1, rot: giro });
    },
    clic(o) {
      if (o.rulo > 0) return;
      o.rulo = 1.4; o.toques++; sonidoEn('barrilete', o.x, o.z);
      globo(o, o.toques === 1 ? 'Barrilete negro y dorado. Lo remonta un hincha desde la arena.' : uno(['¡Rulo!', 'Otro rulo. El viento ayuda.', 'Casi se engancha en la palmera.']), 2200);
    },
  });

  // ── Avioneta con cartel: pasa sobre el mar, ida y vuelta; tocarla la primera vez es un secreto ──
  const avioneta = poner({
    x: -90, z: 50, alto: 3, ancho: 6.5, sobre: 7.5, sinSombra: true, alcance: LEJOS, dir: 1, cartel: 'VERANO EN RÍO · TOP SECRET FC', vuelo: 0,
    mover(o, t, dt) {
      o.x += o.dir * 9 * dt; o.sobre = 7.5 + Math.sin(t * .5) * 1;
      if (Math.abs(o.x) > 95) { o.dir = -Math.sign(o.x); o.x = Math.sign(o.x) * 95; }
    },
    dibujo(c, p, t, w, h, y0) {
      const lado = ladoPantalla(this.dir, 0), cy = y0 + h * .5;
      c.save(); c.translate(p.x, cy); c.scale(lado, 1);
      // avioneta adelante (derecha) y el cartel atrás, espejado para que la soga quede del lado de la cola
      const [aw] = pintar(c, 'v-avioneta', w * .29, 0, { ancho: w * .42, rot: Math.sin(t * .9) * .03 });
      const cw = w * .6, cx = w * .29 - aw / 2 - cw / 2 + w * .02, ond = Math.sin(t * 5) * h * .03;
      const [, ch] = pintar(c, 'v-cartel', cx, h * .05 + ond, { ancho: cw, lado: -1 });
      if (ch) { // texto sobre la tela (sin la soga), siempre derecho
        c.save(); c.scale(lado, 1);
        c.fillStyle = '#0d1a30'; c.font = `900 ${Math.max(6, ch * .42)}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(this.cartel, lado * (cx - cw * .04), h * .05 + ond, cw * .8);
        c.restore();
      }
      c.restore();
    },
    clic(o) {
      sonidoEn('avioneta', o.x, o.z);
      if (secreto('avioneta')) { o.cartel = 'VAMOS TOP SECRET'; return globo(o, 'La avioneta mueve las alas para saludar y en la vuelta cambia el cartel: "VAMOS TOP SECRET". Nadie sabe quién la pagó.', 4200); }
      globo(o, o.cartel === 'VAMOS TOP SECRET' ? 'Sigue paseando el cartel. Alguien del club tiene contactos.' : 'Pasa la avioneta con el cartel del club.', 2600);
    },
  });

  // ── Velero: deriva despacio mar adentro, se balancea con las olas ──
  poner({
    x: 20, z: 42, alto: 5.2, ancho: 4.6, sobre: -.25, sinSombra: true, alcance: LEJOS, dir: -1,
    mover(o, t, dt) { o.x += o.dir * .7 * dt; if (Math.abs(o.x) > 45) o.dir = -Math.sign(o.x); o.ola = vaiven(o, t, .18); o.sobre = -.25 + o.ola; },
    dibujo(c, p, t, w, h, y0) {
      const lado = ladoPantalla(this.dir, 0), inc = Math.sin(t * 1.1 + this.x * .2) * .05;
      flotando(c, p, t, h * .45, () => pintar(c, 'v-velero', p.x, y0 + h * .56, { alto: h, lado, rot: inc }));
    },
    clic(o) { sonidoEn('bocina', o.x, o.z); reaccionar(o); globo(o, uno(['¡Tuuuu! Desde el velero saludan con una bandera negra y dorada.', '¡Tuuuu! El velero contesta el saludo.', 'Un velero sin apuro. Va para Niterói.']), 2800); },
  });

  // ── Boya: marca hasta dónde se puede nadar; suena la campana ──
  poner({
    x: 7, z: 27, alto: 1.4, ancho: .95, sobre: -.15, sinSombra: true, alcance: LEJOS,
    mover(o, t) { o.sobre = -.15 + vaiven(o, t, .14); },
    dibujo(c, p, t, w, h, y0) {
      const inc = Math.sin(t * 1.6 + 1) * .1;
      flotando(c, p, t, w * .9, () => pintar(c, 'v-boya', p.x, y0 + h * .58, { alto: h, rot: inc }));
    },
    clic(o) { sonidoEn('campana', o.x, o.z); reaccionar(o); globo(o, uno(['¡Dong, dong! La boya: hasta acá se nada.', 'La campana de la boya. Se oye desde la barraca.', 'Una boya. El guardavidas la mira más que al mar.']), 2600); },
  });

  // ── Pelota inflable: va y viene con las olas; tocarla la hace saltar ──
  poner({
    x: -4, z: 17.5, alto: .6, ancho: .6, sobre: -.05, sinSombra: true, alcance: LEJOS, vy: 0, alto0: 0, giro: 0,
    mover(o, t, dt) {
      o.z = ORILLA + 2.2 + Math.sin(mar.fase * TAU) * .8; o.x = -4 + Math.sin(t * .13) * 3;
      if (o.alto0 > 0 || o.vy) { o.vy -= 14 * dt; o.alto0 += o.vy * dt; o.giro += dt * 8; if (o.alto0 <= 0) { o.alto0 = 0; o.vy = Math.abs(o.vy) > 2.5 ? -o.vy * .35 : 0; if (o.vy) sonidoEn('chapuzon', o.x, o.z); } }
      o.sobre = -.05 + vaiven(o, t, .08) + o.alto0; o.giro += dt * .4;
    },
    dibujo(c, p, t, w, h, y0) {
      const pinta = () => pintar(c, 'v-pelota-inflable', p.x, y0 + h * .5, { alto: h, rot: this.giro });
      if (this.alto0 > .05) pinta(); else flotando(c, p, t, h * .8, pinta);
    },
    clic(o) { if (o.alto0 > 0) return; o.vy = 6.5; o.alto0 = .01; sonidoEn('chapuzon', o.x, o.z); globo(o, uno(['¡Plaf!', 'La pelota salta y vuelve al agua.', '¿De quién es esta pelota?']), 1800); },
  });

  // ── Flotador de dona: gira solo, sin dueño ──
  poner({
    x: 15, z: 20.5, alto: 1.1, ancho: 1.5, sobre: -.08, sinSombra: true, alcance: LEJOS,
    mover(o, t) { o.sobre = -.08 + vaiven(o, t, .1); o.x = 15 + Math.sin(t * .09) * 4; },
    dibujo(c, p, t, w, h, y0) {
      flotando(c, p, t, w * .55, () => pintar(c, 'v-flotador', p.x, y0 + h * .62, { ancho: w, rot: Math.sin(t * .8) * .05 }));
    },
    clic(o) { reaccionar(o); sonidoEn('chapuzon', o.x, o.z); globo(o, uno(['Un flotador rosa, sin dueño. Gira solo.', 'Alguien lo va a extrañar a la tarde.', 'Se fue un poco más adentro.']), 2400); },
  });

  // ── Botella con mensaje: llega con las olas y brilla de a ratos; leerla es un secreto ──
  const botella = poner({
    x: 22, z: 17, alto: .55, ancho: .9, sobre: -.04, sinSombra: true, alcance: LEJOS, brilla: true,
    mover(o, t) { o.z = ORILLA + 1.4 + Math.sin(mar.fase * TAU + .6) * .6; o.x = 22 + Math.sin(t * .07) * 2; o.sobre = -.04 + vaiven(o, t, .06); },
    dibujo(c, p, t, w, h, y0) {
      flotando(c, p, t, w * .6, () => pintar(c, 'v-botella', p.x, y0 + h * .62, { ancho: w, rot: -.15 + Math.sin(t * 1.3) * .12 }));
    },
    clic(o) {
      sonidoEn('vidrio', o.x, o.z);
      if (secreto('botella')) { o.brilla = false; return globo(o, 'Una botella con un papel adentro: "Al que la encuentre: el lunes hay prueba en el predio. Traé botines. — Top Secret". La letra es de hace años.', 5200); }
      globo(o, 'La botella vacía sigue flotando. El mensaje ya lo leíste.', 2400);
    },
  });

  return { barrilete, avioneta, botella };
}
