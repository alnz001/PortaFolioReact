import Titulo from "./Titulo.jsx";
import Compromiso from "./Compromiso.jsx";
import { etapas, preguntas } from "../preguntas.js";
import { useVisible } from "../hooks.js";

// Un dibujo por pregunta, según el nombre que lleva en src/preguntas.js
const dibujos = {
  reloj: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2",
  ojo: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  mundo: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
  cambios: "M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5",
  escudo: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  lugar: "M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  idea: "M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0c-.6.5-.9 1.2-.9 3H9.4c0-1.8-.3-2.5-.9-3z",
};

export default function Preguntas() {
  const { ref, visto } = useVisible({ margen: "0px 0px -20% 0px" });
  const { ref: lista, visible, visto: listo } = useVisible({ margen: "0px 0px -15% 0px" });
  return (
    <section className="franja" id="preguntas">
      <div className="ancho">
        <Titulo>Así trabajo con vos</Titulo>
        <ol className={visto ? "etapas ya" : "etapas"} ref={ref}>
          {etapas.map(([t, d], i) => <li key={t} style={{ "--i": i }}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
        <div className="dudas">
          <Compromiso />
          <div className={listo ? "consultas ya" : "consultas"} ref={lista} data-activo={visible}>
            <div className="c-titulo">
              <h3>Preguntas frecuentes</h3>
              <span className="c-signos" aria-hidden="true"><i>?</i><i>¿</i><i>?</i></span>
            </div>
            {preguntas.map(([dibujo, p, r], i) => (
              <details key={p} name="preguntas" open={i === 0} style={{ "--i": i }}>
                <summary>
                  <span className="c-icono" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={dibujos[dibujo]} pathLength="1" /></svg></span>
                  {p}
                </summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
