// Modo liviano del jetski (WebGL2) para los equipos sin WebGPU (Juan 2026-12-25: "que sea compatible con cualquier
// celular"). Mismo juego: la física, la costa, los choques, los puntos y los trucos son los del original (corren en el
// procesador); acá solo se cambia cómo se dibuja. Lo que en el original arma la placa con WebGPU (la forma de los
// acantilados) se calcula acá con el mismo algoritmo, a menos resolución, en el procesador.
// Usa las clases y constantes globales del juego (V, COAST, FALL, STRANDS, CAVES, Solid, distanceMap, propMesh…):
// este archivo se carga ANTES del script del juego y solo las toca cuando se llama (todo adentro de métodos).
// Forzarlo en la compu para probar: ?gl
/* global V, COAST, FALL, STRANDS, CAVES, Solid, distanceMap, propMesh, clamp, mix, smooth, QUALITY */
(() => {
  // ── ruido: copia en JS de WGSL["31-noise"] (mismos números que el original) ──
  const HX = new Float64Array(3);
  function h3(x, y, z) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0; y = (Math.imul(y, 1664525) + 1013904223) >>> 0; z = (Math.imul(z, 1664525) + 1013904223) >>> 0;
    x = (x + Math.imul(y, z)) >>> 0; y = (y + Math.imul(z, x)) >>> 0; z = (z + Math.imul(x, y)) >>> 0;
    x = (x ^ (x >>> 16)) >>> 0; y = (y ^ (y >>> 16)) >>> 0; z = (z ^ (z >>> 16)) >>> 0;
    x = (x + Math.imul(y, z)) >>> 0; y = (y + Math.imul(z, x)) >>> 0; z = (z + Math.imul(x, y)) >>> 0;
    HX[0] = x / 4294967296; HX[1] = y / 4294967296; HX[2] = z / 4294967296; return HX;
  }
  const P16 = 65536, wr = i => ((i % P16) + P16) % P16;
  const grad = (ix, iy, iz, fx, fy, fz) => { const h = h3(wr(ix), wr(iy), wr(iz)); return (h[0] * 2 - 1) * fx + (h[1] * 2 - 1) * fy + (h[2] * 2 - 1) * fz; };
  const lerp = (a, b, t) => a + (b - a) * t;
  function gn(x, y, z) {
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10), w = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
    const a = lerp(lerp(lerp(grad(ix, iy, iz, fx, fy, fz), grad(ix + 1, iy, iz, fx - 1, fy, fz), u), lerp(grad(ix, iy + 1, iz, fx, fy - 1, fz), grad(ix + 1, iy + 1, iz, fx - 1, fy - 1, fz), u), v),
      lerp(lerp(grad(ix, iy, iz + 1, fx, fy, fz - 1), grad(ix + 1, iy, iz + 1, fx - 1, fy, fz - 1), u), lerp(grad(ix, iy + 1, iz + 1, fx, fy - 1, fz - 1), grad(ix + 1, iy + 1, iz + 1, fx - 1, fy - 1, fz - 1), u), v), w);
    return a * 1.25;
  }
  function fbm(x, y, z, oct) { let a = 0.5, s = 0; for (let i = 0; i < oct; i++) { s += a * gn(x, y, z); x = x * 2.03 + 17.3; y = y * 2.03 + 17.3; z = z * 2.03 + 17.3; a *= 0.5; } return s; }
  function ridge(x, y, z, oct) { let a = 0.5, s = 0, w = 1; for (let i = 0; i < oct; i++) { let n = 1 - Math.abs(gn(x, y, z)); n = n * n * w; s += a * n; w = Math.min(1, Math.max(0, n * 1.8)); x = x * 2.05 + 9.1; y = y * 2.05 + 9.1; z = z * 2.05 + 9.1; a *= 0.5; } return s; }
  function facet3(x, y, z, tilt) {
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz; let a = 9, o = 0;
    for (let qz = -1; qz <= 1; qz++) for (let qy = -1; qy <= 1; qy++) for (let qx = -1; qx <= 1; qx++) {
      const r = h3(ix + qx, iy + qy, iz + qz), vx = qx + r[0] - fx, vy = qy + r[1] - fy, vz = qz + r[2] - fz, d = vx * vx + vy * vy + vz * vz;
      if (d < a) { a = d; const hx = h3(ix + qx + 71, iy + qy + 71, iz + qz + 71)[0] - 0.5; const g = h3(ix + qx + 137, iy + qy + 137, iz + qz + 137); o = hx + (vx * (g[0] - 0.5) + vy * (g[1] - 0.5) + vz * (g[2] - 0.5)) * tilt; }
    }
    return o;
  }
  const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  // ── acantilados: copia en JS de WGSL["51-cliff-gen"] ──
  function costa(S, T, avance) {
    const NZ = COAST.nz, NV = COAST.nv, Z0 = COAST.z0, DZ = COAST.dz, FCx = FALL.cx, FCy = FALL.cz, FRx = FALL.rx, FRy = FALL.rz;
    const C0 = STRANDS.slice(0, 3).map(s => s[0]), C1 = STRANDS.slice(3, 6).map(s => s[0]), W0 = STRANDS.slice(0, 3).map(s => s[1]), W1 = STRANDS.slice(3, 6).map(s => s[1]), CZ = CAVES.map(c => c.z);
    const spill = z => { let m = 0; for (let k = 0; k < 3; k++) { const a = Math.abs(z - FCy - C0[k]) / (W0[k] + 0.9), c = Math.abs(z - FCy - C1[k]) / (W1[k] + 0.9); m = Math.max(m, 1 - sstep(0.75, 1.35, a), 1 - sstep(0.75, 1.35, c)); } return m; };
    const baseX = z => { const near = Math.exp(-Math.pow((z - FCy) / 46, 4)); const w = 40 + 15 * gn(z / 74, 3.3, 0) + 8 * gn(z / 27, 9.1, 0); let x = lerp(w, FCx, near); for (const cz of CZ) x = lerp(x, 43, Math.exp(-Math.pow((z - cz) / 44, 4))); return Math.max(x, 33); };
    const PX = new Float64Array(10), PY = new Float64Array(10), LN = new Float64Array(9);
    const prof = (z, s, out) => {
      const x0 = baseX(z), t = (z - FCy) / FRy, e = Math.sqrt(Math.max(0, 1 - t * t)) * FRx + 1.4 * sstep(1.5, 1.0, Math.abs(t));
      const H = 37 + 3 * gn(z / 60, 1.7, 5) * sstep(1.0, 1.8, Math.abs(t)), mid = sstep(4.2, 2.2, Math.abs(z - FCy - 1.5));
      const roof = lerp(H - 6.5, 14.5 - 4 * mid, sstep(1.10, 0.97, Math.abs(t))) - 1.8 * gn(z / 9, 4, 2), n = gn(z / 17, 7, 2);
      const pts = [[x0 - 5, -7], [x0 - 1.6, -0.6], [x0 + 0.9, 1.6], [x0 - 0.6 + n, 6.5], [x0 + 0.9, 19 + 5 * n], [x0 + 0.2, roof], [x0 - e + 1.5 - 1.5 * mid, roof + 1.2], [x0 - e + 0.2 - 1.3 * mid, H - 2.5], [x0 - e + 1.4, H], [x0 + 75, H + 5]];
      for (let i = 0; i < 10; i++) { PX[i] = pts[i][0]; PY[i] = pts[i][1]; }
      let tot = 0; for (let i = 0; i < 9; i++) { LN[i] = Math.min(Math.hypot(PX[i + 1] - PX[i], PY[i + 1] - PY[i]), 34); tot += LN[i]; }
      let d = s * tot; for (let i = 0; i < 9; i++) { if (d <= LN[i] || i === 8) { const k = Math.min(1, Math.max(0, d / LN[i])); out[0] = lerp(PX[i], PX[i + 1], k); out[1] = lerp(PY[i], PY[i + 1], k); return; } d -= LN[i]; }
      out[0] = PX[9]; out[1] = PY[9];
    };
    const q = [0, 0], sp = (i, j, o) => { const z = Z0 + i * DZ; prof(z, Math.min(1, Math.max(0, j / (NV - 1))), q); o[0] = q[0]; o[1] = q[1]; o[2] = z; };
    const nz = Math.floor((NZ - 1) / S) + 1, nv = Math.floor((NV - 1) / T) + 1, tmp = new Float32Array(nz * nv * 4), A = [0, 0, 0], B = [0, 0, 0], p = [0, 0, 0];
    let fila = 0;
    const paso = () => {
      const fin = Math.min(nz, fila + 24);
      for (; fila < fin; fila++) for (let l = 0; l < nv; l++) {
        const i = fila * S, j = Math.min(NV - 1, l * T); sp(i, j, p);
        sp(i + 2, j, A); sp(i - 2, j, B); const ax = A[0] - B[0], ay = A[1] - B[1], az = A[2] - B[2];
        sp(i, j + 2, A); sp(i, j - 2, B); const bx = A[0] - B[0], by = A[1] - B[1], bz = A[2] - B[2];
        let nx = ay * bz - az * by, ny = az * bx - ax * bz, nzv = ax * by - ay * bx; const ln = Math.hypot(nx, ny, nzv) || 1; nx /= ln; ny /= ln; nzv /= ln;
        if (nx > 0 && ny < 0.5) { nx = -nx; ny = -ny; nzv = -nzv; } if (ny < -0.2 && p[1] > 34) { nx = -nx; ny = -ny; nzv = -nzv; }
        const [px, py, pz] = p, top = sstep(33, 38, py) * sstep(0.4, 0.9, ny);
        const wx = px + 1.1 * gn(px / 5, py / 5, pz / 5), wy = py + 1.1 * gn(px / 5 + 9, py / 5 + 9, pz / 5 + 9), wz = pz + 1.1 * gn(px / 5 + 19, py / 5 + 19, pz / 5 + 19);
        let d = 4.6 * (ridge(pz / 25, py / 70, px / 30, 3) - 0.45) + 1.3 * fbm(pz / 9 + 3, py / 15 + 3, px / 9 + 3, 4);
        d += 1.9 * facet3(wz / 7.5, wy / 6.5, wx / 9, 1.3) + 0.72 * facet3(wz / 3.4 + 40, wy / 2.3 + 40, wx / 3.6 + 40, 1.5) + 0.26 * facet3(wz / 1.6 + 90, wy / 1.1 + 90, wx / 1.7 + 90, 1.5);
        const bed = py / 4.3 + 0.7 * fbm(pz / 34, py / 30, 2, 3), hard = h3(Math.floor(bed), 3, 9)[0], bf = bed - Math.floor(bed);
        d += (hard - 0.5) * 1.5 * sstep(0, 0.07, bf) * sstep(1, 0.93, bf) - 0.55 * sstep(0.10, 0, bf);
        const hang = sstep(10, 27, py) * sstep(38, 33, py); d += hang * 0.9 * (ridge(pz / 2.3, py / 15, 1, 3) - 0.45);
        const caves = sstep(0.36, 0.50, gn(pz / 13, py / 8, 21) + 0.10 * gn(px / 1.6, py / 1.6, pz / 1.6)) * sstep(33, 26, py) * sstep(1, 4, py); d -= caves * 3.4;
        const foot = sstep(4.5, 0, py); d += foot * (1.6 * fbm(pz / 5, py / 3, px / 5, 4) + 1.1 * facet3(pz / 2.6 + 7, py / 1.8 + 7, px / 2.6 + 7, 1.2));
        const rho = Math.hypot((px - FCx) / FRx, (pz - FCy) / FRy), inside = 1 - sstep(0.7, 1.05, rho); d *= lerp(1, 0.45, inside);
        const face = sstep(1.35, 1.02, rho) * sstep(9, 15, py); d += face * 1.5 * (ridge(pz / 1.9, py / 13, 5, 4) - 0.5);
        const ch = spill(pz + 0.5 * gn(py / 3, pz / 3, 2)) * sstep(1.6, 1.25, rho) * (px <= FCx + 4 ? 1 : 0); d = lerp(d, -2.6 + 0.35 * d, ch * sstep(8, 13, py));
        d *= lerp(1, 0.16, top); if (ny > 0.5 && py > 34) d -= ch * 1.6 * sstep(14, 2, px - (FCx - FRx));
        const o = (fila * nv + l) * 4; tmp[o] = px + nx * d; tmp[o + 1] = py + ny * d; tmp[o + 2] = pz + nzv * d; tmp[o + 3] = d;
      }
      avance?.(fila / nz);
      return fila >= nz;
    };
    return { nz, nv, tmp, paso };
  }

  // ── shaders ──
  const COMUN = `#version 300 es
precision highp float;
uniform vec3 uCam, uR, uU, uF; uniform vec2 uT; uniform float uTime, uHaze, uRain, uSq;
const vec3 SUN = vec3(${(() => { const el = 9.5 * Math.PI / 180, az = -33 * Math.PI / 180; return [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)].map(x => x.toFixed(4)).join(','); })()});
vec4 proyectar(vec3 p) { vec3 d = p - uCam; float w = dot(uF, d); const float n = 0.06, f = 6000.0; return vec4(dot(uR, d) / uT.x, dot(uU, d) / uT.y, w * (f + n) / (f - n) - 2.0 * f * n / (f - n), w); }
`;
  const CIELO = `
vec3 cielo(vec3 d) {
  float h = clamp(d.y, -0.2, 1.0), s = max(dot(d, SUN), 0.0);
  vec3 zen = mix(vec3(0.20, 0.36, 0.58), vec3(0.34, 0.37, 0.42), uSq), hor = mix(vec3(1.0, 0.74, 0.50), vec3(0.62, 0.60, 0.58), uSq);
  vec3 c = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.55));
  c += vec3(1.0, 0.62, 0.30) * pow(s, 8.0) * 0.55 * (1.0 - uSq) + vec3(1.0, 0.85, 0.6) * pow(s, 900.0) * 6.0 * (1.0 - uSq);
  return c;
}
vec3 niebla(vec3 c, vec3 p) { vec3 d = p - uCam; float k = 1.0 - exp(-length(d) / max(uHaze, 60.0)); return mix(c, cielo(normalize(d)) * vec3(0.95, 0.92, 0.9), clamp(k, 0.0, 1.0)); }
vec3 luz(vec3 alb, vec3 n, float ao) {
  float dif = max(dot(n, SUN), 0.0); vec3 sol = vec3(1.25, 0.95, 0.70) * (1.0 - 0.75 * uSq), amb = vec3(0.36, 0.42, 0.52) * (0.6 + 0.4 * n.y) + vec3(0.28, 0.2, 0.12) * max(-n.y, 0.0);
  return alb * (sol * dif + amb) * ao;
}
float hs(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y), mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
  const VS_SOLIDO = COMUN + `
layout(location=0) in vec4 aP; layout(location=1) in vec4 aN;
uniform vec3 uO, uMX, uMY, uMZ; // modelo: origen y ejes (el jetski); el resto va con identidad
out vec3 vP; out vec3 vN; out vec3 vL; out float vAo; out float vM;
void main() { vec3 p = uO + uMX * aP.x + uMY * aP.y + uMZ * aP.z; vP = p; vL = aP.xyz; vN = normalize(uMX * aN.x + uMY * aN.y + uMZ * aN.z); vAo = aP.w; vM = aN.w; gl_Position = proyectar(p); }`;
  const FS_ROCA = COMUN + CIELO + `
in vec3 vP; in vec3 vN; in vec3 vL; in float vAo; in float vM; out vec4 o;
void main() {
  vec3 n = normalize(vN); float a = vn(vP * 0.35) * 0.6 + vn(vP * 1.3) * 0.4, b = vn(vec3(vP.x * 0.6, vP.y * 0.08, vP.z * 0.6));
  vec3 alb = mix(vec3(0.62, 0.50, 0.38), vec3(0.80, 0.70, 0.56), a); alb = mix(alb, vec3(0.42, 0.36, 0.30), smoothstep(0.55, 0.85, b) * 0.6);
  alb = mix(alb, vec3(0.20, 0.27, 0.12), smoothstep(0.55, 0.8, n.y) * smoothstep(31.0, 35.0, vP.y) * (0.6 + 0.4 * a));
  alb = mix(alb, vec3(0.17, 0.15, 0.13), smoothstep(1.6, 0.2, vP.y));
  vec3 c = luz(alb, n, clamp(vAo, 0.3, 1.0)); o = vec4(niebla(c, vP), 1.0);
}`;
  const FS_COSAS = COMUN + CIELO + `
in vec3 vP; in vec3 vN; in vec3 vL; in float vAo; in float vM; out vec4 o;
void main() {
  vec3 n = normalize(vN); int m = int(vM + 0.5); vec3 alb = vec3(0.7);
  if (m == 1) alb = vec3(0.86, 0.86, 0.84); else if (m == 2) alb = vec3(0.55, 0.40, 0.26); else if (m == 3) alb = vec3(0.80, 0.80, 0.78); else if (m == 4) alb = vec3(0.90, 0.89, 0.86);
  else if (m == 5) alb = vec3(0.10, 0.16, 0.30); else if (m == 6) alb = vec3(0.6, 0.62, 0.64); else if (m == 7) alb = vec3(0.12, 0.25, 0.45); else if (m == 9) alb = vec3(0.75, 0.10, 0.10);
  else if (m >= 10 && m <= 13) { vec3 t[4] = vec3[4](vec3(0.90, 0.86, 0.78), vec3(0.88, 0.80, 0.70), vec3(0.85, 0.85, 0.82), vec3(0.92, 0.84, 0.74)); alb = t[m - 10]; float v = step(0.5, fract(vP.y / 3.1)) * step(0.4, fract(vP.x * 0.35 + vP.z * 0.35)); alb *= 1.0 - 0.35 * v * (1.0 - abs(n.y)); }
  else if (m == 14) alb = vec3(0.5, 0.48, 0.46);
  vec3 c = luz(alb, n, 1.0); o = vec4(niebla(c, vP), 1.0);
}`;
  const FS_JET = COMUN + CIELO + `
in vec3 vP; in vec3 vN; in vec3 vL; in float vAo; in float vM; out vec4 o; uniform vec3 uPiel;
void main() {
  vec3 n = normalize(vN); int mm = int(vM + 0.5); int m = mm % 10; bool bar = mm >= 10; vec3 alb = vec3(0.03); float sp = 0.15;
  if (!bar && m == 0) { float ax = abs(vL.x), e = 0.155 + 0.05 * smoothstep(0.5, 1.6, vL.z); alb = vec3(0.012); alb = mix(alb, vec3(0.62, 0.40, 0.08), step(ax, e)); alb = mix(alb, vec3(0.72, 0.70, 0.64), step(abs(ax - e - 0.028), 0.012)); sp = 0.6; }
  else if (!bar && m == 1) alb = vec3(0.025); else if (!bar && m == 2) alb = vec3(0.01, 0.02, 0.03); else if (!bar && m == 3) { alb = vec3(0.05); sp = 0.9; }
  else if (bar && m == 0) { alb = vec3(0.3, 0.31, 0.32); sp = 0.6; } else if (bar && m == 1) alb = vec3(0.02); else if (bar && (m == 2 || m == 3)) alb = vec3(0.06, 0.06, 0.065);
  else if (bar && m == 5) alb = vec3(0.025); else if (bar && m == 6) { alb = vec3(0.34); sp = 0.7; } else if (bar && m == 7) alb = vec3(0.02, 0.025, 0.035);
  else alb = uPiel;
  vec3 c = luz(alb, n, clamp(vAo, 0.25, 1.0)); vec3 v = normalize(uCam - vP); c += vec3(1.0, 0.85, 0.6) * pow(max(dot(reflect(-SUN, n), v), 0.0), 40.0) * sp * (1.0 - uSq);
  o = vec4(c, 1.0);
}`;
  const VS_MAR = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; out vec3 vP; out vec3 vN;
void main() { vP = aP; vN = aN; gl_Position = proyectar(aP); }`;
  const FS_MAR = COMUN + CIELO + `
in vec3 vP; in vec3 vN; out vec4 o;
void main() {
  vec3 n = normalize(vN), v = normalize(uCam - vP); float fr = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 hondo = mix(vec3(0.02, 0.11, 0.14), vec3(0.05, 0.20, 0.22), smoothstep(0.0, 1.0, vP.y + 0.4));
  vec3 c = mix(hondo + vec3(0.9, 0.6, 0.35) * 0.06 * max(dot(n, SUN), 0.0), cielo(reflect(-v, n)), clamp(fr, 0.0, 1.0));
  c += vec3(1.0, 0.8, 0.55) * pow(max(dot(reflect(-SUN, n), v), 0.0), 220.0) * 3.0 * (1.0 - uSq);
  float esp = smoothstep(0.55, 0.9, vn(vP * 0.6 + vec3(0.0, uTime * 0.2, 0.0))) * smoothstep(0.5, 1.2, vP.y); c = mix(c, vec3(0.9), esp * 0.5);
  o = vec4(niebla(c, vP), 1.0);
}`;
  const VS_PANTALLA = `#version 300 es
out vec2 vU; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vU = p; gl_Position = vec4(p * 2.0 - 1.0, 0.999, 1.0); }`;
  const FS_CIELO = COMUN + CIELO + `
in vec2 vU; out vec4 o;
void main() { vec2 q = vU * 2.0 - 1.0; vec3 d = normalize(uF + uR * q.x * uT.x + uU * q.y * uT.y);
  vec3 c = cielo(d); float az = atan(d.x, d.z), mt = 0.012 + 0.03 * (0.5 + 0.5 * sin(az * 5.0 + 1.0)) * (0.6 + 0.4 * sin(az * 13.0)) ; if (d.x < -0.1 && d.y < mt && d.y > -0.02) c = mix(c, vec3(0.42, 0.40, 0.48), 0.75);
  o = vec4(c, 1.0); }`;
  const FS_VELO = `#version 300 es
precision mediump float; in vec2 vU; out vec4 o; uniform vec4 uC; void main() { o = uC; }`;
  const VS_CASCADA = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec2 aU; out vec3 vP; out vec2 vU; void main() { vP = aP; vU = aU; gl_Position = proyectar(aP); }`;
  const FS_CASCADA = COMUN + CIELO + `
in vec3 vP; in vec2 vU; out vec4 o;
void main() { float s = vn(vec3(vU.x * 9.0, vU.y * 2.5 + uTime * 3.2, 0.0)) * 0.6 + vn(vec3(vU.x * 23.0, vU.y * 6.0 + uTime * 5.0, 3.0)) * 0.4;
  float a = smoothstep(0.25, 0.7, s) * (1.0 - pow(abs(vU.x * 2.0 - 1.0), 3.0)) * 0.85; vec3 c = mix(vec3(0.75, 0.80, 0.82), vec3(1.0, 0.96, 0.9), s);
  o = vec4(niebla(c, vP), a); }`;
  const VS_GOTAS = COMUN + `
layout(location=0) in vec4 aP; layout(location=1) in vec4 aV; uniform float uH; out float vA;
void main() { gl_Position = proyectar(aP.xyz); float w = max(gl_Position.w, 0.05); gl_PointSize = clamp(aP.w * (aV.w < 0.0 ? 2.2 : 1.0) * uH / (w * uT.y), 1.0, 90.0); vA = abs(aV.w); }`;
  const FS_GOTAS = `#version 300 es
precision mediump float; in float vA; out vec4 o; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; o = vec4(vec3(0.93, 0.95, 0.96), vA * (1.0 - r) * 0.8); }`;

  class RendererGL {
    constructor(cv) { this.cv = cv; }
    async init(_g, _h0) {
      const gl = this.gl = this.cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
      if (!gl) { this.fail = 'noGpu'; return; }
      this.K ??= QUALITY[QUALITY.length - 1];
      const wait = document.querySelector('#wait'), base = wait?.textContent || '';
      const avisar = k => { if (wait) wait.textContent = `${base} ${Math.round(k * 100)}%`; };
      // costa: filas cada 3 y columnas cada 2 del original (menos detalle, misma forma); de a pedazos para no congelar
      const C = costa(3, 2, avisar); while (!C.paso()) await new Promise(r => setTimeout(r));
      this.armarCosta(C);
      this.solid = new Solid(distanceMap(this.shore), this.shore);
      const shapes = await this.shapes;
      const prog = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); p.u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); p.u[a.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, a.name); } return p; };
      this.P = { roca: prog(VS_SOLIDO, FS_ROCA), cosas: prog(VS_SOLIDO, FS_COSAS), jet: prog(VS_SOLIDO, FS_JET), mar: prog(VS_MAR, FS_MAR), cielo: prog(VS_PANTALLA, FS_CIELO), velo: prog(VS_PANTALLA, FS_VELO), cascada: prog(VS_CASCADA, FS_CASCADA), gotas: prog(VS_GOTAS, FS_GOTAS) };
      const vao = (attrs, idx) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); attrs.forEach(([data, size, stride, off, loc, buf]) => { if (!buf) { buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); } else gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off); }); if (idx) { const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } gl.bindVertexArray(null); return v; };
      // costa (posición+ao, normal+d) en pedazos de 64 filas para dibujar solo lo cercano
      this.vCosta = vao([[this.cP, 4, 16, 0, 0], [this.cN, 4, 16, 0, 1]], this.cI);
      const rk = shapes.rock; this.vRoca = vao([[rk.P, 4, 16, 0, 0], [rk.N, 4, 16, 0, 1]], rk.I); this.rocas = rk.parts;
      const pm = propMesh(z => this.lip[clamp(Math.round((z - COAST.z0) / COAST.dz), 0, COAST.nz - 1)]);
      const pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, pm.v, gl.STATIC_DRAW);
      // props: xyz, m, normal, quién → aP = (xyz, m) y aN = (normal, m): se arma un búfer con el material en las dos
      const pv = new Float32Array(pm.v.length); for (let i = 0; i < pm.v.length; i += 8) { pv.set([pm.v[i], pm.v[i + 1], pm.v[i + 2], 1, pm.v[i + 4], pm.v[i + 5], pm.v[i + 6], pm.v[i + 3]], i); }
      this.vCosas = vao([[pv, 4, 32, 0, 0], [null, 4, 32, 16, 1, (() => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, pv, gl.STATIC_DRAW); return b; })()]], pm.i); this.nCosas = pm.i.length;
      const cm = shapes.craft; this.vJet = vao([[cm.v, 4, 32, 0, 0], [null, 4, 32, 16, 1, (() => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, cm.v, gl.STATIC_DRAW); return b; })()]], cm.i); this.nJet = cm.i.length;
      this.armarMar(); this.armarCascada();
      this.gB = gl.createBuffer(); this.vGotas = gl.createVertexArray(); gl.bindVertexArray(this.vGotas); gl.bindBuffer(gl.ARRAY_BUFFER, this.gB); gl.bufferData(gl.ARRAY_BUFFER, 3000 * 32, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16); gl.bindVertexArray(null);
      this.vVacio = gl.createVertexArray();
      const pl = window.TS_LOOK?.piel ?? [0.435, 0.31, 0.23]; this.piel = pl.map(x => Math.min(1, Math.pow(+x, 1 / 2.2) * 0.9)); // la piel del surf es lineal; acá se dibuja en sRGB
      if (wait) wait.textContent = base;
    }
    armarCosta(C) {
      const { nz, nv, tmp } = C, NZ = COAST.nz, S = 3, at = (i, j, k) => tmp[(Math.min(nz - 1, Math.max(0, i)) * nv + Math.min(nv - 1, Math.max(0, j))) * 4 + k];
      const P = new Float32Array(nz * nv * 4), N = new Float32Array(nz * nv * 4);
      for (let i = 0; i < nz; i++) for (let j = 0; j < nv; j++) {
        const ax = at(i + 1, j, 0) - at(i - 1, j, 0), ay = at(i + 1, j, 1) - at(i - 1, j, 1), az = at(i + 1, j, 2) - at(i - 1, j, 2), bx = at(i, j + 1, 0) - at(i, j - 1, 0), by = at(i, j + 1, 1) - at(i, j - 1, 1), bz = at(i, j + 1, 2) - at(i, j - 1, 2);
        let nx = ay * bz - az * by, ny = az * bx - ax * bz, nn = ax * by - ay * bx; const l = Math.hypot(nx, ny, nn) || 1; const o = (i * nv + j) * 4, d = tmp[o + 3];
        P[o] = tmp[o]; P[o + 1] = tmp[o + 1]; P[o + 2] = tmp[o + 2]; P[o + 3] = Math.min(1, Math.max(0.35, 0.78 + d * 0.09)); N[o] = nx / l; N[o + 1] = ny / l; N[o + 2] = nn / l; N[o + 3] = 0;
      }
      // borde del agua y borde de arriba, por fila del original (se interpola entre las filas calculadas)
      const shoreD = new Float32Array(nz), lipD = new Float32Array(nz);
      for (let i = 0; i < nz; i++) { let m = 1e9, t = 1e9; for (let j = 0; j < nv; j++) { const o = (i * nv + j) * 4, y = P[o + 1]; if (y > -0.7 && y < 2.2) m = Math.min(m, P[o]); if (j >= nv >> 2 && y > 33 && P[o] < t) t = P[o]; } shoreD[i] = m > 1e8 ? (i ? shoreD[i - 1] : 40) : m; lipD[i] = t > 1e8 ? 45 : t; }
      this.shore = new Float32Array(NZ); this.lip = new Float32Array(NZ);
      for (let i = 0; i < NZ; i++) { const u = i / S, a = Math.min(nz - 1, Math.floor(u)), b = Math.min(nz - 1, a + 1), k = u - a; this.shore[i] = lerp(shoreD[a], shoreD[b], k); this.lip[i] = lerp(lipD[a], lipD[b], k); }
      const I = []; for (let i = 0; i < nz - 1; i++) for (let j = 0; j < nv - 1; j++) { const p = i * nv + j, q = p + nv; I.push(p, q, q + 1, p, q + 1, p + 1); }
      this.cP = P; this.cN = N; this.cI = new Uint32Array(I); this.cNV = nv; this.cNZ = nz; this.cFilaZ = i => COAST.z0 + i * S * COAST.dz;
    }
    // mar: malla polar alrededor de la cámara; alto y normal del mismo océano que usa la física
    armarMar() {
      const gl = this.gl, A = 72, Rn = 58; this.mA = A; this.mR = Rn; this.mRad = Array.from({ length: Rn }, (_, k) => k === Rn - 1 ? 5000 : 0.5 * Math.exp(k * 0.13));
      this.mV = new Float32Array(A * Rn * 6); this.mB = gl.createBuffer(); const I = [];
      for (let r = 0; r < Rn - 1; r++) for (let a = 0; a < A; a++) { const b = (a + 1) % A, p = r * A + a, q = r * A + b, s = (r + 1) * A + a, t = (r + 1) * A + b; I.push(p, s, t, p, t, q); }
      this.vMar = gl.createVertexArray(); gl.bindVertexArray(this.vMar); gl.bindBuffer(gl.ARRAY_BUFFER, this.mB); gl.bufferData(gl.ARRAY_BUFFER, this.mV, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW); gl.bindVertexArray(null); this.mN = I.length;
    }
    mar(cx, cz) {
      const o = this.ocean, A = this.mA, Rn = this.mR, V6 = this.mV, H = new Float32Array(A * Rn);
      for (let r = 0; r < Rn; r++) { const rad = this.mRad[r], near = rad < 140; for (let a = 0; a < A; a++) { const an = a / A * 6.283185, x = cx + Math.cos(an) * rad, z = cz + Math.sin(an) * rad, k = r * A + a; H[k] = near && o ? o.height(x, z, 1) * (1 - sstep(70, 140, rad)) : 0; const q = k * 6; V6[q] = x; V6[q + 1] = H[k]; V6[q + 2] = z; } }
      for (let r = 0; r < Rn; r++) for (let a = 0; a < A; a++) {
        const k = r * A + a, q = k * 6; if (this.mRad[r] >= 140) { V6[q + 3] = 0; V6[q + 4] = 1; V6[q + 5] = 0; continue; }
        const ka = r * A + (a + 1) % A, kr = Math.min(Rn - 1, r + 1) * A + a, kb = r * A + (a + A - 1) % A, ki = Math.max(0, r - 1) * A + a;
        const tx = V6[ka * 6] - V6[kb * 6], ty = H[ka] - H[kb], tz = V6[ka * 6 + 2] - V6[kb * 6 + 2], ux = V6[kr * 6] - V6[ki * 6], uy = H[kr] - H[ki], uz = V6[kr * 6 + 2] - V6[ki * 6 + 2];
        let nx = ty * uz - tz * uy, ny = tz * ux - tx * uz, nz = tx * uy - ty * ux; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; } const l = Math.hypot(nx, ny, nz) || 1; V6[q + 3] = nx / l; V6[q + 4] = ny / l; V6[q + 5] = nz / l;
      }
      const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.mB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, V6);
    }
    // la cascada: una cortina por cada chorro del original, contra la pared de la caleta
    armarCascada() {
      const gl = this.gl, v = [], I = [];
      for (const [c, w, s] of STRANDS) {
        const ancho = w + s * 0.6, n = 8, b = v.length / 5;
        for (let i = 0; i <= n; i++) {
          const dz = c - ancho + 2 * ancho * i / n, t = Math.min(0.98, Math.abs(dz) / (FALL.rz * 1.07)), x = FALL.cx - FALL.rx * 1.07 * Math.sqrt(1 - t * t) + 1.2;
          v.push(x, 37.5, FALL.cz + dz, i / n, 0, x - 2.5, -0.5, FALL.cz + dz, i / n, 1);
        }
        for (let i = 0; i < n; i++) { const p = b + i * 2; I.push(p, p + 1, p + 3, p, p + 3, p + 2); }
      }
      const d = new Float32Array(v); this.vCascada = gl.createVertexArray(); gl.bindVertexArray(this.vCascada); const bb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bb); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW); gl.bindVertexArray(null); this.nCascada = I.length;
    }
    resize(w, h) { if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.cv.width = w; this.cv.height = h; }
    frame(s) {
      const gl = this.gl, cam = s.cam; if (!gl || !cam) return; const w = this.w || this.cv.width, h = this.h || this.cv.height, asp = w / h, ty = Math.max(Math.tan(cam.fov / 2), 0.56 / asp), tx = ty * asp;
      gl.viewport(0, 0, w, h); gl.clearColor(0.6, 0.6, 0.6, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const wx = s.wx || [0, 0, 1500, 0], sq = Math.min(1, wx[0]), comun = p => { gl.useProgram(p); const u = p.u; u.uCam && gl.uniform3fv(u.uCam, cam.p); u.uR && gl.uniform3fv(u.uR, cam.R); u.uU && gl.uniform3fv(u.uU, cam.U); u.uF && gl.uniform3fv(u.uF, cam.F); u.uT && gl.uniform2f(u.uT, tx, ty); u.uTime && gl.uniform1f(u.uTime, s.t || 0); u.uHaze && gl.uniform1f(u.uHaze, wx[2] * 0.9); u.uSq && gl.uniform1f(u.uSq, sq * 0.85); return u; };
      const ident = u => { gl.uniform3f(u.uO, 0, 0, 0); gl.uniform3f(u.uMX, 1, 0, 0); gl.uniform3f(u.uMY, 0, 1, 0); gl.uniform3f(u.uMZ, 0, 0, 1); };
      // cielo
      gl.disable(gl.DEPTH_TEST); gl.depthMask(false); comun(this.P.cielo); gl.bindVertexArray(this.vVacio); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.disable(gl.CULL_FACE);
      // costa: solo los pedazos cerca de la cámara
      let u = comun(this.P.roca); ident(u); gl.bindVertexArray(this.vCosta);
      const nv = this.cNV, filas = this.cNZ, CH = 48, cz = cam.p[2];
      for (let i0 = 0; i0 < filas - 1; i0 += CH) { const z0 = this.cFilaZ(i0), z1 = this.cFilaZ(Math.min(filas - 1, i0 + CH)); if (z1 < cz - 260 || z0 > cz + 1100) continue; const n = Math.min(CH, filas - 1 - i0); gl.drawElements(gl.TRIANGLES, n * (nv - 1) * 6, gl.UNSIGNED_INT, i0 * (nv - 1) * 6 * 4); }
      gl.bindVertexArray(this.vRoca); for (const q of this.rocas) if (Math.abs(q.z - cz) < 900 + q.r) gl.drawElements(gl.TRIANGLES, q.count, gl.UNSIGNED_INT, q.first * 4);
      u = comun(this.P.cosas); ident(u); gl.bindVertexArray(this.vCosas); gl.drawElements(gl.TRIANGLES, this.nCosas, gl.UNSIGNED_INT, 0);
      // mar
      this.mar(cam.p[0], cam.p[2]); comun(this.P.mar); gl.bindVertexArray(this.vMar); gl.drawElements(gl.TRIANGLES, this.mN, gl.UNSIGNED_SHORT, 0);
      // jetski y manos (o la cola, si te volaste)
      const c = s.craft; if (c) { u = comun(this.P.jet); gl.uniform3fv(u.uO, c.p); gl.uniform3fv(u.uMX, c.R); gl.uniform3fv(u.uMY, c.U); gl.uniform3fv(u.uMZ, c.F); gl.uniform3fv(u.uPiel, this.piel); gl.bindVertexArray(this.vJet); gl.drawElements(gl.TRIANGLES, this.nJet, gl.UNSIGNED_INT, 0); }
      // transparentes: cascada y espuma
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      if (Math.abs(cz - FALL.cz) < 900) { comun(this.P.cascada); gl.bindVertexArray(this.vCascada); gl.drawElements(gl.TRIANGLES, this.nCascada, gl.UNSIGNED_SHORT, 0); }
      const n = Math.min(3000, s.nSp | 0); if (n > 0 && s.sp) { u = comun(this.P.gotas); gl.uniform1f(u.uH, h * 0.5); gl.bindBuffer(gl.ARRAY_BUFFER, this.gB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, s.sp.subarray(0, n * 8)); gl.bindVertexArray(this.vGotas); gl.drawArrays(gl.POINTS, 0, n); }
      // velos de pantalla: cueva (oscuro), cortina de la cascada (blanco), debajo del agua (verde azulado), lluvia
      const velo = (r, g2, b, a) => { if (a < 0.01) return; gl.disable(gl.DEPTH_TEST); u = comun(this.P.velo); gl.uniform4f(u.uC, r, g2, b, Math.min(1, a)); gl.bindVertexArray(this.vVacio); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      velo(0.02, 0.03, 0.04, (s.inside || 0) * 0.55); velo(0.85, 0.9, 0.92, (s.sheet || 0) * 0.45); velo(0.04, 0.22, 0.26, (s.under || 0) * 0.75); velo(0.35, 0.38, 0.42, wx[1] * 0.25);
      gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null);
    }
  }
  window.RendererGL = RendererGL;
})();
