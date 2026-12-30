---
name: reference_control_de_caras
description: scripts/controlar-caras.py — cuenta gente y compara cada cara generada con los renders del jugador (YuNet + SFace, CPU); avisa caras inventadas y jugadores repetidos
---

`python scripts/controlar-caras.py imagen.png --cuantos 5 --esperados gt1,gt2` después de generar una imagen con jugadores y antes de pasarla a Canva.

- Compara contra `Renders/<gt>/Frente5|Frente4|Brazos4|Pose4.png`. La galería se arma una vez (unos 2 min) y queda en `fuentes/ia/modelos/galeria-caras.npz`; se rehace sola si cambia un render `*4.png`.
- **Prueba del 2026-12-30** con las imágenes del video de Año Nuevo: reconoció a los jugadores de frente con 0,5 a 0,8; marcó al hombre inventado del abrazo (0,35) y al jugador repetido de la ronda, que se habían corregido a mano.
- **Se equivoca** con anteojos de sol (a Daniel Osvaldo9 lo descarta), caras vistas desde muy abajo (rivarola90 en el cabezazo dio 0,43 a otro) y con caras de menos de 60 px. Es una alarma: igual hay que mirar cada imagen.
- Los modelos van fuera de git: `face_detection_yunet_2023mar.onnx` y `face_recognition_sface_2021dec.onnx`, de github.com/opencv/opencv_zoo. Requiere `pip install opencv-python-headless`.
