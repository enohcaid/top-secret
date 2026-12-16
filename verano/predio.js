// La noche en el predio: cancha 360 con el plantel entrenando, tiros libres, cameos y cinco tarjetas brillantes.
import { iniciar, detener, poner, vaciar, cam, setObjetivo, mirarA, reaccionar, globo } from './mundo.js';
import { dialogo, cartel, sonar, estado, guardar, hudMision, hudMochila, prenderSonido } from './verano.js';
import { ponerTema, pedirTema, YOUTUBE } from './sonido.js';
import { JUGADORES } from './datos.js';
import { tiro } from './tiro.js';
import { jueguito } from './jueguito.js';
import { brillo } from './brillos.js';
import { pase } from './pase.js';
import { verPizarra } from './records.js';

const E = gt => [1, 2, 3].map(n => `https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/entrenar-${gt}-${n}.webp`);
const U = n => [`https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/u-${n}.webp`];
const J = gt => JUGADORES.find(j => j.gt === gt);
const espera = ms => new Promise(r => setTimeout(r, ms));
const azar = l => l[Math.floor(Math.random() * l.length)];
// Torres de iluminación en las esquinas; la de (16, -21) está rota hasta que la arregla el de mantenimiento.
const LUCES = [{ x: -16, z: -21, on: true }, { x: -16, z: 21, on: true }, { x: 16, z: 21, on: true }, { x: 16, z: -21, on: false }];
const PANO = { panorama: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/panorama-noche.webp', linea: 1, vert: .85, giro: 4.4683, suelo: 'pasto', luces: LUCES }; // ver armar-panorama.mjs noche
const figura = (color = '#14203a') => (c, p, t, w, h, y0) => { c.fillStyle = color; c.beginPath(); c.ellipse(p.x, y0 + h * .1, h * .07, h * .09, 0, 0, 7); c.fill(); c.beginPath(); c.roundRect(p.x - h * .11, y0 + h * .2, h * .22, h * .8, h * .05); c.fill(); };
const bulto = col => (c, p, t, w, h, y0) => { c.fillStyle = col; c.beginPath(); c.roundRect(p.x - w / 2, y0, w, h, 6); c.fill(); };

// [nombre, x, z, alto]
const UTILERIA = [
  ['arco-n', 0, 20.4, 2.4], ['arco-n', 0, -20.4, 2.4], ['barrera', 0, 11.5, 1.85], ['pizarra', 2.6, -3.2, 1.7],
  // Mirando a z- está el edificio del club (vestuario y banco); a x- la tribuna; a x+ el portón; a z+ el arco con el Cristo de fondo.
  ['banco', 15.4, -12.4, 1.6], ['puerta', -6.4, -23.2, 2.4], ['cartelera', -10.4, -23, 1.7], ['dispensador', 15.2, -6.4, 1.3],
  ['torre-luz', -16, -21, 9], ['torre-luz', -16, 21, 9], ['torre-luz', 16, 21, 9], ['torre-luz', 16, -21, 9],
  ['lanzapelotas', 8.6, 6, 1.3], ['pelotas', 10, 7.4, .9], ['conos', -6, -9.6, .5], ['dj', -16.4, 4.6, 1.5], ['porton', 21.5, -3, 2.6],
];
const COLOR = { 'arco-n': '#ffffff', barrera: '#ffcf53', pizarra: '#f2f2f2', banco: '#2a3550', puerta: '#151515', cartelera: '#9a6a3c', dispensador: '#3d6fd9', 'torre-luz': '#8892a8', lanzapelotas: '#3a3a3a', pelotas: '#f2f2f2', conos: '#ff7a2a', dj: '#1c2140', porton: '#111' };
const SOLIDO = { 'arco-n': 1.4, banco: 1.4, puerta: 1, 'torre-luz': 1.2, lanzapelotas: .9, dj: 1, porton: 1.2, pizarra: .7, dispensador: .7, cartelera: .7 };

export async function predio(jugador) {
  const m = estado.mision ||= { paso: 0, figuritas: [], cavados: [], colectivo: false };
  const n = m.noche ||= { libres: false, toques: {}, yerba: false, botin: false, luz: false, mj: false, menardi: false };
  LUCES[3].on = n.luz;
  // La tarea de la pizarra cambia según la noche: impares tiros libres con barrera, pares táctica (pases al hueco).
  // n.libres = "la tarea de esta noche ya está hecha" (el nombre quedó de cuando solo había tiros libres).
  const TAREA = estado.dia % 2 === 0
    ? { id: 'pases', nombre: 'los pases al hueco', primero: 'Primero la táctica: pases al hueco. La pizarra del cuerpo técnico está ahí, al lado del círculo central.', hecha: 'Táctica: hecha. Mañana, playa a la mañana y fútbol a la tarde.', pide: 'Táctica: pases al hueco. Cinco sin que los centrales te los corten y se van a descansar.', ok: '¡Táctica aprobada!', falta: 'Te cortaron pases. La pizarra no perdona: otra vez cuando quieras.' }
    : { id: 'libres', nombre: 'los tiros libres', primero: 'Primero los tiros libres. La pizarra del cuerpo técnico está ahí, al lado del círculo central.', hecha: 'Tiros libres: hechos. Mañana, táctica a la mañana y playa a la tarde.', pide: 'Tiros libres con barrera: tres adentro de cinco y se van a descansar.', ok: '¡Tiros libres aprobados!', falta: 'Faltaron goles. La pizarra no perdona: otra serie cuando quieras.' };
  const cv = document.querySelector('#mundo');
  iniciar(cv, PANO); vaciar(); cam.x = 0; cam.z = -6; cam.yaw = 0; cam.pausa = false;
  const yo = jugador;

  const PROP = {};
  UTILERIA.forEach(([nom, x, z, alto], k) => { const o = poner({ x, z, alto, frames: nom === 'barrera' ? ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/barrera-1.webp'] : U(nom), dibujo: bulto(COLOR[nom] || '#777'), ancho: nom === 'torre-luz' ? .25 : .9, solido: SOLIDO[nom] ?? 0, alcance: nom === 'torre-luz' ? 8 : 5, clic: o => tocar(nom, o, k) }); (PROP[nom] ||= []).push(o); });
  // Las torres encendidas tiran luz desde arriba.
  PROP['torre-luz'].forEach((o, i) => { o.foco = LUCES[i].on; });

  // ── El plantel entrenando ──
  const P = {};
  const jug = (gt, x, z, extra = {}) => P[gt] = poner({ x, z, alto: 1.8, frames: E(gt), dibujo: figura(), nombre: gt, radar: '#9fb3d9', solido: .6, alcance: 4, clic: () => charla(gt), ...extra });
  // Si se juega con Iván, él patea y ataja el suplente de la reserva.
  const esIvan = yo.gt === 'Ivan_Cabj_La12', ARQ = esIvan ? 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero2-noche' : 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero-noche';
  if (esIvan) poner({ x: 0, z: 19.2, alto: 1.8, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero2-noche-1.webp'], cuadros: 1, dibujo: figura(), nombre: 'Arquero suplente', radar: '#9fb3d9', solido: .6, alcance: 4, clic: o => globo(o, 'Hoy me toca atajar a mí. Iván dice que quiere probarse de nueve.', 2600) });
  jug('Ivan_Cabj_La12', esIvan ? -3.8 : 0, esIvan ? 2.6 : 19.2, { frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero-noche-1.webp'], cuadros: 1 });
  jug('RS32-DaniStone', -11, 15.6); jug('rivarola90', 5, 14); jug('Guiidow', -4.4, 13.2);
  jug('Huber236', 10.6, -6.4); jug('fedeavv9', 5.6, -10); jug('Cabers14', -6.8, -12, { salto: 8, ritmo: .4 });
  jug('BlackPanther-CG', 14.2, -9.4, { alto: 1.45 });
  jug('menardi__14', 19.6, -4.2, { oculto: !n.menardi && yo.gt !== 'menardi__14' });
  jug('Juan_Martinez4', -1.8, 1);
  jug('Daniel Osvaldo9', -12.4, -4.6);
  jug('gualichoo', 12, 13);
  // El elegido entrena en su lugar de siempre, marcado en dorado; su clic lleva a ir a descansar.
  Object.assign(P[yo.gt], { radar: '#ffcf53', clic: () => charlaYo() });
  // Cameos.
  const tacet = poner({ x: -17.4, z: 2.8, alto: 1.8, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-tacet-sin-1.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-tacet-sin-3.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-tacet-sin-2.webp'], dibujo: figura('#000'), nombre: 'Tacet Sin', radar: '#ffcf53', solido: .6, alcance: 4, clic: () => charlaTacet() });
  const mante = poner({ x: 14.4, z: -19.6, alto: 1.75, frames: n.luz ? ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-3.webp'] : ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-1.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-1.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-2.webp'], cuadros: 3, ritmo: .9, dibujo: figura('#3a5a2a'), nombre: 'Mantenimiento', radar: '#9fb3d9', solido: .6, alcance: 4, clic: () => charlaMante() });
  const mj = poner({ x: -13.6, z: 1.6, alto: 1.8, frames: ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-huber-mj-1.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-huber-mj-2.webp', 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-huber-mj-3.webp'], cuadros: 3, ritmo: .7, dibujo: figura(), nombre: 'Huber236', radar: '#9fb3d9', solido: .6, alcance: 4, oculto: !n.mj, clic: () => charlaMJ() });
  const esHuber = yo.gt === 'Huber236';
  const bailar = () => { if (esHuber) { P['Huber236'].f = mj.f; P['Huber236'].cuadros = 3; P['Huber236'].ritmo = .7; } else { P['Huber236'].oculto = true; mj.oculto = false; } };
  if (n.mj) bailar();

  // ── Diálogos ──
  const busto = gt => { if (J(gt)?.busto) return J(gt).busto; const f = P[gt]?.frames || E(gt); return [f[2] || f[0]]; };
  async function hablar(quien, texto, botones, gt, b) { cam.pausa = true; const r = await dialogo(quien, texto, botones, gt ? J(gt)?.ficha || '' : '', b || (gt ? busto(gt) : null)); cam.pausa = false; return r; }
  const meta = (o, txt) => { setObjetivo(o); hudMision(txt); };
  const tengo = id => estado.mochila.some(o => o.id === id);
  const dar = id => { const i = estado.mochila.findIndex(o => o.id === id); if (i >= 0) estado.mochila.splice(i, 1); hudMochila(); };
  const recibir = (id, nombre, texto) => { estado.mochila.push({ id, nombre, texto }); hudMochila(); guardar(); sonar(784, .3, 1046); cartel(nombre, 1400, 'var(--oro)'); };
  const cuenta = id => (n.toques[id] = (n.toques[id] || 0) + 1);
  const mostrarPaso = () => n.libres ? meta(P[yo.gt], `Hablá con ${yo.gt} para ir a descansar`) : meta(PROP.pizarra[0], 'Mirá la pizarra del cuerpo técnico');

  let fin; const terminado = new Promise(r => fin = r);

  async function tocar(nom, o, k) {
    reaccionar(o); sonar(300 + Math.random() * 200, .05);
    const c = cuenta(nom + k);
    switch (nom) {
      case 'pizarra': return pizarra();
      case 'arco-n': return globo(o, k === 0 ? (TAREA.id === 'pases' ? 'Hoy el arco descansa: es noche de táctica.' : esIvan ? 'El arco de los tiros libres. Hoy ataja el suplente.' : 'El arco de los tiros libres. Iván ya está adentro.') : 'El otro arco. La red tiene un agujero que nadie arregla.');
      case 'barrera': return globo(o, azar(['La barrera de maniquíes. No se queja nunca.', 'Si la tocás, salta. Como la de verdad.']));
      case 'banco': return globo(o, azar(['El banco de suplentes. Todavía está tibio.', 'Alguien se olvidó una campera con el 11.']));
      case 'dispensador': return globo(o, 'Agua fresca. Hay vasitos con el escudo.');
      case 'conos': return globo(o, 'Conos y escalera de coordinación. Cabers14 ya los pateó todos.');
      case 'pelotas': return globo(o, `Pelotas: ${12 - (c % 5)}. Siempre falta alguna.`);
      case 'lanzapelotas': sonar(160, .2, 520); return globo(o, c >= 3 ? '¡Pum! Casi le pega al de mantenimiento. Mejor la dejás quieta.' : '¡Pum! Sale una pelota a toda velocidad.');
      case 'dj': return globo(o, 'Una consola de DJ con dos parlantes enormes. Es de Tacet Sin.');
      case 'torre-luz': return globo(o, o.foco ? 'Una torre de luz encendida. Llena de bichitos.' : 'Esta torre está apagada. Hay alguien arreglándola abajo.');
      case 'puerta': return puerta(o);
      case 'cartelera': return cartelera(o, c);
      case 'porton': return porton(o, c);
    }
  }
  async function pizarra() {
    if (n.libres) return hablar('Pizarra', TAREA.hecha, [['Ok']]);
    const r = await hablar('Pizarra del cuerpo técnico', TAREA.pide, [[TAREA.id === 'pases' ? 'Jugar' : 'Patear', 'si'], ['Después', 'no']]);
    if (r !== 'si') return;
    const ok = TAREA.id === 'pases' ? await pases() : await libres();
    if (ok) { n.libres = true; guardar(); cartel(TAREA.ok, 1600, 'var(--oro)'); }
    else await hablar('Pizarra', TAREA.falta, [['Ok']]);
    mostrarPaso();
  }
  async function pases() {
    cam.pausa = true; const k = await pase({ titulo: 'Táctica · pase al hueco', meta: 5 }); cam.pausa = false;
    return k >= 5;
  }
  async function libres() {
    cam.pausa = true; detener();
    const ok = await tiro({ modo: 'libre', jugador: yo, fondo: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/predio-noche.webp', arquero: ARQ, barrera: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/barrera', meta: 3, dia: estado.dia });
    document.querySelector('#capa').replaceChildren(); document.querySelector('#fondo').style.backgroundImage = '';
    iniciar(cv, PANO); cam.pausa = false;
    return ok;
  }
  async function puerta(o) {
    if (n.pidioYerba && !n.yerba) { n.yerba = true; recibir('yerba', 'Paquete de yerba', 'Del vestuario, para BlackPanther-CG.'); return globo(o, 'En el vestuario, arriba de un casillero: un paquete de yerba entero.'); }
    return globo(o, azar(['Huele a linimento y a botines mojados.', 'Adentro suena una radio. Nadie la apaga nunca.', 'Hay una camiseta colgada con el 6. La que usa el capitán.']));
  }
  async function cartelera(o, c) {
    if (c === 1) return globo(o, 'La cartelera del club: horarios, fixture y muchas fotos.');
    if (c === 2) return globo(o, 'Hay una foto tapada por el horario de entrenamiento… ¿la destapás?');
    globo(o, 'Una foto de mayo de 2025: el plantel festejando el ascenso a Primera de VPN. Abajo dice: "foto: RS32-DaniStone".', 4000);
    await espera(1500); return brillo('RS32-DaniStone');
  }
  async function porton(o, c) {
    if (n.menardi) return globo(o, 'El portón de entrada. Ya está cerrado.');
    if (yo.gt === 'menardi__14') {
      if (c === 1) return globo(o, 'El portón por el que entraste. Hoy llegaste primero: ¿lo cerrás vos?');
      n.menardi = true; guardar(); sonar(200, .4, 120);
      await hablar('menardi__14', 'Primero en llegar y último en irse. Me tomé el 583 una hora antes, por las dudas. Que quede en la historia del club.', [['Histórico']], 'menardi__14');
      return brillo('menardi__14');
    }
    if (c === 1) return globo(o, 'Alguien golpea el portón del otro lado… y grita algo de un colectivo.');
    n.menardi = true; guardar(); sonar(200, .4, 120);
    const q = P['menardi__14']; q.oculto = false; reaccionar(q); globo(q, '¡Gracias! Me bajé en la parada equivocada.', 2600);
    cam.pausa = true; await mirarA(q, 600); cam.pausa = false;
  }

  async function charlaYo() {
    const propio = yo.gt !== 'Juan_Martinez4'; // los demás tienen además su charla de entrenamiento
    if (!n.libres) {
      if (propio) return charla(yo.gt);
      cam.pausa = true; await mirarA(P[yo.gt], 450);
      return hablar(yo.gt, TAREA.primero, [['Voy']], yo.gt);
    }
    cam.pausa = true; await mirarA(P[yo.gt], 450);
    const r = await hablar(yo.gt, 'Buen entrenamiento. ¿Vamos a descansar o te quedás un rato más?', [['A descansar', 'si'], ['Me quedo un rato', 'no']], yo.gt);
    if (r === 'si') return fin();
    if (propio) return charla(yo.gt);
  }
  async function charla(gt) {
    const o = P[gt]; o.fijo = o.f.length > 2 ? 2 : null; sonar(600, .06, 760); cam.pausa = true; await mirarA(o, 450);
    try {
      switch (gt) {
        case 'Juan_Martinez4': return await hablar(gt, (m.brillos || []).includes(gt) ? 'Guille contó lo de las clases, ¿no? Bueno, sí: algo le enseñé.' : (n.libres ? (TAREA.id === 'pases' ? 'Buenos pases. ¿Viste a Guille en la playa? Preguntale quién le enseñó a jugar.' : 'Buenos tiros libres. ¿Viste a Guille en la playa? Preguntale quién le enseñó a jugar.') : 'Primero ' + TAREA.nombre + ': la pizarra del cuerpo técnico manda. Después charlamos.'), [['Dale']], gt);
        case 'Ivan_Cabj_La12': if (TAREA.id === 'pases') return await hablar(gt, n.libres ? 'Esos pases los vi desde el arco. Ni yo los cortaba.' : 'Hoy no hay tiros libres: táctica. Yo miro desde el arco y grito dónde está el hueco.', [['Dale']], gt, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero-noche-1.webp']);
          if (esIvan) return await hablar(gt, n.libres ? 'Tres adentro. ¿Y si me paso al medio? Mentira, mañana vuelvo al arco.' : 'Hoy pateo yo los tiros libres. El suplente ataja: la pizarra dice cuándo.', [['Dale']], gt, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero-noche-1.webp']);
          return await hablar(gt, n.libres ? 'Mañana la revancha. Hoy me ganaste.' : 'Ya calenté. Cuando el cuerpo técnico diga, los tiros libres: la pizarra manda.', [['Dale']], gt, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/arquero-noche-1.webp']);
        case 'RS32-DaniStone': return await hablar(gt, (m.brillos || []).includes(gt) ? '¿Viste la foto del ascenso? Esa es la que más me gusta.' : 'Estoy armando un álbum del club. La mejor foto que saqué la pegué en la cartelera, al lado de la puerta del vestuario. A ver si la encontrás.', [['La busco']], gt);
        case 'BlackPanther-CG':
          if (tengo('yerba')) { dar('yerba'); await hablar(gt, '¡Yerba! Ahora sí. Tomá el primero, que es el más feo. Mentira, el más rico.', [['Gracias']], gt); return await brillo(gt); }
          if ((m.brillos || []).includes(gt)) return await hablar(gt, '¿Otro mate? A la noche pega mejor.', [['Dale']], gt);
          n.pidioYerba = true; guardar();
          return await hablar(gt, 'Traje el termo y el mate… y me olvidé la yerba. En el vestuario seguro hay. ¿Me hacés la gauchada?', [['Voy']], gt);
        case 'Cabers14':
          if (tengo('botin')) { dar('botin'); await hablar(gt, '¡Mi botín! ¿Adentro de la torre de luz? No pregunto. Gracias.', [['De nada']], gt); return await brillo(gt); }
          return await hablar(gt, (m.brillos || []).includes(gt) ? 'Con los dos botines salto el doble.' : 'Perdí un botín. Juro que lo dejé cerca de la torre de luz que no anda. Entreno con uno solo, mirá.', [['Lo busco']], gt);
        case 'menardi__14': { const ya = (m.brillos || []).includes(gt); await hablar(gt, ya ? 'Mañana me tomo el 583 con tiempo. Prometido.' : 'Me tomé el 583 al revés y di toda la vuelta. Si no me abrías, entrenaba del otro lado de la reja.', [['Jaja']], gt); if (!ya) await brillo(gt); return; }
        case 'fedeavv9': {
          const r = await hablar(gt, `Con botines sale mejor. Tu récord: ${m.recordJueguito || 0}. ¿Jueguito? El que llegue a 25 se lleva algo que brilla.`, [['Jugar', 'si'], ['Ver la pizarra de récords', 'pizarra'], ['Después', 'no']], gt);
          if (r === 'pizarra') return await verPizarra();
          if (r !== 'si') return;
          cam.pausa = true; const k = await jueguito({ titulo: 'Jueguito en el predio', meta: 25 }); cam.pausa = false;
          m.recordJueguito = Math.max(m.recordJueguito || 0, k); guardar();
          if (k >= 25) return await brillo(gt);
          return await hablar(gt, `${k} toques. Te faltan ${25 - k}.`, [['Otra vez será']], gt);
        }
        case 'Huber236': if (esHuber && n.mj) return await charlaMJ();
          return await hablar(gt, 'Elongando. ¿Escuchás la música de Tacet Sin? Si pone algo bueno, me largo a bailar.', [['Jaja']], gt);
        case 'rivarola90': return await hablar(gt, 'Acá no hay red de futvóley. Mañana en la playa, revancha.', [['Dale']], gt);
        case 'Daniel Osvaldo9': {
          if ((m.brillos || []).includes(gt)) return await hablar(gt, 'Cinco asistencias sin que la toquen. Con vos en la cancha, la 10 tiene a quién pasarla.', [['Dale']], gt);
          if (TAREA.id === 'pases') { if (!n.libres) return await hablar(gt, 'Esta noche la táctica es lo mío: pases al hueco. Mirá la pizarra y después te espero.', [['Voy']], gt); await hablar(gt, 'Te vi en la táctica: cinco pases al hueco sin que los corten. Eso es de 10. Tomá.', [['Gracias']], gt); return await brillo(gt); }
          const r = await hablar(gt, 'El 9 pica al vacío y los centrales se cruzan. Meté cinco pases al hueco sin que te los corten y te doy algo que brilla.', [['Jugar', 'si'], ['Después', 'no']], gt);
          if (r !== 'si') return;
          cam.pausa = true; const k = await pase({ titulo: 'Pase al hueco', meta: 5 }); cam.pausa = false;
          if (k >= 5) return await brillo(gt);
          return await hablar(gt, `${k} de 5. Mirá a los centrales, no a la pelota: el hueco aparece un segundo.`, [['Otra vez']], gt);
        }
        case 'Guiidow': return await hablar(gt, 'Probé la chilena en pasto. En la arena duele menos.', [['Jaja']], gt);
        case 'gualichoo': return await hablar(gt, (m.brillos || []).includes(gt) ? 'Ocho gambeteados y ninguna perdida. Eso no lo hace cualquiera.' : 'En la arena la pelota no corre: hay que llevarla pegada. Acá en el pasto vuela. Mañana en la playa, otro desborde.', [['Dale']], gt);
      }
    } finally { o.fijo = null; }
  }
  // Tacet Sin habla solo en inglés.
  async function charlaTacet() {
    cam.pausa = true; await mirarA(tacet, 450);
    const b = ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-tacet-sin-3.webp'];
    const r = await hablar('Tacet Sin', n.mj ? 'Back for more? Ask for one, I play it.' : 'Tacet Sin. I make the sound of this club. Want to hear something new?', [['Poné algo', 'si'], ['Pedirle un tema', 'pedir'], ['Después', 'no']], null, b);
    if (r !== 'si' && r !== 'pedir') return;
    // Sus temas de verdad (The Shorts), saliendo de la consola: se oyen desde donde está la consola.
    const dj = PROP.dj?.[0] || tacet;
    prenderSonido();
    let slug = null;
    if (r === 'pedir') { const el = await pedirTema({ dice: 'Name a song. I play it loud.' }); if (!el) return; slug = el.slug; }
    globo(tacet, '♪ ♫ ♪', 2500);
    ponerTema({ x: dj.x, z: dj.z }, { slug }).then(t => t && globo(tacet, '♪ ' + t.titulo, 3500));
    // Una vez por noche promociona su canal (el link también está en la tarjeta del tema y en la lista).
    if (!n.youtube) {
      await espera(2200); n.youtube = true; guardar();
      const y = await hablar('Tacet Sin', 'Every song I play here is on my YouTube. Lyrics on screen. Go find them.', [['Ir a su YouTube', 'yt'], ['Después', 'no']], null, b);
      if (y === 'yt') window.open(YOUTUBE, '_blank', 'noopener');
    }
    if (n.mj) return;
    await espera(1800);
    n.mj = true; guardar(); bailar(); const q = esHuber ? P['Huber236'] : mj; reaccionar(q); globo(q, '¡Hee-hee!', 2500);
    cam.pausa = true; await mirarA(q, 600); cam.pausa = false;
    cartel('Huber236 se largó a bailar', 1800, 'var(--oro)');
  }
  async function charlaMJ() {
    cam.pausa = true; await mirarA(esHuber ? P['Huber236'] : mj, 450);
    await hablar('Huber236', 'Paso atrás, sombrero, un solo guante. Lo practico desde chico y nunca nadie lo vio. Hasta hoy.', [['Una leyenda']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-huber-mj-3.webp']);
    await brillo('Huber236');
  }
  async function charlaMante() {
    cam.pausa = true; await mirarA(mante, 450);
    if (n.luz) return hablar('Mantenimiento', n.botin ? 'Torre arreglada. Ahora voy por el agujero de la red. Algún día.' : '¡Listo, prendió!', [['Gracias']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-3.webp']);
    const c = cuenta('mante');
    const b = ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-1.webp'];
    if (c === 1) { taladro(); return hablar('Mantenimiento', 'Esta torre no prende desde el martes. Dame un minuto… ¡Bzzzz!', [['Te espero']], null, b); }
    if (c === 2) { taladro(); return hablar('Mantenimiento', 'Ya casi. Un tornillito más… ¡Bzzzz! ¿Me sostenés la linterna?', [['La sostengo']], null, b); }
    taladro(); await espera(900);
    n.luz = true; LUCES[3].on = true; PROP['torre-luz'][3].foco = true; sonar(523, .4, 1046); cartel('¡Se prendió la torre!', 1600, 'var(--oro)');
    mante.f = [Object.assign(new Image(), { src: 'https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-3.webp' })]; // termina contento, pulgar arriba
    await hablar('Mantenimiento', 'Y adentro de la base había esto: un botín. ¿De quién será?', [['Lo devuelvo yo']], null, ['https://top-secret-proxy.juan-c-m-1985.workers.dev/media/verano/img-a7f687c420/cameo-mantenimiento-3.webp']);
    n.botin = true; recibir('botin', 'Botín izquierdo', 'Estaba adentro de la torre de luz. ¿De Cabers14?'); guardar();
  }
  function taladro() { for (let i = 0; i < 6; i++) setTimeout(() => sonar(90 + Math.random() * 30, .07, 140, .05), i * 80); }

  if (new URLSearchParams(location.search).has('prueba')) window.__predio = { m, n, P, PROP, tacet, mante, mj, charla, charlaYo, charlaTacet, charlaMJ, charlaMante, tocar, cam, LUCES };
  mostrarPaso();
  cartel('Predio · Noche', 1800, 'var(--oro)'); await espera(400); await mirarA(PROP.pizarra[0], 1100);
  await terminado;
  setObjetivo(null); detener(); hudMision('');
}
