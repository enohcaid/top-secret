// Cosas que vuelan y flotan en la playa: todas se pueden tocar (desde lejos, sin caminar hasta el agua).
// Gaviotas que se espantan, un barrilete, una avioneta con cartel, un velero, una boya, una pelota inflable,
// un flotador y una botella con un mensaje. La avioneta y la botella esconden secretos.
// Todo se dibuja por código (dibujo(c, p, t, w, h, y0) de mundo.js) y se mueve con mover(o, t, dt).
import { poner, cam, mar, globo, reaccionar, ORILLA } from './mundo.js';
import { sonidoEn, gaviota } from './sonido.js';

const LEJOS = 200; // alcance: se tocan desde donde estés
const TAU = Math.PI * 2;
const uno = a => a[Math.random() * a.length | 0];
// Hacia qué lado de la pantalla se mueve algo que avanza (vx, vz) en el mundo.
const ladoPantalla = (vx, vz) => Math.sign(vx * Math.cos(cam.yaw) - vz * Math.sin(cam.yaw)) || 1;
// Vaivén del agua en un punto (mismo período que las olas del dibujo).
const vaiven = (o, t, amp = .12) => Math.sin(t * 1.4 + o.x * .35 + o.z * .2) * amp + Math.sin(mar.fase * TAU + o.x * .1) * amp * .6;

// Parte sumergida + ondas alrededor de lo que flota.
function flotando(c, p, t, w, dibujar) {
  c.save(); c.beginPath(); c.rect(p.x - w * 2, -1e4, w * 4, 1e4 + p.y + 1); c.clip(); dibujar(); c.restore();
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
    x: cx, z: cz, alto: .9, ancho: 1.7, sobre: alt, sinSombra: true, alcance: LEJOS, cx, cz, rad, alt, ang: i * 2.1, susto: 0,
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
      const lado = ladoPantalla(this.vx || 0, this.vz || 0), x = p.x, y = y0 + h * .55;
      const ritmo = this.susto > 0 ? 16 : 6, al = Math.sin(t * ritmo + i) * h * .38, s = w / 2;
      c.save(); c.translate(x, y); c.scale(lado, 1);
      c.lineCap = 'round'; c.lineJoin = 'round';
      // alas
      c.fillStyle = '#f4f3ee'; c.strokeStyle = '#3a3f52'; c.lineWidth = Math.max(1, s * .05);
      for (const sg of [-1, 1]) {
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sg * s * .45, -h * .1 - al * .5, sg * s, -al);
        c.quadraticCurveTo(sg * s * .5, h * .08 - al * .2, 0, h * .1); c.fill(); c.stroke();
        c.fillStyle = '#2b2f3d'; c.beginPath(); c.moveTo(sg * s * .78, -al * .82); c.lineTo(sg * s, -al); c.lineTo(sg * s * .86, -al * .6); c.fill(); c.fillStyle = '#f4f3ee';
      }
      // cuerpo, cabeza y pico
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, h * .05, s * .32, h * .13, 0, 0, TAU); c.fill(); c.stroke();
      c.beginPath(); c.arc(s * .3, -h * .04, h * .1, 0, TAU); c.fill(); c.stroke();
      c.fillStyle = '#ffb020'; c.beginPath(); c.moveTo(s * .38, -h * .05); c.lineTo(s * .52, -h * .02); c.lineTo(s * .38, h * .0); c.fill();
      c.fillStyle = '#1c2140'; c.beginPath(); c.arc(s * .33, -h * .07, Math.max(.8, h * .022), 0, TAU); c.fill();
      c.restore();
    },
    clic(o) {
      if (o.susto > 0) return;
      o.susto = 6; gaviota(o.x, o.z); sonidoEn('aleteo', o.x, o.z);
      globo(o, uno(DICHOS), 2200);
    },
  }));

  // ── Barrilete negro y dorado: se mece con el viento; tocarlo le hace dar un rulo ──
  const barrilete = poner({
    x: -15, z: 5, alto: 1.5, ancho: .75, sobre: 13, sinSombra: true, alcance: LEJOS, rulo: 0, toques: 0,
    mover(o, t, dt) { o.rulo = Math.max(0, o.rulo - dt); o.sobre = 13 + Math.sin(t * .6) * 1.2 + (o.rulo > 0 ? Math.sin((1.4 - o.rulo) / 1.4 * Math.PI) * 3 : 0); o.x = -15 + Math.sin(t * .27) * 2; },
    dibujo(c, p, t, w, h, y0) {
      const cx = p.x, cy = y0 + h * .35, giro = this.rulo > 0 ? (1.4 - this.rulo) / 1.4 * TAU : Math.sin(t * 1.6) * .22;
      // hilo hasta la arena
      c.strokeStyle = 'rgba(28,33,64,.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy + h * .3); c.quadraticCurveTo(cx + w * 2, (cy + p.y) / 2, cx + w * 1.2, p.y); c.stroke();
      c.save(); c.translate(cx, cy); c.rotate(giro);
      const r = h * .32;
      c.fillStyle = '#0d1a30'; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .75, 0); c.lineTo(0, r * 1.25); c.lineTo(-r * .75, 0); c.closePath(); c.fill();
      c.fillStyle = '#ffcf53'; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .75, 0); c.lineTo(0, 0); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, r * 1.25); c.lineTo(-r * .75, 0); c.lineTo(0, 0); c.closePath(); c.fill();
      c.strokeStyle = '#ffcf53'; c.lineWidth = Math.max(1, r * .04); c.beginPath(); c.moveTo(0, -r); c.lineTo(0, r * 1.25); c.moveTo(-r * .75, 0); c.lineTo(r * .75, 0); c.stroke();
      // cola con moñitos
      c.strokeStyle = '#1c2140'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, r * 1.25);
      const pts = []; for (let k = 1; k <= 8; k++) { const px = Math.sin(t * 3 + k * .9) * r * .3, py = r * 1.25 + k * r * .32; c.lineTo(px, py); pts.push([px, py]); } c.stroke();
      pts.forEach(([px, py], k) => { if (k % 2) return; c.fillStyle = k % 4 ? '#ffcf53' : '#ff6a4d'; c.beginPath(); c.ellipse(px, py, r * .12, r * .06, .5, 0, TAU); c.fill(); });
      c.restore();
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
      const pw = w * .2, ph = h * .5, frente = w / 2, cola = frente - pw, cartelX1 = cola - w * .08, cartelX0 = -w / 2;
      // cartel (atrás de la avioneta)
      c.strokeStyle = '#3a3f52'; c.lineWidth = 1; c.beginPath(); c.moveTo(cola, 0); c.lineTo(cartelX1, -h * .05); c.stroke();
      const ond = k => Math.sin(t * 6 + k * 5) * h * .04;
      c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(cartelX1, -h * .3 + ond(0));
      for (let k = 0; k <= 10; k++) c.lineTo(cartelX1 + (cartelX0 - cartelX1) * k / 10, -h * .3 + ond(k / 10));
      for (let k = 10; k >= 0; k--) c.lineTo(cartelX1 + (cartelX0 - cartelX1) * k / 10, h * .2 + ond(k / 10));
      c.fill(); c.strokeStyle = '#ffcf53'; c.lineWidth = Math.max(1, h * .03); c.stroke();
      c.save(); c.scale(lado, 1); // el texto siempre se lee derecho
      c.fillStyle = '#0d1a30'; c.font = `900 ${Math.max(6, h * .32)}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(this.cartel, lado * (cartelX0 + cartelX1) / 2, -h * .05 + ond(.5), Math.abs(cartelX1 - cartelX0) * .92);
      c.restore();
      // avioneta
      c.fillStyle = '#e9e2cf'; c.strokeStyle = '#28396e'; c.lineWidth = Math.max(1, h * .03);
      c.beginPath(); c.moveTo(cola, -ph * .1); c.quadraticCurveTo(cola + pw * .5, -ph * .35, frente, -ph * .05); c.lineTo(frente, ph * .12); c.quadraticCurveTo(cola + pw * .5, ph * .25, cola, ph * .08); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#28396e'; c.beginPath(); c.moveTo(cola, -ph * .05); c.lineTo(cola - pw * .05, -ph * .55); c.lineTo(cola + pw * .18, -ph * .1); c.fill(); // timón
      c.fillRect(cola + pw * .35, -ph * .2, pw * .28, ph * .08); // ala
      c.fillStyle = '#9fd3ff'; c.fillRect(cola + pw * .62, -ph * .22, pw * .16, ph * .14); // ventanilla
      c.strokeStyle = `rgba(40,40,60,${.4 + .3 * Math.sin(t * 60)})`; c.beginPath(); c.moveTo(frente + 1, -ph * .4); c.lineTo(frente + 1, ph * .45); c.stroke(); // hélice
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
    x: 20, z: 42, alto: 5.2, ancho: .85, sobre: -.25, sinSombra: true, alcance: LEJOS, dir: -1,
    mover(o, t, dt) { o.x += o.dir * .7 * dt; if (Math.abs(o.x) > 45) o.dir = -Math.sign(o.x); o.ola = vaiven(o, t, .18); o.sobre = -.25 + o.ola; },
    dibujo(c, p, t, w, h, y0) {
      const lado = ladoPantalla(this.dir, 0), inc = Math.sin(t * 1.1 + this.x * .2) * .06;
      flotando(c, p, t, w, () => {
        c.save(); c.translate(p.x, y0 + h); c.rotate(inc); c.scale(lado, 1);
        // velas
        c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(w * .04, -h * .96); c.quadraticCurveTo(w * .6, -h * .55, w * .5, -h * .24); c.lineTo(w * .04, -h * .24); c.fill();
        c.fillStyle = '#ffcf53'; c.beginPath(); c.moveTo(-w * .04, -h * .82); c.quadraticCurveTo(-w * .4, -h * .5, -w * .44, -h * .26); c.lineTo(-w * .04, -h * .26); c.fill();
        c.fillStyle = '#5a4630'; c.fillRect(-w * .025, -h, w * .05, h * .82); // mástil
        c.fillStyle = '#0d1a30'; c.beginPath(); c.moveTo(w * .02, -h); c.lineTo(w * .22, -h * .96 + Math.sin(t * 7) * h * .01); c.lineTo(w * .02, -h * .92); c.fill(); // banderita
        // casco
        c.fillStyle = '#0d1a30'; c.beginPath(); c.moveTo(-w * .62, -h * .2); c.lineTo(w * .7, -h * .2); c.lineTo(w * .46, h * .02); c.lineTo(-w * .5, h * .02); c.closePath(); c.fill();
        c.fillStyle = '#ffcf53'; c.fillRect(-w * .58, -h * .16, w * 1.22, h * .025);
        c.restore();
      });
    },
    clic(o) { sonidoEn('bocina', o.x, o.z); reaccionar(o); globo(o, uno(['¡Tuuuu! Desde el velero saludan con una bandera negra y dorada.', '¡Tuuuu! El velero contesta el saludo.', 'Un velero sin apuro. Va para Niterói.']), 2800); },
  });

  // ── Boya: marca hasta dónde se puede nadar; suena la campana ──
  poner({
    x: 7, z: 27, alto: 1.3, ancho: .55, sobre: -.15, sinSombra: true, alcance: LEJOS,
    mover(o, t) { o.sobre = -.15 + vaiven(o, t, .14); },
    dibujo(c, p, t, w, h, y0) {
      const inc = Math.sin(t * 1.6 + 1) * .12;
      flotando(c, p, t, w, () => {
        c.save(); c.translate(p.x, y0 + h); c.rotate(inc);
        c.fillStyle = '#e8452c'; c.beginPath(); c.moveTo(-w * .5, 0); c.lineTo(-w * .2, -h * .7); c.lineTo(w * .2, -h * .7); c.lineTo(w * .5, 0); c.fill();
        c.fillStyle = '#fff8e8'; c.beginPath(); c.moveTo(-w * .38, -h * .28); c.lineTo(-w * .3, -h * .45); c.lineTo(w * .3, -h * .45); c.lineTo(w * .38, -h * .28); c.fill();
        c.fillStyle = '#3a3f52'; c.fillRect(-w * .04, -h * .95, w * .08, h * .27);
        c.fillStyle = '#ffcf53'; c.beginPath(); c.arc(0, -h * .9, w * .14, Math.PI, 0); c.lineTo(w * .16, -h * .82); c.lineTo(-w * .16, -h * .82); c.fill();
        c.restore();
      });
    },
    clic(o) { sonidoEn('campana', o.x, o.z); reaccionar(o); globo(o, uno(['¡Dong, dong! La boya: hasta acá se nada.', 'La campana de la boya. Se oye desde la barraca.', 'Una boya. El guardavidas la mira más que al mar.']), 2600); },
  });

  // ── Pelota inflable: va y viene con las olas; tocarla la hace saltar ──
  poner({
    x: -4, z: 17.5, alto: .55, ancho: 1, sobre: -.05, sinSombra: true, alcance: LEJOS, vy: 0, alto0: 0, giro: 0,
    mover(o, t, dt) {
      o.z = ORILLA + 2.2 + Math.sin(mar.fase * TAU) * .8; o.x = -4 + Math.sin(t * .13) * 3;
      if (o.alto0 > 0 || o.vy) { o.vy -= 14 * dt; o.alto0 += o.vy * dt; o.giro += dt * 8; if (o.alto0 <= 0) { o.alto0 = 0; o.vy = Math.abs(o.vy) > 2.5 ? -o.vy * .35 : 0; if (o.vy) sonidoEn('chapuzon', o.x, o.z); } }
      o.sobre = -.05 + vaiven(o, t, .08) + o.alto0; o.giro += dt * .4;
    },
    dibujo(c, p, t, w, h, y0) {
      const r = h / 2, cx = p.x, cy = y0 + r;
      const pinta = () => {
        const cols = ['#ffcf53', '#ffffff', '#28396e', '#ff6a4d', '#ffffff', '#3ccf7a'];
        for (let k = 0; k < 6; k++) { c.fillStyle = cols[k]; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r, this.giro + k * TAU / 6, this.giro + (k + 1) * TAU / 6); c.fill(); }
        c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, r * .18, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(cx - r * .35, cy - r * .4, r * .25, r * .14, -.6, 0, TAU); c.fill();
      };
      if (this.alto0 > .05) pinta(); else flotando(c, p, t, w * .6, pinta);
    },
    clic(o) { if (o.alto0 > 0) return; o.vy = 6.5; o.alto0 = .01; sonidoEn('chapuzon', o.x, o.z); globo(o, uno(['¡Plaf!', 'La pelota salta y vuelve al agua.', '¿De quién es esta pelota?']), 1800); },
  });

  // ── Flotador de dona: gira solo, sin dueño ──
  poner({
    x: 15, z: 20.5, alto: .5, ancho: 2.2, sobre: -.08, sinSombra: true, alcance: LEJOS,
    mover(o, t) { o.sobre = -.08 + vaiven(o, t, .1); o.x = 15 + Math.sin(t * .09) * 4; },
    dibujo(c, p, t, w, h, y0) {
      flotando(c, p, t, w * .5, () => {
        const cx = p.x, cy = y0 + h * .6, rx = w * .48, ry = h * .5, g = t * .3;
        c.fillStyle = '#ff7fb0'; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.fill();
        c.strokeStyle = '#fff8e8'; c.lineWidth = Math.max(1.5, h * .14);
        for (let k = 0; k < 6; k++) { const a = g + k * TAU / 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * rx * .65, cy + Math.sin(a) * ry * .65); c.lineTo(cx + Math.cos(a) * rx * .98, cy + Math.sin(a) * ry * .98); c.stroke(); }
        c.fillStyle = '#2b5f9e'; c.beginPath(); c.ellipse(cx, cy, rx * .45, ry * .4, 0, 0, TAU); c.fill(); // agua en el hueco
        c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(cx - rx * .3, cy - ry * .55, rx * .25, ry * .15, 0, 0, TAU); c.fill();
      });
    },
    clic(o) { reaccionar(o); sonidoEn('chapuzon', o.x, o.z); globo(o, uno(['Un flotador rosa, sin dueño. Gira solo.', 'Alguien lo va a extrañar a la tarde.', 'Se fue un poco más adentro.']), 2400); },
  });

  // ── Botella con mensaje: llega con las olas y brilla de a ratos; leerla es un secreto ──
  const botella = poner({
    x: 22, z: 17, alto: .45, ancho: .9, sobre: -.04, sinSombra: true, alcance: LEJOS, brilla: true,
    mover(o, t) { o.z = ORILLA + 1.4 + Math.sin(mar.fase * TAU + .6) * .6; o.x = 22 + Math.sin(t * .07) * 2; o.sobre = -.04 + vaiven(o, t, .06); },
    dibujo(c, p, t, w, h, y0) {
      flotando(c, p, t, w * .6, () => {
        c.save(); c.translate(p.x, y0 + h * .6); c.rotate(-.35 + Math.sin(t * 1.3) * .12);
        c.fillStyle = 'rgba(70,150,90,.85)'; c.beginPath(); c.roundRect(-w * .38, -h * .3, w * .56, h * .6, h * .25); c.fill();
        c.fillRect(w * .16, -h * .12, w * .18, h * .24);
        c.fillStyle = '#b07a45'; c.fillRect(w * .33, -h * .1, w * .08, h * .2); // corcho
        c.fillStyle = '#f2e6c4'; c.fillRect(-w * .26, -h * .12, w * .34, h * .24); // el papel
        c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-w * .32, -h * .24, w * .4, h * .06);
        c.restore();
      });
    },
    clic(o) {
      sonidoEn('vidrio', o.x, o.z);
      if (secreto('botella')) { o.brilla = false; return globo(o, 'Una botella con un papel adentro: "Al que la encuentre: el lunes hay prueba en el predio. Traé botines. — Top Secret". La letra es de hace años.', 5200); }
      globo(o, 'La botella vacía sigue flotando. El mensaje ya lo leíste.', 2400);
    },
  });

  return { barrilete, avioneta, botella };
}
