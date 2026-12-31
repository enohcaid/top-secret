// Géneros de Thrive (Juan, 2026-12-31: "un tema por día para Thrive, que no solo sea trap, que se mezcle con música
// electrónica de diferentes tipos"). Cada tema es una FUSIÓN: el ADN del trap (808, hats con redobles, oscuridad, rap)
// mezclado con un estilo electrónico distinto. El género lo elige el CÓDIGO, rotando, no la IA: cuando la IA elegía,
// todo terminó sonando igual (plan-album-thrive.md, 2026-11-01).
//
// Tempo: el piso de 128 BPM del álbum era para el medio tiempo del trap (clap en el 3: 140 se siente 70). En los géneros
// en 4/4 o 2-step el BPM ES el tempo que se siente, así que cada fusión tiene su propio rango. No "arreglarlo" a 128–168.
//
// Campos: nombre (castellano, para logs/página) · bpm [min, max] · pulso · bateria / bajo / paleta (para el beat por
// código, en inglés) · ancla (sonido que se le agrega a ACE en el cover, para que no lo devuelva a trap puro) ·
// palabra (regex que el caption tiene que nombrar) · voces (qué entrega vocal le queda bien).
export const GENEROS = {
  house: {
    nombre: 'trap × house', bpm: [122, 128], pulso: 'four-on-the-floor 4/4 (the BPM is the felt tempo)',
    bateria: 'four-on-the-floor kick in the choruses, offbeat open hats, clap on 2 and 4; verses drop to half-time trap drums (clap on 3, 1/16–1/32 hat rolls) and the house groove kicks in for the chorus',
    bajo: 'deep sub bass that follows the root with short gliding 808 notes; sidechained to the kick in the choruses',
    paleta: 'warm filtered chord stabs, plucked synths, a dark vocal-chop-like lead, filter sweeps into the chorus',
    ancla: 'deep house groove, four-on-the-floor kick, offbeat hi-hats, rolling sub bass, filtered chord stabs, trap hi-hat rolls',
    palabra: /house/i, voces: 'rap verses and a melodic sung hook that rides the groove',
  },
  dnb: {
    nombre: 'trap × drum & bass', bpm: [170, 176], pulso: 'drum & bass breakbeat; the verses feel half-time (85)',
    bateria: 'verses in half-time trap (heavy kick, clap on beat 3 of the half-time bar, hat rolls); choruses switch the SAME kit to a fast two-step breakbeat (kick on 1, snare on 2 and 4 at full tempo, ghost snares, shuffled hats)',
    bajo: 'a growling reese bass (detuned saws, low-passed, moving) in the choruses; 808 slides in the verses',
    paleta: 'dark atmospheric pads high-passed, a cold bell or pluck motif, risers and reversed cymbals before the drop',
    ancla: 'drum and bass, fast rolling breakbeats, reese bass, half-time verses, dark atmospheric pads, trap 808',
    palabra: /drum ?(and|&|n) ?bass|dnb|jungle/i, voces: 'fast rap flow in the verses, a sung airy hook',
  },
  garage: {
    nombre: 'trap × UK garage', bpm: [130, 136], pulso: '2-step garage (swung, skippy kick)',
    bateria: 'swung 2-step kick pattern (kick on 1 and the "and" of 3, skipping), snare/clap on 2 and 4, shuffled swung hats with trap rolls at the ends of phrases',
    bajo: 'warm wobbling sub bass with 808 glides, syncopated with the 2-step kick',
    paleta: 'chopped chord stabs, organ-like or electric piano chords, short vocal-like synth chops, bright but dark minor harmony',
    ancla: 'UK garage, 2-step swung drums, shuffled hi-hats, wobbling sub bass, chopped chord stabs, trap hi-hat rolls',
    palabra: /garage|2-step|two-step/i, voces: 'smooth R&B-style singing with rap verses',
  },
  futurebass: {
    nombre: 'trap × future bass', bpm: [140, 160], pulso: 'half-time trap (clap on 3)',
    bateria: 'half-time trap drums (clap on 3, 1/16–1/32 hat rolls, triplet fills); the chorus/drop adds big claps and snare builds',
    bajo: '808 that glides between chord roots, doubled by the supersaw chords in the drop',
    paleta: 'huge detuned supersaw chords with strong sidechain pumping, pitched vocal-chop-like leads, shimmering arps, white-noise risers',
    ancla: 'future bass, wide supersaw chords with sidechain pumping, pitched vocal chops, shimmering arpeggios, half-time trap drums, 808',
    palabra: /future bass/i, voces: 'emotional sung hook, melodic rap verses',
  },
  darkwave: {
    nombre: 'trap × darkwave / synthwave', bpm: [100, 118], pulso: 'driving 4/4 with a gated snare; trap hats on top',
    bateria: 'punchy drum-machine kick on 1 and 3, big gated-reverb snare on 2 and 4, trap hi-hats with rolls layered on top',
    bajo: 'pulsing analog bass in 1/8 notes on the root, with a deep 808 underneath in the choruses',
    paleta: 'cold analog arpeggios, dark minor synth pads, a lonely lead synth, chorus/tape wobble',
    ancla: 'darkwave, cold analog synth arpeggios, pulsing bass, gated reverb snare, dark retro synths, trap hi-hats, 808',
    palabra: /darkwave|synthwave|new wave|retrowave/i, voces: 'deep moody singing with half-rapped verses',
  },
  techno: {
    nombre: 'trap × techno', bpm: [128, 134], pulso: 'hypnotic four-on-the-floor 4/4',
    bateria: 'hard, dry four-on-the-floor kick, open hats on the offbeat, claps on 2 and 4, metallic percussion; verses strip to kick + trap hats with rolls',
    bajo: 'rumbling sub under the kick, plus a squelchy acid line (resonant filter sweeping) that evolves through the song',
    paleta: 'industrial textures, a hypnotic repeated stab, dark drones, very few notes',
    ancla: 'dark techno, hypnotic four-on-the-floor kick, acid bassline, industrial textures, metallic percussion, trap hi-hat rolls',
    palabra: /techno/i, voces: 'cold, rhythmic rap and a whispered or chanted hook',
  },
  dubstep: {
    nombre: 'trap × dubstep', bpm: [140, 150], pulso: 'half-time (snare on 3)',
    bateria: 'half-time drums with a huge snare on 3, trap hat rolls in the verses, heavier sparse drums in the drop',
    bajo: 'wobbling, growling bass (LFO on a filter, in 1/8 and 1/16 triplets) in the drop; 808 slides in the verses',
    paleta: 'eerie pads, a dark piano or bell motif before the drop, risers and a short silence before each drop',
    ancla: 'dubstep, heavy wobble bass, half-time drums, big snare, dark eerie pads, trap 808, hi-hat rolls',
    palabra: /dubstep|riddim|wobble/i, voces: 'aggressive rap verses and a haunting sung hook',
  },
  phonk: {
    nombre: 'trap × phonk', bpm: [130, 150], pulso: 'driving trap/phonk groove',
    bateria: 'hard distorted kick, snappy clap, fast hats with rolls; a busy cowbell pattern carries the groove',
    bajo: 'heavily distorted, overdriven 808 that slides',
    paleta: 'melodic cowbell riff, dark lo-fi samples-like textures, eerie choir pad',
    ancla: 'drift phonk, melodic cowbell riff, distorted 808, hard drums, dark lo-fi textures, eerie atmosphere',
    palabra: /phonk/i, voces: 'dark rap with a chanted hook',
  },
  jersey: {
    nombre: 'trap × jersey club', bpm: [138, 145], pulso: 'jersey club (fast kick triplets)',
    bateria: 'jersey club kick pattern (bursts of fast kicks in triplets at the end of each bar), claps on 2 and 4, a recurring bed-squeak-like percussion hit, trap hats',
    bajo: 'bouncy short 808 notes locked to the kick bursts',
    paleta: 'chopped vocal-like stabs, bright plucks in a minor key, playful but dark',
    ancla: 'jersey club, bouncy kick patterns, chopped vocal stabs, fast energetic drums, 808, trap hi-hats',
    palabra: /jersey/i, voces: 'bouncy rap verses and a catchy chant hook',
  },
  afrohouse: {
    nombre: 'trap × afro house', bpm: [118, 124], pulso: 'percussive four-on-the-floor 4/4',
    bateria: 'four-on-the-floor kick, rich hand-percussion patterns (congas, shakers, rimshots) in 3-against-4, trap hat rolls in the transitions',
    bajo: 'deep round sub bass with short 808 glides, groove-locked to the percussion',
    paleta: 'hypnotic marimba-like or kalimba-like motif, warm dark pads, a haunting flute-like lead',
    ancla: 'afro house, tribal percussion, four-on-the-floor kick, deep sub bass, hypnotic marimba motif, warm dark pads, trap hi-hat rolls',
    palabra: /afro ?house|afro/i, voces: 'soulful singing with rap verses',
  },
  hyperpop: {
    nombre: 'trap × hyperpop', bpm: [150, 170], pulso: 'half-time trap with glitchy fast fills',
    bateria: 'hard half-time trap drums, glitchy stutters and bitcrushed fills, sudden drop-outs',
    bajo: 'distorted 808 with big pitch slides, clipped on purpose',
    paleta: 'bright detuned synth leads in a minor key, glitch effects, pitched-up chops, chaotic but melodic',
    ancla: 'hyperpop, glitchy distorted synths, bitcrushed drums, pitched vocal chops, distorted 808, trap hi-hats',
    palabra: /hyperpop|glitch/i, voces: 'pitched, auto-tuned singing and fast melodic rap',
  },
  breakbeat: {
    nombre: 'trap × breakbeat', bpm: [125, 135], pulso: 'broken beat (syncopated breaks)',
    bateria: 'chopped syncopated breakbeat (kick and snare shifting off the grid of 4/4), trap hat rolls on top, big fills into the chorus',
    bajo: 'gritty mid-bass riff plus 808 sub on the downbeats',
    paleta: 'dark rave stabs, sirens-like synth, filtered pads, energetic but dark',
    ancla: 'breakbeat, chopped syncopated breaks, rave stabs, gritty bass, energetic dark electronic, trap 808, hi-hat rolls',
    palabra: /breakbeat|breaks|big beat/i, voces: 'energetic rap and a shouted or sung hook',
  },
};

// Elige el género del día: ninguno de los últimos `sinRepetir` temas; entre los que quedan, el que hace más que no sale
// (desempate fijo por la fecha, para que una corrida repetida del mismo día elija lo mismo).
export function generoDelDia(temas, fecha, sinRepetir = 6) {
  const claves = Object.keys(GENEROS), usados = temas.map(t => t.genero).filter(Boolean);
  const recientes = new Set(usados.slice(-sinRepetir));
  const ultimaVez = k => usados.lastIndexOf(k);
  const libres = claves.filter(k => !recientes.has(k));
  const pool = libres.length ? libres : claves;
  const min = Math.min(...pool.map(ultimaVez));
  const candidatos = pool.filter(k => ultimaVez(k) === min);
  const n = [...String(fecha)].reduce((a, c) => a + c.charCodeAt(0), 0);
  return candidatos[n % candidatos.length];
}

// Bloque de texto para los encargos (concepto y beat)
export const textoGenero = g => `**${g.nombre}** — ${g.pulso}, ${g.bpm[0]}–${g.bpm[1]} BPM.
- Drums: ${g.bateria}.
- Bass: ${g.bajo}.
- Sounds: ${g.paleta}.
- Vocals that fit: ${g.voces}.`;
