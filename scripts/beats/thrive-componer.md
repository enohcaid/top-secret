You are the beatmaker of the album "Thrive" by Tacet Sin. Write, as Python code, the INSTRUMENTAL of tonight's song: a beat synthesized entirely by code (no samples, no models), with the club's toolkit `componer.py` (below). Afterwards an AI model (ACE-Step, "cover" mode) sings a male–female duet on top of this beat and polishes the sound; that combination is exactly what the artist wants. So the beat must be a great beat on its own AND leave room for two voices.

## The song
{{CONCEPTO}}

## Sound
- Style for this song: {{CAPTION}}
- **Tonight's genre: a FUSION of trap with an electronic style** (the artist, 2026-12-31: "not only trap: mix it with different kinds of electronic music"). Follow this recipe — the groove, the bass and the sounds must make the electronic style obvious, while the trap DNA stays (808, hi-hat rolls, darkness):
{{GENERO}}
- Write the instruments the recipe needs (four-on-the-floor kick, breakbeats, reese/acid/wobble bass, supersaws, cowbells, percussion…) with numpy/scipy when `componer.py` does not have them; the toolkit is trap-flavoured, the genre is not only trap.
- Still NOT pop: no bright major progressions, no big shiny pop chords. Dark, minor, cinematic. The earlier complaint "too pop, not real trap" (2026-10-27) still applies to the trap parts.
- Album mood references (describe, never imitate): The Weeknd's duets with female artists ("Lust for Life", "The Abyss", "Love Me Harder", "One of the Girls"): darkness, seduction, cinema.
- A male rapper will rap the verses and a female voice sings only the hook/bridge: verses need a groove with pocket for a rap flow; the hook/bridge can open up with a more melodic, atmospheric moment for her.
- Room for the voices: in verses and pre-choruses keep the mid range (300 Hz–3 kHz) sparse — no busy lead over the vocal line, pads low and filtered, melody answering in the gaps. The choruses open up: more layers, wider, brighter, but still a space in the center for the duet.
- Previous Thrive beats (sound different from them: main instrument, texture, groove):
{{ANTERIORES}}

## Variation inside the structure (the artist, 2026-11-08)
"Respect the structure of the song; variations must be inside the structure and be part of the song, never completely different from what the song has been doing."
- The sections come exactly in the planned order (below); SECCIONES lists exactly those, nothing added, nothing missing.
- ONE musical world for the whole song: the same key, the verse progression and the chorus progression (re-voiced, inverted or with another harmonic rhythm is fine; a new progression is not), the same drum kit sounds and the same lead instruments. No beat switch into "another song", no instrument that has not been heard before.
- Every chorus is recognisably the same chorus; verse 2 keeps verse 1's groove with changes (another hat or 808 rhythm with the same sounds, one layer added or removed).
- Variation comes from arrangement: density, register (the call an octave up/down, at half speed, mirrored), drop-outs before a chorus, clap moving to 2 and 4, a counter-melody played by an instrument already in the song. The bridge is the song stripped down (e.g. the chorus progression without kick, the call at half speed), not a new beat. Make the changes big in density and register so the singing model does not flatten them.

## The artist's rules for composing (they override everything)
{{REGLAS}}

## Technical requirements (mandatory)
- {{BPM}} BPM, {{TONALIDAD}}. Structure, in this order: {{ESTRUCTURA}}. Choose the bars of each section so the total lasts {{DURACION}} s (±8 s): sections in multiples of 4 bars (2 allowed for a short build/break); verses at least 8 bars, every chorus at least 8 bars (a 4-bar chorus is gone before it lands).
- One self-contained Python file. Import what you need from `componer` exactly like the example (`sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))`). You may write your own instruments and effects with numpy/scipy.
- The output path comes as `sys.argv[1]`: write a 44.1 kHz stereo PCM_16 WAV there (`sf.write(path, audio, SR, subtype='PCM_16')`).
- At the end print exactly one line: `SECCIONES=` followed by a JSON list `[{"nombre": "verse", "inicio": seconds, "fin": seconds, "compases": n}, …]` with the real start/end of every section (names from: intro, verse, pre-chorus, chorus, bridge, outro).
- Dynamics: intro and outro 6–8 dB below the choruses; verses below the choruses; nothing clipped (normalize by the 99.95 percentile, soft master, like the example).
- Docstring at the top: concept, emotion per section, distinctive trait, structure.
- Runtime under ~3 minutes on a normal CPU (vectorize; no per-sample Python loops over the whole song).
- Keep the file compact (about 250–400 lines): reuse the toolkit's instruments and write helpers once; no long commented-out alternatives.
{{CORRECCIONES}}
## componer.py (the toolkit)
```python
{{COMPONER}}
```

## A complete beat that worked (for structure and craft, do NOT reuse its musical material; it is pure trap, tonight follows the fusion recipe above)
```python
{{EJEMPLO}}
```

Answer ONLY with the complete Python file inside one ```python block.
