// Sonido inmersivo de Verano en Río (WebAudio, todo sintetizado salvo los temas de Tacet Sin).
// - Un solo AudioContext para todo el juego (los efectos de sonar() y simon.js también pasan por acá).
// - Ambiente por escena, con dirección y distancia: en la playa el mar (más fuerte mirando al agua y cerca de la orilla,
//   apagado de espaldas), viento y gaviotas; en el predio de noche grillos, el zumbido de las torres y la ciudad lejos.
// - Las olas suenan cuando rompen en el dibujo (mundo.js avisa con mar.alRomper): lo que se ve y lo que se oye van juntos.
// - Pasos en la arena o el pasto cuando la cámara camina.
// - Tacet Sin: el parlante de la playa y la consola del predio pasan temas de The Shorts (catálogo de R2), ubicados en
//   el lugar del parlante: se oyen más fuerte al acercarse, desde el lado donde está, y bajan el ambiente.
// El sonido arranca recién con un toque (regla de los navegadores) y la preferencia queda guardada.
import { cam, ORILLA, alCuadro, mar } from './mundo.js';

const MEDIA = 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media';
const PREF = 'verano-sonido', RECIENTES = 'verano-temas';
export const YOUTUBE = 'https://www.youtube.com/@tacetsin/videos'; // su canal (nunca /music: no se publica)
let ac = null, master, sonBus, ambBus, ambAten, calmaBus, musBus, efxBus, ruido = null, activo = false, escenaAct = null, capas = [];
let tema = null, catalogo = null, alCambiarTema = null;

// Nivel general del ambiente (2026-12-17, Juan: "sigue alto y un poco perturbador"): −5 dB sobre lo medido el 16/12.
const AMB = .55;
// Volumen (Juan 2026-12-24): dos reguladores, la música de Tacet Sin (musBus) y los sonidos (ambiente + efectos, sonBus).
// 0..1 guardado en localStorage ts-volumen (la misma preferencia que el surf); suena con curva x² (el oído es logarítmico).
const VOL = 'ts-volumen', vol = { musica: 1, sonidos: 1 };
try { Object.assign(vol, JSON.parse(localStorage.getItem(VOL) || '{}')); } catch {}
export const volumen = k => vol[k];
export function ponerVolumen(k, x) {
  vol[k] = Math.max(0, Math.min(1, +x)); try { localStorage.setItem(VOL, JSON.stringify(vol)); } catch {}
  if (ac) (k === 'musica' ? musBus : sonBus).gain.setTargetAtTime(vol[k] * vol[k], ac.currentTime, .05);
}
export function preferencia() { try { const v = localStorage.getItem(PREF); return v == null ? true : v === '1'; } catch { return true; } }
export function audio() {
  if (ac) return ac;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
  sonBus = ac.createGain(); sonBus.gain.value = vol.sonidos * vol.sonidos; sonBus.connect(master);
  // ambiente → atenuador (diálogos y jueguitos) → pasa-altos 80 Hz → master
  ambBus = ac.createGain(); ambAten = ac.createGain(); const hpAmb = ac.createBiquadFilter(); hpAmb.type = 'highpass'; hpAmb.frequency.value = 80;
  ambBus.gain.value = AMB; ambBus.connect(ambAten).connect(hpAmb).connect(sonBus);
  calmaBus = ac.createGain(); calmaBus.connect(ambAten);              // la capa de calma: se corre del todo cuando suena un tema
  musBus = ac.createGain(); musBus.gain.value = vol.musica * vol.musica; musBus.connect(master);
  efxBus = ac.createGain(); efxBus.gain.value = .9; efxBus.connect(sonBus);
  // ruido rosado (12 s, en bucle: con 4 s se oía la repetición) que alimenta mar, viento y pasos
  const n = ac.sampleRate * 12, b = ac.createBuffer(2, n, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch); let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; b3 = .8665 * b3 + w * .3104856;
      b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926;
    }
  }
  // Empalme sin corte: el último medio segundo se funde con el principio, así el bucle no hace clic al volver.
  const X = ac.sampleRate / 2 | 0;
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < X; i++) { const k = i / X; d[i] = d[i] * k + d[n - X + i] * (1 - k); } }
  ruido = b.length > X ? (() => { const c = ac.createBuffer(2, n - X, ac.sampleRate); for (let ch = 0; ch < 2; ch++) c.getChannelData(ch).set(b.getChannelData(ch).subarray(0, n - X)); return c; })() : b;
  // (2026-12-17: se quitó el "chisporroteo" de chasquidos al azar para la espuma: en auriculares sonaba a interferencia.)
  setInterval(atenuar, 300);
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (activo) ac.resume(); });
  return ac;
}
export const efectos = () => (audio(), efxBus);

// Encender / apagar todo (botón Sonido). Se llama desde un toque, así el navegador deja arrancar el audio.
export function activar(on) {
  activo = on; try { localStorage.setItem(PREF, on ? '1' : '0'); } catch {}
  audio(); if (on) ac.resume();
  master.gain.cancelScheduledValues(ac.currentTime);
  master.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, .25);
  if (!on && tema) tema.el.pause(); else if (on && tema) tema.el.play().catch(() => {});
}
export const estaActivo = () => activo;

// ── Utilidades espaciales: forward = (sin yaw, cos yaw), derecha = (cos yaw, -sin yaw) (igual que proyectar()) ──
function rel(x, z) {
  const dx = x - cam.x, dz = z - cam.z, d = Math.hypot(dx, dz) || .001, s = Math.sin(cam.yaw), co = Math.cos(cam.yaw);
  return { d, pan: Math.max(-1, Math.min(1, (dx * co - dz * s) / d)), frente: (dx * s + dz * co) / d };
}
// El bucle va entero (sin loopStart al azar, que hacía un salto audible al volver); la variedad sale de arrancar en un
// punto al azar del buffer y de la velocidad.
const fuente = (loop = true) => {
  const s = ac.createBufferSource(); s.buffer = ruido; s.loop = loop; s.playbackRate.value = .94 + Math.random() * .12;
  const st = s.start.bind(s); s.start = (t = 0, off) => st(t, off ?? Math.random() * (ruido.duration - .5)); return s;
};
// Mientras hay un diálogo, la lista de temas o un jueguito (el HUD se esconde), el ambiente baja: lo que importa es eso.
function atenuar() {
  if (!ac) return;
  const hud = document.querySelector('#hud'), dlg = document.querySelector('#dialogo');
  const juego = escenaAct !== 'avion' && hud && (hud.hidden || hud.style.visibility === 'hidden');
  const charla = (dlg && !dlg.hidden) || document.querySelector('#pedir-tema, .otra-vez, .mochila, .album');
  suave(ambAten.gain, juego ? .45 : charla ? .6 : 1, .4);
}
const suave = (p, v, k = .15) => p.setTargetAtTime(v, ac.currentTime, k);

// ── Escenas de ambiente ──
// 2026-12-16, rehecho con medición (Juan: "en la cancha un zumbido altísimo, en la playa el agua muy alta"). Criterio:
// - El ambiente es un lecho, no un protagonista: va por debajo de los efectos y de Tacet Sin. Medido en el bus de
//   ambiente: playa en el medio ≈ −50 dBFS, en la orilla mirando al mar ≈ −43 con las olas; predio ≈ −52.
// - Nada constante ni tonal: todo respira (olas que vienen y se van, ciudad que sube y baja, grillos que se callan si
//   te acercás). Antes el predio tenía un tono fijo de 50/100 Hz (−40 dB) y un rumor grave de ciudad (−36 dB) parejos.
// - Pocos graves: el bus pasa por un pasa-altos de 80 Hz (los graves no se oyen en el celular y en auriculares presionan).
// - Mientras hay un diálogo o un jueguito, el ambiente baja solo (atenuar()).
export function escena(tipo) {
  audio();
  if (tipo === escenaAct) return;
  for (const c of capas) { suave(c.g.gain, 0, .6); setTimeout(() => c.parar(), 2500); }
  capas = []; escenaAct = tipo; pararTema();
  if (tipo === 'playa') capas = [capaMar(), capaViento(.012, 160), capaGaviotas(), capaCalma(CALMA.playa)];
  if (tipo === 'predio') capas = [capaGrillos(), capaCiudad(), capaAutos(), capaTorres(), capaViento(.008, 220), capaCalma(CALMA.predio)];
  if (tipo === 'avion') capas = [capaAvion(), capaCalma(CALMA.avion)];
}
// Las torres de luz del predio (predio.js pasa su lista: { x, z, on }); solo las encendidas zumban, y solo de cerca.
let torres = [];
export function torresDeLuz(lista) { torres = lista || []; }

// Cabina del avión: rumor de turbinas y el aire de las rejillas, sin tono fijo.
function capaAvion() {
  const g = ac.createGain(); g.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
  const s = fuente(), s2 = fuente(), bp = ac.createBiquadFilter(), g2 = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 3800; bp.Q.value = .5; g2.gain.value = .04;
  s.connect(lp).connect(g); s2.connect(bp).connect(g2).connect(g); g.connect(ambBus); s.start(); s2.start(); suave(g.gain, .11, 1.5);
  return { g, parar: () => { s.stop(); s2.stop(); } };
}

// Mar. Tres partes, todas ubicadas (más fuerte cerca de la orilla y mirando al agua; de espaldas, apagado y lejano):
// - lecho: el rumor de fondo, bajo, que crece cuando llega la ola y queda en un valle tranquilo entre olas;
// - rompiente: la ola que rompe en el momento exacto del dibujo (mar.alRomper), con ataque suave, no un golpe;
// - espuma que se retira: un siseo suave del agua volviendo por la arena (fase .2–.8 del dibujo), sin chasquidos.
// Las envolventes se programan en el tiempo del audio al romper, así no quedan colgadas si el dibujo se detiene.
function capaMar() {
  const g = ac.createGain(); g.gain.value = 0; suave(g.gain, 1, 1.2);
  const pos = ac.createGain(), pan = ac.createStereoPanner(); pos.gain.value = 0;
  // lecho
  const s1 = fuente(), hp = ac.createBiquadFilter(), valle = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), env = ac.createGain();
  hp.type = 'highpass'; hp.frequency.value = 130; valle.type = 'peaking'; valle.frequency.value = 280; valle.Q.value = .8; valle.gain.value = -5;
  lp.type = 'lowpass'; lp.frequency.value = 900; env.gain.value = .4;
  s1.connect(hp).connect(valle).connect(lp).connect(env).connect(pos);
  // espuma: un siseo suave y continuo (ruido filtrado), sin chasquidos
  const s2 = fuente(), bp = ac.createBiquadFilter(), lpE = ac.createBiquadFilter(), esp = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .5; lpE.type = 'lowpass'; lpE.frequency.value = 4200; esp.gain.value = 0;
  s2.connect(bp).connect(lpE).connect(esp).connect(pos);
  pos.connect(g).connect(pan).connect(ambBus); s1.start(); s2.start();
  let lejos = 1;
  const upd = () => {
    const cerca = 1 / (1 + Math.max(0, ORILLA - cam.z) / 7), r = rel(cam.x, ORILLA + 6), dir = .35 + .65 * Math.max(0, r.frente);
    lejos = cerca * dir;
    suave(pos.gain, .08 * lejos, .3);
    suave(lp.frequency, 450 + 1700 * lejos, .3);                 // de espaldas o lejos se oye opaco
    suave(pan.pan, r.pan * .7, .2);
  };
  alCuadro.push(upd);
  const rompe = (fuerza = 1) => {
    if (!activo) return;
    const z = ac.currentTime, F = Math.min(1.25, fuerza);
    env.gain.cancelScheduledValues(z); env.gain.setTargetAtTime(.55 + .45 * F, z, .18);
    env.gain.setTargetAtTime(.28, z + 1.3, 1.3); env.gain.setTargetAtTime(.45, z + 5.6, .7);   // valle y la próxima que se arma
    esp.gain.cancelScheduledValues(z); esp.gain.setValueAtTime(esp.gain.value, z);
    esp.gain.setTargetAtTime(.4 * F, z + 1.4, .6); esp.gain.setTargetAtTime(0, z + 4.4, .7);
    bp.frequency.cancelScheduledValues(z); bp.frequency.setValueAtTime(2800, z + 1.4); bp.frequency.exponentialRampToValueAtTime(1600, z + 5.5);
    ola(F, lejos);
  };
  mar.alRomper.push(rompe);
  return { g, parar: () => { s1.stop(); s2.stop(); quitarDe(alCuadro, upd); quitarDe(mar.alRomper, rompe); } };
}
function ola(fuerza, lejos) {
  const r = rel(cam.x, ORILLA + 1), z = ac.currentTime;
  const s = fuente(false), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner();
  hp.type = 'highpass'; hp.frequency.value = 160;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(700 + 2200 * lejos, z); lp.frequency.exponentialRampToValueAtTime(320, z + 3);
  const v = Math.max(.0002, .08 * fuerza * lejos);
  g.gain.setValueAtTime(.0001, z); g.gain.exponentialRampToValueAtTime(v, z + .35); g.gain.exponentialRampToValueAtTime(.0001, z + 3.4);
  pan.pan.value = r.pan * .6 + (Math.random() - .5) * .3;
  s.connect(hp).connect(lp).connect(g).connect(pan).connect(ambBus); s.start(z, Math.random() * 8); s.stop(z + 3.6);
}
function capaViento(vol, corte) {
  const g = ac.createGain(); g.gain.value = 0; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = .6;
  const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = corte;
  const s = fuente(); s.connect(hp).connect(bp).connect(g).connect(ambBus); s.start();
  let k = 0; const upd = (t) => { if (++k % 6) return; const r = .5 + .5 * Math.sin(t * .23) * Math.sin(t * .71 + 1); suave(g.gain, vol * (.3 + 1 * r), .9); suave(bp.frequency, 420 + 520 * r, .9); };
  alCuadro.push(upd);
  return { g, parar: () => { s.stop(); quitarDe(alCuadro, upd); } };
}
// Gaviotas: de vez en cuando, lejos, sobre el mar.
function capaGaviotas() {
  const g = ac.createGain(); g.gain.value = 1; g.connect(ambBus);
  let vivo = true; const otra = () => { if (!vivo) return; gaviota(cam.x + (Math.random() - .5) * 60, ORILLA + 12 + Math.random() * 30, g); setTimeout(otra, 20000 + Math.random() * 25000); };
  setTimeout(otra, 4000);
  return { g, parar: () => { vivo = false; } };
}
export function gaviota(x, z, destino = null) {
  if (!activo) return; audio();
  const r = rel(x, z), vol = .03 / (1 + r.d / 20), n = 2 + (Math.random() * 3 | 0);
  for (let i = 0; i < n; i++) {
    const z0 = ac.currentTime + i * (.34 + Math.random() * .12), o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner();
    o.type = 'triangle'; const base = 1350 + Math.random() * 300;
    o.frequency.setValueAtTime(base * .75, z0); o.frequency.linearRampToValueAtTime(base * 1.2, z0 + .07); o.frequency.exponentialRampToValueAtTime(base * .62, z0 + .28);
    f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 2;
    g.gain.setValueAtTime(.0001, z0); g.gain.exponentialRampToValueAtTime(vol, z0 + .04); g.gain.exponentialRampToValueAtTime(.0001, z0 + .3);
    pan.pan.value = r.pan;
    o.connect(f).connect(g).connect(pan).connect(destino || efxBus); o.start(z0); o.stop(z0 + .32);
  }
}

// Predio de noche.
// Grillos: cinco, quietos en los bordes de la cancha, cada uno con su tono y su ritmo. Se oyen desde donde están y se
// callan cuando te acercás (como los de verdad); de vez en cuando hacen una pausa larga.
const GRILLOS = [[-24, -12], [24, 6], [-20, 26], [21, -27], [3, 31]];
function capaGrillos() {
  const g = ac.createGain(); g.gain.value = 0; g.connect(ambBus); suave(g.gain, 1, 1.5);
  let vivo = true;
  GRILLOS.forEach(([x, z], k) => {
    const hz = 3500 + k * 170 + Math.random() * 80, pulsos = 2 + (k % 3), sep = .045 + k * .006;
    const canto = () => {
      if (!vivo) return;
      const r = rel(x, z);
      if (activo && r.d > 5) {
        const z0 = ac.currentTime, o = ac.createOscillator(), a = ac.createGain(), pan = ac.createStereoPanner(), v = .018 / (1 + r.d / 12);
        o.frequency.value = hz; pan.pan.value = r.pan * .85; a.gain.value = 0;
        for (let i = 0; i < pulsos; i++) { const t = z0 + i * sep; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + .01); a.gain.linearRampToValueAtTime(0, t + .032); }
        o.connect(a).connect(pan).connect(g); o.start(z0); o.stop(z0 + pulsos * sep + .05);
      }
      setTimeout(canto, Math.random() < .08 ? 3000 + Math.random() * 4000 : 700 + Math.random() * 1100);
    };
    setTimeout(canto, 300 + k * 450);
  });
  return { g, parar: () => { vivo = false; } };
}
// La ciudad, lejos: un rumor medio (sin graves) que sube y baja muy despacio.
function capaCiudad() {
  const g = ac.createGain(); g.gain.value = 0; const hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter();
  hp.type = 'highpass'; hp.frequency.value = 140; lp.type = 'lowpass'; lp.frequency.value = 700;
  const s = fuente(); s.connect(hp).connect(lp).connect(g).connect(ambBus); s.start(); suave(g.gain, .011, 3);
  const lfo = ac.createOscillator(), prof = ac.createGain(); lfo.frequency.value = .035; prof.gain.value = .005; lfo.connect(prof).connect(g.gain); lfo.start();
  return { g, parar: () => { s.stop(); lfo.stop(); } };
}
// Cada tanto pasa un auto por la avenida de atrás del predio: crece, cruza de un lado al otro y se va.
function capaAutos() {
  const g = ac.createGain(); g.gain.value = 1; g.connect(ambBus);
  let vivo = true;
  const pasa = () => {
    if (!vivo) return;
    if (activo) {
      const z = ac.currentTime, dur = 6 + Math.random() * 3, lado = Math.random() < .5 ? -1 : 1;
      const s = fuente(false), bp = ac.createBiquadFilter(), a = ac.createGain(), pan = ac.createStereoPanner();
      bp.type = 'bandpass'; bp.Q.value = .9; bp.frequency.setValueAtTime(420, z); bp.frequency.linearRampToValueAtTime(560, z + dur * .5); bp.frequency.linearRampToValueAtTime(360, z + dur);
      a.gain.setValueAtTime(.0001, z); a.gain.exponentialRampToValueAtTime(.018, z + dur * .5); a.gain.exponentialRampToValueAtTime(.0001, z + dur);
      pan.pan.setValueAtTime(-.7 * lado, z); pan.pan.linearRampToValueAtTime(.7 * lado, z + dur);
      s.connect(bp).connect(a).connect(pan).connect(g); s.start(z, Math.random() * 3); s.stop(z + dur + .1);
    }
    setTimeout(pasa, 16000 + Math.random() * 26000);
  };
  setTimeout(pasa, 6000 + Math.random() * 8000);
  return { g, parar: () => { vivo = false; } };
}
// Torres de luz encendidas: un zumbido eléctrico suave que solo se oye parado al lado de una (cae muy rápido con la
// distancia) y tiembla apenas, como un foco con bichitos. Lejos no suena nada.
function capaTorres() {
  const g = ac.createGain(); g.gain.value = 0; const bp = ac.createBiquadFilter(), pan = ac.createStereoPanner();
  bp.type = 'bandpass'; bp.frequency.value = 240; bp.Q.value = 1.2;
  const o1 = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain(); o1.frequency.value = 120; o2.type = 'triangle'; o2.frequency.value = 240; g2.gain.value = .35;
  o1.connect(bp); o2.connect(g2).connect(bp); bp.connect(g).connect(pan).connect(ambBus); o1.start(); o2.start();
  let k = 0; const upd = () => {
    if (++k % 3) return;
    let mejor = null; for (const t of torres) { if (!t.on) continue; const r = rel(t.x, t.z); if (!mejor || r.d < mejor.d) mejor = r; }
    const v = mejor ? .004 / (1 + (mejor.d / 2.5) ** 2) : 0;
    suave(g.gain, v * (.85 + Math.random() * .15), .08); if (mejor) suave(pan.pan, mejor.pan * .8, .2);
  };
  alCuadro.push(upd);
  return { g, parar: () => { o1.stop(); o2.stop(); quitarDe(alCuadro, upd); } };
}

// Calma (2026-12-17): un colchón armónico casi imperceptible y, cada tanto, una campanita lejana con eco.
// - Acordes abiertos y consonantes (sin terceras graves ni disonancias), cada voz doble y apenas desafinada (coro), con
//   su propia respiración lentísima (0,02–0,07 Hz): nunca hay un tono quieto como el zumbido que había en el predio.
// - Cada ~40 s el colchón se desliza en 8 s hacia el otro acorde de la escena y vuelve: se mueve sin que se note.
// - Pasa-bajos a 1 kHz (cálido, nada brilla) y nivel de lecho (≈ −58 dBFS, por debajo del resto del fondo, que ahora anda en −55/−59): se siente más de lo que se oye.
// - Va por su propio bus: los diálogos lo bajan como al resto y cuando suena un tema de Tacet Sin se corre del todo.
const CALMA = {
  playa:  { acordes: [[174.61, 220, 261.63, 329.63, 392], [130.81, 196, 246.94, 293.66, 329.63]], vol: .0012,
            campanas: [523.25, 587.33, 659.25, 783.99, 880], cada: [16, 30] },          // Fmaj9 ↔ Cmaj9, pentatónica de do
  predio: { acordes: [[146.83, 220, 261.63, 329.63, 349.23], [110, 164.81, 196, 246.94, 261.63]], vol: .001,
            campanas: [440, 523.25, 587.33, 659.25, 783.99], cada: [24, 42] },          // Rem9 ↔ Lam9, noche
  avion:  { acordes: [[130.81, 196, 246.94, 329.63, 392], [146.83, 220, 261.63, 329.63, 440]], vol: .0009,
            campanas: null },
};
function capaCalma({ acordes, vol, campanas, cada }) {
  const g = ac.createGain(); g.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1000; lp.Q.value = .3;
  g.connect(lp).connect(calmaBus); suave(g.gain, vol, 5);                         // entra muy despacio
  const nodos = [], voces = [];
  acordes[0].forEach((hz, i) => {
    for (const lado of [-1, 1]) {
      const o = ac.createOscillator(), a = ac.createGain(), pan = ac.createStereoPanner(), lfo = ac.createOscillator(), prof = ac.createGain();
      o.frequency.value = hz; o.detune.value = lado * (3 + Math.random() * 2);
      a.gain.value = .5; lfo.frequency.value = .02 + Math.random() * .05; prof.gain.value = .42; lfo.connect(prof).connect(a.gain);
      pan.pan.value = lado * (.25 + .12 * i);
      o.connect(a).connect(pan).connect(g); o.start(); lfo.start(); nodos.push(o, lfo); voces.push({ o, i });
    }
  });
  let cual = 0, vivo = true;
  const mover = () => {
    if (!vivo) return; cual = 1 - cual;
    for (const v of voces) v.o.frequency.setTargetAtTime(acordes[cual][v.i], ac.currentTime, 2.6);
    setTimeout(mover, 34000 + Math.random() * 14000);
  };
  setTimeout(mover, 30000 + Math.random() * 10000);
  // Campanitas: una nota suelta, suave, con un eco corto que se apaga; nunca dos seguidas iguales.
  let eco = null, ultima = -1;
  if (campanas) {
    const d = ac.createDelay(1), fb = ac.createGain(), lpe = ac.createBiquadFilter();
    d.delayTime.value = .41; fb.gain.value = .32; lpe.type = 'lowpass'; lpe.frequency.value = 1800;
    d.connect(lpe).connect(fb).connect(d); lpe.connect(calmaBus); eco = d;
    const toca = () => {
      if (!vivo) return;
      if (activo) {
        let n; do n = Math.random() * campanas.length | 0; while (n === ultima && campanas.length > 1); ultima = n;
        const z = ac.currentTime, hz = campanas[n], p = (Math.random() - .5) * .6;
        for (const [m, v] of [[1, .004], [2.01, .0009], [3.02, .0003]]) {        // fundamental y dos parciales tenues
          const o = ac.createOscillator(), a = ac.createGain(), pan = ac.createStereoPanner();
          o.frequency.value = hz * m; pan.pan.value = p;
          a.gain.setValueAtTime(.0001, z); a.gain.exponentialRampToValueAtTime(v, z + .03); a.gain.exponentialRampToValueAtTime(.0001, z + 4.5 / m);
          o.connect(a).connect(pan); pan.connect(calmaBus); pan.connect(d); o.start(z); o.stop(z + 4.6);
        }
      }
      setTimeout(toca, (cada[0] + Math.random() * (cada[1] - cada[0])) * 1000);
    };
    setTimeout(toca, 8000 + Math.random() * 8000);
  }
  return { g, parar: () => { vivo = false; for (const n of nodos) n.stop(); if (eco) eco.disconnect(); } };
}

// ── Pasos ──
let ult = null, acum = 0;
alCuadro.push(() => {
  if (!ult) { ult = { x: cam.x, z: cam.z }; return; }
  const d = Math.hypot(cam.x - ult.x, cam.z - ult.z); ult = { x: cam.x, z: cam.z };
  if (d > 2) return;                       // saltos de cámara (cambio de escena)
  acum += d; if (acum < .78) return; acum = 0;
  paso(escenaAct === 'predio' ? 'pasto' : 'arena');
});
function paso(suelo) {
  if (!activo || !ac) return;
  const z = ac.currentTime, s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = suelo === 'arena' ? 'bandpass' : 'highpass'; f.frequency.value = suelo === 'arena' ? 1300 + Math.random() * 500 : 2600; f.Q.value = .9;
  const v = suelo === 'arena' ? .07 : .045;
  g.gain.setValueAtTime(.0001, z); g.gain.exponentialRampToValueAtTime(v, z + .02); g.gain.exponentialRampToValueAtTime(.0001, z + (suelo === 'arena' ? .2 : .12));
  s.connect(f).connect(g).connect(efxBus); s.start(z, Math.random() * 3); s.stop(z + .25);
}

// ── Temas de Tacet Sin (The Shorts) ──
async function temas() {
  if (catalogo) return catalogo;
  const c = await (await fetch(`${MEDIA}/musica/catalogo.json`)).json();
  catalogo = { temas: c.temas.filter(t => t.album === 'the-shorts' && t.voz), albumes: c.albumes || [] };
  return catalogo;
}
function elegir(lista) {
  let rec = []; try { rec = JSON.parse(localStorage.getItem(RECIENTES) || '[]'); } catch {}
  const libres = lista.filter(t => !rec.includes(t.slug)), pool = libres.length ? libres : lista;
  const t = pool[Math.floor(Math.random() * pool.length)];
  try { localStorage.setItem(RECIENTES, JSON.stringify([...rec, t.slug].slice(-10))); } catch {}
  return t;
}
// Pone (o cambia) un tema en la posición del parlante. Devuelve { titulo } o null si no se pudo.
export async function ponerTema(pos, { alCambiar, slug } = {}) {
  audio(); if (alCambiar) alCambiarTema = alCambiar;
  const cat = await temas().catch(() => null); if (!cat?.temas.length) return null;
  const t = (slug && cat.temas.find(x => x.slug === slug)) || elegir(cat.temas);
  if (!tema) {
    const el = new Audio(); el.crossOrigin = 'anonymous'; el.preload = 'auto';
    const src = ac.createMediaElementSource(el), g = ac.createGain(), lp = ac.createBiquadFilter(), pan = ac.createStereoPanner();
    lp.type = 'lowpass'; g.gain.value = 0; src.connect(lp).connect(g).connect(pan).connect(musBus);
    el.addEventListener('ended', () => ponerTema(tema.pos));          // el DJ no para: sigue con otro
    tema = { el, g, lp, pan, pos };
    alCuadro.push(actualizarTema);
  }
  tema.pos = pos; tema.info = t;
  tema.portada = (cat.albumes.find(a => a.id === 'the-shorts' && a.volumen === t.volumen) || {}).portada || null;
  tema.el.src = t.voz; tema.el.currentTime = 0;
  if (activo) await tema.el.play().catch(() => {});
  mostrarTarjeta(t, tema.portada);
  alCambiarTema?.(t);
  return t;
}
export function pararTema() {
  if (!tema) return;
  tema.el.pause(); quitarDe(alCuadro, actualizarTema); tema.g.disconnect(); tema = null; ocultarTarjeta(); suave(ambBus.gain, AMB, .8); suave(calmaBus.gain, 1, 2);
}
export const temaSonando = () => tema?.info || null;
function actualizarTema() {
  if (!tema) return;
  const r = rel(tema.pos.x, tema.pos.z), cerca = 1 / (1 + (r.d / 9) ** 2);
  suave(tema.g.gain, .1 + .8 * cerca, .2);
  suave(tema.lp.frequency, 1400 + 16000 * cerca * (.55 + .45 * Math.max(0, r.frente)), .2);
  suave(tema.pan.pan, r.pan * (1 - cerca * .5), .15);
  suave(ambBus.gain, AMB * (1 - .5 * cerca), .5);
  suave(calmaBus.gain, Math.max(0, 1 - 1.5 * cerca), .8);                   // la calma no se mezcla con la canción                                   // el ambiente se corre cuando suena el tema
  ubicarTarjeta();
  const e = document.querySelector('#tema-sonando .barra i'); if (e && tema.el.duration) e.style.width = (tema.el.currentTime / tema.el.duration * 100).toFixed(1) + '%';
}
// Tarjeta "Sonando ahora" (misma idea que la de los videos del club): portada, ecualizador, título y Tacet Sin.
function mostrarTarjeta(t, portada) {
  let c = document.querySelector('#tema-sonando');
  if (!c) {
    c = document.createElement('div'); c.id = 'tema-sonando';
    c.innerHTML = '<img alt=""><span class="eq"><i></i><i></i><i></i><i></i></span><span class="txt"><small>SONANDO AHORA</small><b></b><em>Tacet Sin</em></span>'
      + '<span class="acciones"><button type="button" class="pedir">Pedir otro</button><a class="yt" href="' + YOUTUBE + '" target="_blank" rel="noopener">YouTube</a></span><span class="barra"><i></i></span>';
    c.querySelector('.pedir').onclick = async () => { if (!tema) return; const pos = tema.pos, el = await pedirTema(); if (el) ponerTema(pos, { slug: el.slug }); };
    document.querySelector('#escena').appendChild(c);
  }
  c.querySelector('img').src = portada || ''; c.querySelector('img').hidden = !portada;
  c.querySelector('b').textContent = t.titulo; c.hidden = false; ultTop = -1; ubicarTarjeta(); c.classList.remove('entra'); void c.offsetWidth; c.classList.add('entra');
}
// La tarjeta va siempre debajo del HUD (que en pantallas angostas o con misiones largas ocupa dos renglones).
let ultTop = -1;
function ubicarTarjeta() {
  const c = document.querySelector('#tema-sonando'); if (!c || c.hidden) return;
  const h = document.querySelector('#hud'), b = h && !h.hidden && getComputedStyle(h).visibility !== 'hidden' ? h.getBoundingClientRect().bottom : 0;
  const top = Math.round(Math.max(b, 50) + 10); if (top !== ultTop) { ultTop = top; c.style.top = top + 'px'; }
}
function ocultarTarjeta() { const c = document.querySelector('#tema-sonando'); if (c) c.hidden = true; }

// Prueba (?prueba): acceso a los buses y capas para medir.
if (typeof location !== 'undefined' && new URLSearchParams(location.search).has('prueba')) window.__sonido = { capas: () => capas, buses: () => ({ ac, master, ambBus, ambAten, musBus, efxBus }) };
function quitarDe(arr, f) { const i = arr.indexOf(f); if (i >= 0) arr.splice(i, 1); }

// ── Cosas que vuelan y flotan (voladores.js): efectos ubicados en el lugar del objeto ──
export function sonidoEn(tipo, x, z) {
  if (!activo) return; audio();
  const r = rel(x, z), z0 = ac.currentTime, pan = ac.createStereoPanner(), sal = ac.createGain();
  pan.pan.value = r.pan; sal.gain.value = 1 / (1 + r.d / 22); sal.connect(pan).connect(efxBus);
  const env = (g, pico, ataque, fin) => { g.gain.setValueAtTime(.0001, z0); g.gain.exponentialRampToValueAtTime(pico, z0 + ataque); g.gain.exponentialRampToValueAtTime(.0001, z0 + fin); };
  const osc = (tipoO, hz, pico, ataque, fin, filtro) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = tipoO; o.frequency.value = hz; env(g, pico, ataque, fin);
    (filtro ? o.connect(filtro) : o).connect(g).connect(sal); o.start(z0); o.stop(z0 + fin + .05); return o;
  };
  const soplo = (desde, hasta, q, pico, ataque, fin, tipoF = 'bandpass') => {
    const s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = tipoF; f.Q.value = q;
    f.frequency.setValueAtTime(desde, z0); f.frequency.exponentialRampToValueAtTime(hasta, z0 + fin); env(g, pico, ataque, fin);
    s.connect(f).connect(g).connect(sal); s.start(z0, Math.random() * 3); s.stop(z0 + fin + .05);
  };
  if (tipo === 'bocina') { // bocina de barco: dos notas graves, larga
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    for (const hz of [98, 147, 196.5]) osc('sawtooth', hz, .09, .12, 1.7, lp);
  } else if (tipo === 'campana') { // campana de boya: parciales inarmónicos, dos golpes
    for (const [k, d] of [[0, 1], [.55, .7]]) for (const [m, v] of [[1, .12], [2.76, .05], [5.4, .025]]) {
      const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 620 * m; const t = z0 + k;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * d, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + 2.4 / m ** .3);
      o.connect(g).connect(sal); o.start(t); o.stop(t + 2.6);
    }
  } else if (tipo === 'avioneta') { // motor a hélice que pasa
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const o = osc('sawtooth', 88, .07, .4, 3.4, lp), lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 22; lg.gain.value = 9; lfo.connect(lg).connect(o.frequency); lfo.start(z0); lfo.stop(z0 + 3.5);
    o.frequency.setValueAtTime(96, z0); o.frequency.linearRampToValueAtTime(80, z0 + 3.4); // efecto Doppler
    soplo(800, 500, .7, .05, .4, 3.4);
  } else if (tipo === 'chapuzon') { // algo que cae al agua
    soplo(2600, 300, .8, .35, .01, .7, 'lowpass');
    const o = osc('sine', 520, .06, .005, .18); o.frequency.exponentialRampToValueAtTime(140, z0 + .18);
  } else if (tipo === 'aleteo') { // aleteo de gaviota que se espanta
    for (let i = 0; i < 5; i++) { const s = fuente(false), f = ac.createBiquadFilter(), g = ac.createGain(), t = z0 + i * .11;
      f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.2; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
      s.connect(f).connect(g).connect(sal); s.start(t, Math.random() * 3); s.stop(t + .1); }
  } else if (tipo === 'barrilete') { // tela del barrilete con el viento
    soplo(300, 1400, 2, .14, .25, .9);
  } else if (tipo === 'vidrio') { // botella que choca
    for (const [k, hz] of [[0, 2350], [.09, 3100]]) { const o = ac.createOscillator(), g = ac.createGain(), t = z0 + k; o.frequency.value = hz;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(g).connect(sal); o.start(t); o.stop(t + .55); }
  }
}

// ── Pedirle un tema a Tacet Sin: lista con todos los temas (con scroll), "Sorpresa" y el link a su YouTube ──
// Devuelve el tema elegido ({ slug, titulo, … }), o null si se cerró. Mientras está abierta, el mundo no se mueve.
export async function pedirTema({ dice = 'Name a song. I play it loud.' } = {}) {
  const cat = await temas().catch(() => null); if (!cat?.temas.length) return null;
  const pausaAntes = cam.pausa; cam.pausa = true;
  const p = document.createElement('div'); p.id = 'pedir-tema'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Pedile un tema a Tacet Sin');
  const esc = x => String(x).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  p.innerHTML = '<div class="pt-caja"><div class="pt-cab"><small>PEDILE UN TEMA A</small><b>Tacet Sin</b><q>' + esc(dice) + '</q></div>'
    + '<div class="pt-lista"><button type="button" data-slug="" class="pt-sorpresa">Sorpresa<span>que elija él</span></button>'
    + cat.temas.map(t => '<button type="button" data-slug="' + esc(t.slug) + '">' + esc(t.titulo) + (t.original ? '<span>' + esc(t.original) + '</span>' : '') + '</button>').join('')
    + '</div><div class="pt-pie"><a href="' + YOUTUBE + '" target="_blank" rel="noopener">Todos sus temas en YouTube</a><button type="button" class="pt-cerrar">Cerrar</button></div></div>';
  document.querySelector('#escena').appendChild(p);
  const r = await new Promise(res => {
    p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) { if (e.target === p) res(null); return; }
      if (b.classList.contains('pt-cerrar')) return res(null);
      const slug = b.dataset.slug; res(slug ? cat.temas.find(t => t.slug === slug) : elegir(cat.temas));
    });
    p.querySelector('.pt-lista button').focus();
  });
  p.remove(); cam.pausa = pausaAntes;
  return r;
}
