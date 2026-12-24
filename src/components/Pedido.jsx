import { useRef, useState } from "react";
import Titulo from "./Titulo.jsx";
import Boceto from "./Boceto.jsx";
import Contacto from "./Contacto.jsx";
import Nombre from "./Nombre.jsx";
import Colectivo from "./Colectivo.jsx";
import { WHATSAPP, arranques, ejemplosIdea, plazos, tipos } from "../datos.js";
import { ANTICIPO, pesos, planes } from "../planes.js";
import Captcha from "./Captcha.jsx";
import { EN_PRUEBA, enviarPedido } from "../enviar.js";
import { LIMITES, filtrar, nombreCompleto } from "../validar.js";
import { useMaquina, useVisible } from "../hooks.js";

const ESPERA = "Esperá a que termine la verificación de que no sos un robot.";

const pasos = ["Qué querés", "Qué tiene", "Tu idea", "Tu plan", "Tus datos"];

function Propios({ sumar, limpiar }) {
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState("");
  function agregar() {
    if (!texto.trim()) return;
    sumar(texto.trim());
    setTexto("");
  }
  return (
    <div className="propios">
      <p>¿No encontrás lo que buscás? Agregalo con tus palabras.</p>
      {abierto ? (
        <div className="agregar">
          <input id="p-propio" autoFocus maxLength="40" aria-label="Qué querés agregar" placeholder="Por ejemplo: sorteos, reservas de mesa" value={texto}
            onChange={(e) => setTexto(limpiar(e.target.value, "corto", LIMITES.propio))}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); agregar(); } }} />
          <button type="button" className="boton" onClick={agregar}>Agregar</button>
        </div>
      ) : (
        <button type="button" className="boton borde" onClick={() => setAbierto(true)}>+ Agregar otro</button>
      )}
    </div>
  );
}

function Idea({ idea, setIdea, activo }) {
  const ejemplo = useMaquina(ejemplosIdea, { activo: activo && !idea, escribir: 45, borrar: 15 });
  const campo = useRef(null);
  return (
    <>
      <label htmlFor="p-idea">Contame tu idea con tus palabras</label>
      <textarea id="p-idea" ref={campo} rows="5" maxLength="800" value={idea} placeholder={ejemplo} onChange={(e) => setIdea(e.target.value)} />
      <div className="fichas" role="group" aria-label="Para arrancar">
        {arranques.map((t) => (
          <button key={t} type="button" className="ficha-txt" onClick={() => { setIdea((idea && !/\s$/.test(idea) ? `${idea} ` : idea) + t); campo.current.focus(); }}>{t.trim()}…</button>
        ))}
      </div>
    </>
  );
}

export default function Pedido({ tipo, setTipo, plan, setPlan }) {
  const { ref, visible } = useVisible();
  const [paso, setPaso] = useState(0);
  const [sentido, setSentido] = useState(1);
  const [elegidos, setElegidos] = useState({});
  const [propios, setPropios] = useState({});
  const [idea, setIdea] = useState("");
  const [plazo, setPlazo] = useState(plazos[1]);
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState({ texto: "", valido: null });
  const [trampa, setTrampa] = useState(""); // campo invisible: solo lo completan los robots
  const [token, setToken] = useState("");
  const [vuelta, setVuelta] = useState(0);
  const [aviso, setAviso] = useState(false);
  const [error, setError] = useState("");
  const [estado, setEstado] = useState("armando"); // armando, enviando, listo
  const [resultado, setResultado] = useState(null);
  const mail = resultado?.mail;

  const opciones = tipos[tipo].extras;
  const marcados = elegidos[tipo] ?? [];
  const mios = propios[tipo] ?? [];
  const extras = [...opciones.filter(([t]) => marcados.includes(t)), ...mios.map((t) => [t, "propia"])];
  const { entrega, niveles } = planes[tipo];

  // Saca los signos no permitidos mientras se escribe, y avisa
  function limpiar(texto, clase, max) {
    const t = filtrar(texto, clase, max);
    setAviso(t.length < Math.min(texto.length, max) && !/ {3}|\n{3}/.test(texto));
    return t;
  }

  function sumar(t) {
    const igual = (x) => x.toLowerCase() === t.toLowerCase();
    const yaEsta = opciones.find(([x]) => igual(x));
    if (yaEsta) { if (!marcados.includes(yaEsta[0])) alternar(yaEsta[0]); return; }
    if (!mios.some(igual) && mios.length < 10) setPropios({ ...propios, [tipo]: [...mios, t] });
  }

  function ir(n) {
    setError("");
    setAviso(false);
    setSentido(n > paso ? 1 : -1);
    setPaso(n);
  }
  function alternar(t) {
    setElegidos({ ...elegidos, [tipo]: marcados.includes(t) ? marcados.filter((x) => x !== t) : [...marcados, t] });
  }
  async function avanzar(e) {
    e.preventDefault();
    if (paso === 3 && !token) return setError(ESPERA);
    if (paso < 4) return ir(paso + 1);
    if (!nombreCompleto(nombre)) return setError("Poné tu nombre y tu apellido.");
    if (!contacto.valido) return setError("Revisá el contacto: dejá un mail o un teléfono con código de área.");
    if (!token) return setError("La verificación venció. Esperá a que se complete de nuevo.");
    setError("");
    setEstado("enviando");
    try {
      const r = await enviarPedido({
        token, trampa, tipo, plan, plazo, idea: idea.trim(), nombre: nombre.trim(), contacto: contacto.valido,
        extras: opciones.map(([t]) => t).filter((t) => marcados.includes(t)), propios: mios,
      });
      setResultado(r);
      setEstado("listo");
    } catch (fallo) {
      setEstado("armando");
      setError(fallo.message);
    }
    setVuelta((n) => n + 1); // cada verificación sirve una sola vez: se pide otra
  }
  function reiniciar() {
    setElegidos({}); setPropios({}); setIdea(""); setPaso(0); setResultado(null); setEstado("armando");
  }

  const texto = mail && [`Hola Alan. ${mail.asunto}.`, ...mail.lineas.map(([a, b]) => `${a}: ${b}`)].join("\n");

  return (
    <section className="franja pedido" id="pedido" ref={ref} data-activo={visible}>
      <div className="ancho">
        <Titulo>Contame qué querés hacer</Titulo>

        {estado === "listo" ? (
          <div className="listo" role="status">
            <div>
              <h3>{resultado.prueba ? "Pedido armado (prueba)" : "Tu pedido ya salió"}</h3>
              <p>{resultado.prueba
                ? "El envío por mail todavía es una simulación, así que este pedido no le llegó a nadie. Para que me llegue ahora, mandámelo por WhatsApp."
                : "Lo leo y te contacto. Si preferís, seguimos por WhatsApp."}</p>
              <div className="acciones">
                <a className="boton" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noreferrer">Mandarlo por WhatsApp</a>
                <button className="boton borde" type="button" onClick={reiniciar}>Armar otro</button>
              </div>
            </div>
            <div className="mail">
              <p>Así lo ve Alan en su mail</p>
              <h4>{mail.asunto}</h4>
              <dl>{mail.lineas.map(([a, b], i) => <div key={a} style={{ "--i": i }}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
          </div>
        ) : (
          <div className="armador">
            <form onSubmit={avanzar} noValidate inert={estado === "enviando"}>
              <ol className="paradas">
                {pasos.map((p, i) => (
                  <li key={p} className={i <= paso ? "hecha" : ""} aria-current={i === paso ? "step" : undefined}>
                    <button type="button" disabled={i >= paso} onClick={() => ir(i)}>{p}</button>
                  </li>
                ))}
                <i aria-hidden="true" style={{ transform: `scaleX(${paso / 4})` }} />
              </ol>

              <div className="paso" key={paso} style={{ "--d": sentido }}>
                {paso === 0 && (
                  <fieldset className="tipos">
                    <legend>¿Qué necesitás?</legend>
                    {Object.entries(tipos).map(([k, t]) => (
                      <label key={k} className="opcion">
                        <input type="radio" name="tipo" checked={tipo === k} onChange={() => setTipo(k)} />
                        <span><b>{t.nombre}</b><small>{t.detalle}</small></span>
                      </label>
                    ))}
                  </fieldset>
                )}
                {paso === 1 && (
                  <fieldset className="extras">
                    <legend>¿Qué te gustaría que tenga? Elegí todo lo que quieras</legend>
                    {opciones.map(([t]) => (
                      <label key={t} className="opcion">
                        <input type="checkbox" checked={marcados.includes(t)} onChange={() => alternar(t)} />
                        <span><b>{t}</b></span>
                      </label>
                    ))}
                    {mios.map((t) => (
                      <button key={t} type="button" className="mio" aria-label={`Quitar ${t}`} onClick={() => setPropios({ ...propios, [tipo]: mios.filter((x) => x !== t) })}>
                        {t}<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
                      </button>
                    ))}
                  </fieldset>
                )}
                {paso === 1 && <Propios key={tipo} sumar={sumar} limpiar={limpiar} />}
                {paso === 3 && (
                  <fieldset className="tipos">
                    <legend>¿Con qué plan arrancamos? Lo que pagás se descuenta del total</legend>
                    {niveles.map((n) => (
                      <label key={n.id} className="opcion">
                        <input type="radio" name="plan" checked={plan === n.id} onChange={() => setPlan(n.id)} />
                        <span><b>{n.nombre}, {pesos(n.precio)}</b><small>{n.lema}. Total desde {pesos(n.total)}, te quedan {pesos(n.total - n.precio)}</small></span>
                      </label>
                    ))}
                    <label className="opcion">
                      <input type="radio" name="plan" checked={plan === "sin"} onChange={() => setPlan("sin")} />
                      <span><b>Sin plan, a convenir</b><small>Acordamos el precio por WhatsApp y arranco cuando verifico el pago del {ANTICIPO}%. Te entrego {entrega}</small></span>
                    </label>
                    <label className="opcion">
                      <input type="radio" name="plan" checked={!plan} onChange={() => setPlan("")} />
                      <span><b>Todavía no sé</b><small>Lo vemos juntos cuando te contacto</small></span>
                    </label>
                  </fieldset>
                )}
                {paso === 2 && (
                  <>
                    <Idea idea={idea} setIdea={(t) => setIdea(limpiar(t, "texto", LIMITES.idea))} activo={visible} />
                    <fieldset className="extras">
                      <legend>¿Para cuándo?</legend>
                      {plazos.map((p) => (
                        <label key={p} className="opcion">
                          <input type="radio" name="plazo" checked={plazo === p} onChange={() => setPlazo(p)} />
                          <span><b>{p}</b></span>
                        </label>
                      ))}
                    </fieldset>
                  </>
                )}
                {paso === 4 && (
                  <>
                    <label htmlFor="p-nombre">Nombre y apellido</label>
                    <Nombre id="p-nombre" valor={nombre} cambiar={setNombre} limpiar={limpiar} />
                    <label htmlFor="p-contacto">Tu mail o WhatsApp, para contactarte</label>
                    <Contacto valor={contacto.texto} cambiar={setContacto} limpiar={limpiar} />
                    <div className="trampa" aria-hidden="true"><input name="sitio" tabIndex="-1" autoComplete="off" value={trampa} onChange={(e) => setTrampa(e.target.value)} /></div>
                    {EN_PRUEBA && <p className="nota">Modo de prueba: el mail se simula, no se envía.</p>}
                  </>
                )}
              </div>
              {paso >= 3 && <Captcha key={vuelta} alCambiar={setToken} />}
              <p className="error" role="alert">{(token && error === ESPERA ? "" : error) || (aviso ? "Saqué un signo que no se puede usar acá." : "")}</p>
              <div className="acciones">
                {paso > 0 && <button className="boton borde" type="button" onClick={() => ir(paso - 1)}>Volver</button>}
                <button className="boton">{paso < 4 ? "Seguir" : "Enviar pedido"}</button>
              </div>
            </form>
            <div className={`mesa ${estado}`}>
              <Boceto tipo={tipo} extras={extras} nombre={nombre} />
              {estado === "enviando" && <div className="reparto" role="status" aria-label="Enviando"><Colectivo /></div>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
