import { useEffect, useState } from "react";
import Marca from "./Marca.jsx";
import { useRevision } from "../hooks.js";
import { LIMITES, esMail as mailBien } from "../validar.js";

const esMail = (t) => /[a-z@_%]/i.test(t);
const mailValido = (t) => mailBien(t.trim());

export default function Contacto({ id = "p-contacto", valor, cambiar, limpiar }) {
  const [tel, setTel] = useState(null);
  const [pais, setPais] = useState("AR");
  useEffect(() => {
    let vivo = true;
    import("../telefono.js").then((m) => {
      if (!vivo) return;
      setTel(m);
      setPais(m.paisInicial());
    }).catch(() => {});
    return () => { vivo = false; };
  }, []);

  const modo = !valor.trim() ? "vacio" : esMail(valor) ? "mail" : "tel";

  function evaluar(texto, p) {
    if (!texto.trim()) { // al borrar, vuelve a su país
      if (tel) setPais(tel.paisInicial());
      return cambiar({ texto, valido: null });
    }
    if (esMail(texto)) return cambiar({ texto, valido: mailValido(texto) ? texto.trim() : null });
    if (!tel) return cambiar({ texto, valido: null });
    const r = tel.leer(texto, p);
    setPais(r.pais);
    cambiar({ texto, valido: r.numero });
  }

  const numero = modo === "tel" && tel ? tel.leer(valor, pais).numero : null;
  const { estado, revisar } = useRevision(valor, modo === "mail" ? mailValido(valor) : Boolean(numero));
  const queFalla = modo === "tel" ? "Ese número no existe o está incompleto. Poné el código de área y el número."
    : valor.includes("@") ? "Ese mail está incompleto o mal escrito. Ejemplo: ana@gmail.com"
    : "Eso no parece un mail ni un número.";
  // Si el teléfono todavía no se pudo revisar, no lo marca como malo
  const marca = estado === "mal" && modo === "tel" && !tel ? "" : estado;
  const pista = marca === "mal" ? queFalla : modo === "vacio" ? "Escribí un número y detecto el país, o escribí tu mail."
    : modo === "mail" ? (mailValido(valor) ? "Te escribo a ese mail." : "Parece un mail. Falta completarlo.")
    : numero ? `Te escribo al ${numero}` : "Seguí con el código de área y el número.";

  return (
    <>
      <div className={`contacto ${marca}`}>
        {modo === "mail" && (
          <span className="marca-tipo esmail" key="mail" role="img" aria-label="Mail">
            <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="M3 5h18v14H3zM3.500 6l8.500 7 8.500-7" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round" /></svg>
          </span>
        )}
        {modo === "tel" && tel && (
          <span className="marca-tipo" key={`tel-${pais}`}>
            <img src={tel.banderaDe(pais)} alt="" width="27" height="18" />
            {tel.codigoDe(pais)}
            <select aria-label="País del teléfono" value={pais} onChange={(e) => { setPais(e.target.value); if (!valor.trim().startsWith("+")) evaluar(valor, e.target.value); }}>
              {tel.paises.map((p) => <option key={p.id} value={p.id}>{p.nombre} ({p.codigo})</option>)}
            </select>
          </span>
        )}
        <input id={id} maxLength="90" autoComplete="off" aria-invalid={marca === "mal"} onBlur={revisar} aria-describedby={`${id}-pista`} value={valor} onChange={(e) => evaluar(limpiar(e.target.value, "contacto", LIMITES.contacto), pais)} />
        <Marca estado={marca} />
      </div>
      <p className={`pista ${marca}`} id={`${id}-pista`} aria-live="polite">{pista}</p>
    </>
  );
}
