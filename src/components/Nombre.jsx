import Marca from "./Marca.jsx";
import { useRevision } from "../hooks.js";
import { LIMITES, nombreCompleto } from "../validar.js";

export default function Nombre({ id, valor, cambiar, limpiar }) {
  const { estado, revisar } = useRevision(valor, nombreCompleto(valor));
  const pista = estado !== "mal" ? "" : /\p{L}/u.test(valor) && !/\p{L} +\p{L}/u.test(valor) ? "Falta tu apellido." : "Revisá tu nombre y apellido.";
  return (
    <>
      <div className={`contacto ${estado}`}>
        <input id={id} autoComplete="name" maxLength={LIMITES.nombre} aria-invalid={estado === "mal"} aria-describedby={`${id}-pista`} value={valor} onBlur={revisar} onChange={(e) => cambiar(limpiar(e.target.value, "nombre", LIMITES.nombre))} />
        <Marca estado={estado} />
      </div>
      <p className={`pista ${estado}`} id={`${id}-pista`} aria-live="polite">{pista}</p>
    </>
  );
}
