import { compromiso } from "../preguntas.js";
import { useVisible } from "../hooks.js";

// Cada trazo se dibuja solo al aparecer la tarjeta (pathLength="1" iguala el largo de todos)
const dibujos = [
  ["M14.5 6.5a4.5 4.5 0 0 0-5.9 5.7L3 17.8 6.2 21l5.6-5.6a4.5 4.5 0 0 0 5.7-5.9l-2.8 2.8-2.6-.7-.7-2.6z"],
  ["M15.5 13.5a5 5 0 1 0-4.6-3L3 18.4V21h3.5v-2.5H9V16h2l1.7-1.7a5 5 0 0 0 2.8-.8z", "M16.2 7.8h.01"],
  ["M4 5h16v11H11l-5 4v-4H4z", "M8 9h8M8 12.5h5"],
];
const firma = [
  "M10 62C25 45 38 20 46 12c1 18 1 36 4 50",
  "M22 43c12-4 24-4 34-2",
  "M57 57c11-16 21-43 14-45-7-1-9 36-3 48 3 5 10-2 14-8",
  "M104 42c-8-6-20 2-19 13 1 11 14 7 19-11-1 10 0 20 8 14 6-6 8-14 11-16 1 8-1 16-2 20 5-14 13-22 18-19 5 4-3 19 6 18 11-2 25-17 45-21",
  "M28 74c50-7 100-5 152-12",
];

function alumbrar(e) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Compromiso() {
  const { ref, visible, visto } = useVisible({ margen: "0px 0px -20% 0px" });
  return (
    <aside className={visto ? "promesa ya" : "promesa"} ref={ref} data-activo={visible} onPointerMove={alumbrar}>
      <span className="p-borde" aria-hidden="true"><i /></span>
      <div className="p-hoja">
        <span className="p-aros" aria-hidden="true"><i /><i /><i /></span>
        <span className="p-luz" aria-hidden="true" />
        <h3>Mi compromiso con vos</h3>
        <ul>
          {compromiso.map(([t, d], i) => (
            <li key={t} style={{ "--i": i }}>
              <span className="p-icono" aria-hidden="true">
                <svg viewBox="0 0 24 24">{dibujos[i % dibujos.length].map((p) => <path key={p} d={p} pathLength="1" />)}</svg>
              </span>
              <span><b>{t}</b>{d}</span>
            </li>
          ))}
        </ul>
        <div className="p-pie" aria-hidden="true">
          <svg className="p-firma" viewBox="0 0 200 80">{firma.map((p, i) => <path key={p} d={p} pathLength="1" style={{ "--i": i }} />)}</svg>
          <svg className="p-sello" viewBox="0 0 100 100">
            <defs><path id="vuelta-sello" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
            <circle cx="50" cy="50" r="48" /><circle cx="50" cy="50" r="27" />
            <g><text><textPath href="#vuelta-sello" textLength="222">PALABRA DE ALANDEV · FIRMADO · </textPath></text></g>
            <path d="m38 51 8 8 16-18" pathLength="1" />
          </svg>
        </div>
      </div>
    </aside>
  );
}
