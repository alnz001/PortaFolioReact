import { useEffect, useRef, useState } from "react";
import { BUS, SUELO, avanzar, crear, puntos, saltar } from "../juego.js";

const ALTO = 360;
const caja = (c, x, y, w, h, r, color) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const bola = (c, x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const leerRecord = () => { try { return Number(localStorage.getItem("record")) || 0; } catch { return 0; } };

function dibujar(c, e, W, col) {
  c.fillStyle = col.cielo;
  c.fillRect(0, 0, W, ALTO);
  for (const [k, color, base] of [[0.12, col.lejos, 150], [0.3, col.cerca, 90]]) {
    const corre = (e.dist * k) % 640;
    for (let i = -1; i < W / 80 + 8; i++) {
      const alto = base + (((i + 8) % 8) * 47) % 90;
      caja(c, i * 80 - corre, SUELO - alto, 64, alto, 0, color);
    }
  }
  c.fillStyle = col.calle;
  c.fillRect(0, SUELO, W, ALTO - SUELO);
  for (let x = -(e.dist % 90); x < W; x += 90) caja(c, x, SUELO + 34, 46, 5, 2, col.raya);

  c.font = '800 24px "JetBrains Mono Variable", monospace';
  c.textAlign = "center";
  for (const p of e.piezas) {
    caja(c, p.x - 14, p.y - 19, 62, 38, 10, col.azul);
    c.fillStyle = "#fff";
    c.fillText(p.t, p.x + 17, p.y + 8);
  }
  for (const b of e.bugs) {
    const cx = b.x + b.w / 2, top = SUELO - b.h, pata = Math.sin(e.dist / 14) * 4;
    c.strokeStyle = col.bug;
    c.lineWidth = 3;
    for (const [k, s] of [[-13, 1], [0, -1], [13, 1]]) {
      c.beginPath(); c.moveTo(cx + k, SUELO - 12); c.lineTo(cx + k + pata * s, SUELO); c.stroke();
    }
    c.fillStyle = col.bug;
    c.beginPath(); c.ellipse(cx, SUELO - b.h / 2 - 3, b.w / 2, b.h / 2 - 2, 0, 0, 7); c.fill();
    bola(c, cx - 14, top + b.h * 0.45, 8, col.fondoBug);
    bola(c, cx - 16, top + b.h * 0.45, 3.500, col.bug);
    bola(c, cx + 5, top + b.h * 0.35, 4, col.fondoBug);
    bola(c, cx + 13, top + b.h * 0.6, 3, col.fondoBug);
  }
  const y = SUELO + e.y - BUS.h, x = BUS.x;
  c.save();
  c.translate(x + BUS.w / 2, y + BUS.h / 2);
  c.rotate(Math.max(-0.16, Math.min(0.16, e.vy / 4500)));
  c.translate(-BUS.w / 2, -BUS.h / 2);
  if (e.brillo) caja(c, -6, -6, BUS.w + 12, BUS.h + 6, 16, "#fff");
  caja(c, 0, 0, BUS.w, BUS.h - 9, [10, 22, 6, 6], col.azul);
  caja(c, 0, 0, BUS.w - 5, 13, [10, 20, 0, 0], "#fff");
  for (let i = 0; i < 4; i++) caja(c, 8 + i * 30, 18, 24, 16, 4, "#bcd3ff");
  caja(c, 0, 39, BUS.w, 4, 0, "#fff");
  caja(c, BUS.w - 7, 41, 7, 8, 3, "#fff");
  for (const rx of [28, 102]) {
    bola(c, rx, BUS.h - 11, 12, "#05070f");
    bola(c, rx, BUS.h - 11, 6, "#dfe8ff");
    c.strokeStyle = "#2a62f5"; c.lineWidth = 2.500;
    const g = e.dist / 12;
    c.beginPath(); c.moveTo(rx - Math.cos(g) * 6, BUS.h - 11 - Math.sin(g) * 6); c.lineTo(rx + Math.cos(g) * 6, BUS.h - 11 + Math.sin(g) * 6); c.stroke();
  }
  c.restore();
}

export default function Juego({ cerrar }) {
  const dialogo = useRef(null);
  const lienzo = useRef(null);
  const juego = useRef(null);
  const [fase, setFase] = useState("listo"); // listo, jugando, fin
  const [tantos, setTantos] = useState(0);
  const [record, setRecord] = useState(leerRecord);

  useEffect(() => {
    const d = dialogo.current;
    d.showModal();
    return () => d.close();
  }, []);

  useEffect(() => {
    const cv = lienzo.current, c = cv.getContext("2d");
    const W = cv.clientWidth < 560 ? 470 : 800;
    const k = Math.min(devicePixelRatio || 1, 2) * (cv.clientWidth / W);
    cv.width = W * k;
    cv.height = ALTO * k;
    c.setTransform(k, 0, 0, k, 0, 0);
    const claro = document.documentElement.dataset.tema === "claro";
    const col = claro
      ? { cielo: "#edf3ff", lejos: "#dbe6ff", cerca: "#b4caff", calle: "#0b1b4d", raya: "#7da6ff", azul: "#1d53e6", bug: "#050b1f", fondoBug: "#fff" }
      : { cielo: "#000", lejos: "#0a1740", cerca: "#10296f", calle: "#0b1531", raya: "#3a5cb8", azul: "#2a62f5", bug: "#fff", fondoBug: "#123aa8" };
    const e = fase === "fin" ? juego.current : crear();
    juego.current = e;
    dibujar(c, e, W, col);
    if (fase !== "jugando") return;
    let id, antes, vistos = 0;
    const cuadro = (t) => {
      // Si la pestaña quedó oculta, sigue desde donde estaba en vez de saltar
      const dt = Math.min((t - (antes ?? t)) / 1000, 0.034);
      antes = t;
      avanzar(e, dt, W);
      dibujar(c, e, W, col);
      const p = puntos(e);
      if (p !== vistos) { vistos = p; setTantos(p); }
      if (e.fin) {
        if (p > leerRecord()) { try { localStorage.setItem("record", p); } catch { /* navegación privada */ } }
        setRecord((r) => Math.max(r, p));
        setFase("fin");
      } else id = requestAnimationFrame(cuadro);
    };
    id = requestAnimationFrame(cuadro);
    return () => cancelAnimationFrame(id);
  }, [fase]);

  const finDe = useRef(0);
  useEffect(() => { if (fase === "fin") finDe.current = performance.now(); }, [fase]);
  function accion() {
    if (fase === "jugando") return saltar(juego.current);
    if (fase === "fin" && performance.now() - finDe.current < 450) return; // evita reiniciar sin querer
    setTantos(0);
    setFase("jugando");
  }
  function tecla(e) {
    if (!["Space", "ArrowUp", "Enter"].includes(e.code) || e.target.closest(".cerrar")) return;
    e.preventDefault();
    if (!e.repeat) accion();
  }

  return (
    <dialog className="juego" ref={dialogo} onClose={cerrar} onKeyDown={tecla} aria-label="Juego: esquivá los bugs">
      <div className="tablero">
        <output><span>PUNTOS {tantos}</span><span>RECORD {record}</span></output>
        <button className="cerrar" type="button" aria-label="Cerrar el juego" onClick={() => dialogo.current.close()}>
          <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="parabrisas" onPointerDown={accion}>
        <canvas ref={lienzo} style={{ aspectRatio: innerWidth < 600 ? "470 / 360" : "800 / 360" }} />
        {fase !== "jugando" && (
          <div className="cartelito">
            <h3>{fase === "listo" ? "Esquivá los bugs" : `Te frenó un bug en la línea ${tantos}`}</h3>
            <p>{fase === "listo" ? "Saltá los bichos y juntá código: cada pieza suma 10." : tantos >= record && tantos > 0 ? "Es tu mejor viaje." : "Dale, otra vuelta."}</p>
            <button className="boton" type="button" onClick={(e) => e.detail === 0 && accion()}>{fase === "listo" ? "Arrancar" : "Jugar de nuevo"}</button>
          </div>
        )}
      </div>
      <div className="trompa"><p>Tocá la pantalla o apretá espacio para saltar</p></div>
    </dialog>
  );
}
