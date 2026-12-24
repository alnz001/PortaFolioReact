// Reglas del juego, separadas del dibujo para poder probarlas.
export const SUELO = 290;
export const BUS = { x: 60, w: 132, h: 62 };
const GRAVEDAD = 2100, SALTO = -780;
const piezas = ["</>", "{ }", "( )", "01", "#"];

export const crear = () => ({ y: 0, vy: 0, vel: 330, dist: 0, extra: 0, bugs: [], piezas: [], falta: 1.4, fin: false, brillo: 0 });
export const puntos = (e) => Math.floor(e.dist / 40) + e.extra;
export function saltar(e) {
  if (e.y === 0) e.vy = SALTO;
}

export function avanzar(e, dt, ancho, azar = Math.random) {
  if (e.fin) return;
  e.vel = Math.min(330 + e.dist / 55, 720);
  const paso = e.vel * dt;
  e.dist += paso;
  e.brillo = Math.max(0, e.brillo - dt);
  if (e.vy || e.y) {
    e.vy += GRAVEDAD * dt;
    e.y += e.vy * dt;
    if (e.y >= 0) { e.y = 0; e.vy = 0; }
  }
  e.falta -= dt;
  if (e.falta <= 0) {
    const h = 34 + Math.floor(azar() * 14);
    e.bugs.push({ x: ancho + 20, w: 44, h });
    if (azar() < 0.65) e.piezas.push({ x: ancho + 34 + (azar() < 0.5 ? 0 : e.vel * 0.45), y: 118 + azar() * 60, t: piezas[Math.floor(azar() * piezas.length)] });
    e.falta = 1.05 + azar() * 1.1;
  }
  for (const o of [...e.bugs, ...e.piezas]) o.x -= paso;
  e.bugs = e.bugs.filter((b) => b.x > -60);
  const izq = BUS.x + 12, der = BUS.x + BUS.w - 12, abajo = SUELO + e.y - 6, arriba = SUELO + e.y - BUS.h;
  if (e.bugs.some((b) => b.x + 8 < der && b.x + b.w - 8 > izq && SUELO - b.h + 8 < abajo)) e.fin = true;
  e.piezas = e.piezas.filter((p) => {
    if (p.x < der + 14 && p.x + 34 > izq && p.y + 14 > arriba && p.y - 14 < abajo) { e.extra += 10; e.brillo = 0.25; return false; }
    return p.x > -60;
  });
}
