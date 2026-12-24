import { useEffect, useState } from "react";
import { sinMovimiento } from "../hooks.js";

// El nombre escrito como en distintos pedazos de código
const formas = ["<AlanDev/>", "AlanDev();", "{AlanDev}", "#AlanDev", "[AlanDev]", "//AlanDev"];
const ruido = "01<>/{}[]=+*#$;:&%?";
const PASOS = 16;

export default function Logo() {
  const [forma, setForma] = useState(0);
  const [paso, setPaso] = useState(0);
  const [mezcla, setMezcla] = useState("");

  // Descifra letra por letra, espera y pasa a la forma siguiente
  useEffect(() => {
    if (sinMovimiento()) return;
    const termino = paso >= PASOS;
    const id = setTimeout(() => {
      if (termino) {
        if (document.hidden) return setPaso(PASOS + 1 + (paso % 2));
        setForma((f) => (f + 1) % formas.length);
        setPaso(0);
      } else {
        setPaso(paso + 1);
      }
      setMezcla(Array.from({ length: 10 }, () => ruido[Math.floor(Math.random() * ruido.length)]).join(""));
    }, termino ? 3200 : 48);
    return () => clearTimeout(id);
  }, [paso, forma]);

  const texto = formas[forma];
  const inicio = texto.indexOf("AlanDev");
  const fijas = sinMovimiento() ? texto.length : Math.floor((paso / PASOS) * texto.length);

  return (
    <a className="marca" href="#inicio" aria-label="AlanDev, ir al inicio" onPointerEnter={() => paso >= PASOS && setPaso(0)}>
      <span aria-hidden="true">
        {[...texto].map((letra, i) => {
          const n = i - inicio;
          const clase = n < 0 || n > 6 ? "signo" : n > 3 ? "dev" : "";
          return i < fijas
            ? <span key={i} className={clase}>{letra}</span>
            : <span key={i} className="signo ruido">{mezcla[i] ?? " "}</span>;
        })}
        <b className="cursor" />
      </span>
    </a>
  );
}
