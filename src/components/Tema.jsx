import { flushSync } from "react-dom";
import { useState } from "react";
import { sinMovimiento } from "../hooks.js";

export default function Tema() {
  const [tema, setTema] = useState(document.documentElement.dataset.tema);
  const claro = tema === "claro";

  function cambiar(e) {
    const nuevo = claro ? "oscuro" : "claro";
    const aplicar = () => {
      document.documentElement.dataset.tema = nuevo;
      document.querySelector('meta[name="theme-color"]').content = nuevo === "claro" ? "#ffffff" : "#000000";
      try { localStorage.setItem("tema", nuevo); } catch { /* navegación privada */ }
      flushSync(() => setTema(nuevo));
    };
    if (!document.startViewTransition || sinMovimiento()) return aplicar();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(aplicar).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {});
  }

  return (
    <button className="tema" type="button" role="switch" aria-checked={claro} aria-label="Modo claro" onClick={cambiar}>
      <span>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          {claro
            ? <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="currentColor" />}
        </svg>
      </span>
    </button>
  );
}
