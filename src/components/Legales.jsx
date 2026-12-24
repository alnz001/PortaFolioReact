import { useEffect, useRef, useState } from "react";
import Captcha from "./Captcha.jsx";
import Contacto from "./Contacto.jsx";
import Nombre from "./Nombre.jsx";
import { WHATSAPP } from "../datos.js";
import { EN_PRUEBA, enviarPedido } from "../enviar.js";
import { terminos, titular, vigencia } from "../legales.js";
import { LIMITES, filtrar } from "../validar.js";

const limpiar = filtrar;

function Terminos() {
  const datos = Object.entries(titular).filter(([, v]) => v);
  return (
    <>
      <p className="nota">Vigentes desde el {vigencia}.</p>
      {terminos.map(([t, parrafos], i) => (
        <section key={t} style={{ "--i": i }}>
          <h3>{i + 1}. {t}</h3>
          {parrafos.map((p) => <p key={p}>{p}</p>)}
          {t === "Arrepentimiento y devoluciones" && <a className="boton" href="#arrepentimiento">Botón de arrepentimiento</a>}
        </section>
      ))}
      {datos.length > 0 && <section><h3>Quién te vende</h3>{datos.map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}</section>}
    </>
  );
}

function Arrepentimiento() {
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState({ texto: "", valido: null });
  const [detalle, setDetalle] = useState("");
  const [trampa, setTrampa] = useState("");
  const [token, setToken] = useState("");
  const [vuelta, setVuelta] = useState(0);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState(null);
  const fin = useRef(null);
  useEffect(() => { if (listo) fin.current.focus(); }, [listo]);

  async function enviar(e) {
    e.preventDefault();
    if (nombre.trim().length < 2) return setError("Poné el nombre con el que contrataste.");
    if (!contacto.valido) return setError("Revisá el contacto: dejá un mail o un teléfono con código de área.");
    if (!token) return setError("Esperá a que termine la verificación de que no sos un robot.");
    setError("");
    setEnviando(true);
    try {
      setListo(await enviarPedido({ clase: "arrepentimiento", token, trampa, nombre: nombre.trim(), contacto: contacto.valido, detalle: detalle.trim() }, 0));
    } catch (fallo) {
      setError(fallo.message);
      setVuelta((v) => v + 1); // el captcha sirve una sola vez
    }
    setEnviando(false);
  }

  if (listo) {
    const texto = `Hola Alan, soy ${nombre.trim()}. Pedí el arrepentimiento de mi contratación. Código: ${listo.codigo}`;
    return (
      <div className="constancia">
        <h3 ref={fin} tabIndex="-1">{listo.prueba ? "Así se ve la confirmación" : "Recibí tu pedido"}</h3>
        <p>Tu código es</p>
        <output>{listo.codigo}</output>
        <p>{listo.prueba ? "Modo de prueba: el pedido no se envió." : "Guardalo como constancia. Te escribo dentro de las 24 horas para resolverlo."}</p>
        <a className="boton" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noreferrer">Avisame por WhatsApp</a>
      </div>
    );
  }
  return (
    <form onSubmit={enviar} noValidate inert={enviando}>
      <p>¿Contrataste por error? Tenés <b>10 días corridos</b> para arrepentirte, sin costo y sin dar explicaciones.</p>
      <ul className="regla">
        <li><b>Si el trabajo no empezó</b> te devuelvo todo lo que pagaste.</li>
        <li><b>Si ya confirmaste el inicio y avanzó</b> lo hecho a tu medida no se devuelve.</li>
      </ul>
      <label htmlFor="a-nombre">Nombre y apellido</label>
      <Nombre id="a-nombre" valor={nombre} cambiar={setNombre} limpiar={limpiar} />
      <label htmlFor="a-contacto">Mail o WhatsApp que usaste</label>
      <Contacto id="a-contacto" valor={contacto.texto} cambiar={setContacto} limpiar={limpiar} />
      <label htmlFor="a-detalle">Qué contrataste (opcional)</label>
      <input id="a-detalle" maxLength={LIMITES.detalle} value={detalle} onChange={(e) => setDetalle(limpiar(e.target.value, "corto", LIMITES.detalle))} />
      <div className="trampa" aria-hidden="true"><input name="sitio" tabIndex="-1" autoComplete="off" value={trampa} onChange={(e) => setTrampa(e.target.value)} /></div>
      {EN_PRUEBA && <p className="nota">Modo de prueba: el pedido se simula, no se envía.</p>}
      <Captcha key={vuelta} alCambiar={setToken} />
      <p className="error" role="alert">{error}</p>
      <button className="boton">{enviando ? "Enviando…" : "Quiero arrepentirme"}</button>
    </form>
  );
}

export default function Legales({ ver, cerrar }) {
  const dialogo = useRef(null);
  useEffect(() => {
    const d = dialogo.current;
    d.showModal();
    return () => d.close();
  }, []);
  useEffect(() => { dialogo.current.scrollTop = 0; }, [ver]);
  const titulo = ver === "terminos" ? "Términos y condiciones" : "Botón de arrepentimiento";
  return (
    <dialog className="legales" ref={dialogo} aria-labelledby="l-titulo" onClose={cerrar} onClick={(e) => { if (e.target === dialogo.current) dialogo.current.close(); }}>
      <div className="papel">
        <header>
          <h2 id="l-titulo">{titulo}</h2>
          <button className="cerrar" type="button" aria-label="Cerrar" onClick={() => dialogo.current.close()}>
            <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
        </header>
        <div className="cuerpo-legal" key={ver}>{ver === "terminos" ? <Terminos /> : <Arrepentimiento />}</div>
      </div>
    </dialog>
  );
}
