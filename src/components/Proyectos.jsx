import { useEffect, useRef, useState } from "react";
import Titulo from "./Titulo.jsx";
import AppEnvios from "./AppEnvios.jsx";
import Compra from "./Compra.jsx";
import novaLarga from "../img/nova-larga.webp";
import novaChica from "../img/nova-celular.webp";
import cartaLarga from "../img/carta-larga.webp";
import cartaChica from "../img/carta-celular.webp";
import presupuestos from "../img/presupuestos.webp";
import { WHATSAPP } from "../datos.js";
import { sinMovimiento, useVisible } from "../hooks.js";

function inclinar(e) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
}
function soltar(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function Web({ nombre, larga, alto, chica, alt }) {
  return (
    <>
      <div className="navegador">
        <div className="cromo"><i /><i /><i /><span>{nombre}</span></div>
        <div className="ventana"><img src={larga} alt={alt} width="1280" height={alto} decoding="async" /></div>
      </div>
      {chica && <div className="movil"><img src={chica} alt={`${nombre} en el celular`} width="507" height="1040" decoding="async" /></div>}
    </>
  );
}

const ondas = <div className="ondas" aria-hidden="true"><i /><i /><i /></div>;

// PROYECTOS del carrusel, en orden. Para sumar uno, copiá un bloque y cambiá los datos.
// segundos = cuánto se queda antes de pasar solo al siguiente.
// pide = qué queda elegido en el pedido al tocar el botón. mensaje = en cambio, abre WhatsApp con ese texto.
const proyectos = [
  {
    corto: "Tienda", segundos: 8,
    titulo: "NOVA Studio, tienda de ropa",
    texto: "Tienda completa para hombre y mujer, con catálogo que se filtra por talle, color y precio.",
    puntos: ["Carrito, cupones y envío gratis desde un monto", "Cuentas de clientes y favoritos", "Panel privado para manejar productos y pedidos", "Modo claro y oscuro"],
    tec: "JavaScript, CSS y Python",
    boton: "Quiero una tienda así", pide: "tienda",
    muestra: <Web nombre="NOVA Studio" larga={novaLarga} alto="3400" chica={novaChica} alt="Tienda NOVA Studio: portada, categorías y catálogo de ropa con filtros" />,
  },
  {
    corto: "Repartos", segundos: 10,
    titulo: "Envíos, control para repartidores",
    texto: "Para repartidores de cualquier app de delivery, o para quien quiera controlar sus ganancias. Tocá las pestañas y recorrela, con datos de ejemplo.",
    puntos: ["Recorrido por GPS con mapa en vivo", "Cuánto se ganó por turno, semana y mes", "Control de nafta y alcancía para ahorrar", "Chat y datos sincronizados entre celulares"],
    tec: "React Native, Expo, TypeScript y Firebase",
    boton: "Quiero una app así", pide: "app",
    alreves: true, fondo: ondas, muestra: <AppEnvios />,
  },
  {
    corto: "Compra y venta", segundos: 10,
    titulo: "Compra y Venta, sistema para comercios",
    texto: "Programa de computadora para llevar un negocio sin planillas. Tocá los botones para ver cada pantalla, con datos de ejemplo.",
    puntos: ["El stock se actualiza solo con cada venta y compra", "Avisa qué productos hay que reponer", "Ganancia del mes y últimas ventas", "Historial, clientes, proveedores y tickets"],
    tec: "C#, Windows Forms y SQLite",
    boton: "Quiero un sistema así", mensaje: "¡Hola Alan! Vi tu sistema de Compra y Venta y quiero uno para mi negocio.",
    muestra: <Compra />,
  },
  {
    corto: "Presupuestos", segundos: 8,
    titulo: "Calculadora de presupuestos",
    texto: "Cargás cada ítem con su precio y te arma el total al instante. Sirve para oficios, obras o cualquier trabajo que se cotiza.",
    puntos: ["Suma sola la cantidad y el precio de cada ítem", "Gráfico con lo que pesa cada gasto", "Pasa el total a dólares, euros o libras", "Guarda lo cargado en el navegador"],
    tec: "JavaScript, CSS y Chart.js",
    boton: "Quiero una herramienta así", pide: "web",
    alreves: true, muestra: <Web nombre="Calculadora de presupuestos" larga={presupuestos} alto="2013" alt="Calculadora de presupuestos con ítems de ejemplo, gráfico y total" />,
  },
  {
    corto: "Regalo", segundos: 8,
    titulo: "Nuestra historia, un regalo interactivo",
    texto: "Una página romántica que se completa mes a mes, con álbum y carta. Las fotos no se muestran porque son privadas.",
    puntos: ["Capítulos que se abren solos al llegar la fecha", "Fondo animado con corazones", "Pensada para abrirse desde el celular"],
    tec: "HTML, CSS y JavaScript",
    boton: "Quiero regalar una así", pide: "web",
    muestra: <Web nombre="Nuestra historia" larga={cartaLarga} alto="1310" chica={cartaChica} alt="Portada del regalo: capítulos por mes, algunos abiertos y otros con candado" />,
  },
];

export default function Proyectos({ pedir }) {
  const { ref, visible, visto } = useVisible({ margen: "300px 0px" });
  const pista = useRef(null);
  const [actual, setActual] = useState(0);
  const [alto, setAlto] = useState();
  const [auto, setAuto] = useState(true); // avanza solo, hasta que alguien lo pausa o se pone a usar un proyecto
  const [encima, setEncima] = useState(false); // con el mouse sobre un botón, espera
  const { ref: centro, visible: centrado } = useVisible({ margen: "-45% 0px -45% 0px" });
  const total = proyectos.length;

  // En el celular los proyectos tienen altos distintos: el carrusel toma el del que se está viendo
  useEffect(() => {
    const diapo = pista.current.children[actual];
    const o = new ResizeObserver(() => setAlto(diapo.offsetHeight));
    o.observe(diapo);
    return () => o.disconnect();
  }, [actual]);

  function ir(i) {
    pista.current.scrollTo({ left: i * pista.current.clientWidth, behavior: sinMovimiento() ? "auto" : "smooth" });
  }
  function alDeslizar(e) {
    setActual(Math.min(proyectos.length - 1, Math.max(0, Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))));
  }

  function alTocar(e) {
    if (e.target.closest("button")) setAuto(false);
  }
  function alEnfocar(e) {
    if (e.target.matches(":focus-visible")) setAuto(false);
  }

  return (
    <section className="franja carrusel" id="proyectos" ref={ref} aria-label="Proyectos">
      <div className="ancho">
        <Titulo>Proyectos, por dentro</Titulo>
        <div className="mandos">
          <div className="indice" role="group" aria-label="Elegir proyecto">
            {proyectos.map((p, i) => <button key={p.corto} type="button" aria-pressed={i === actual} onClick={() => ir(i)}>{p.corto}</button>)}
          </div>
          <div className="flechas">
            <button type="button" className="pausa" aria-label={auto ? "Pausar el carrusel" : "Que avance solo"} onClick={() => setAuto(!auto)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto ? "M8 5v14M16 5v14" : "M8 5v14l11-7z"} /></svg></button>
            <button type="button" aria-label="Proyecto anterior" onClick={() => ir((actual - 1 + total) % total)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg></button>
            <button type="button" aria-label="Proyecto siguiente" onClick={() => ir((actual + 1) % total)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg></button>
          </div>
        </div>
        {/* El colectivo va de una parada a la otra. Cuando llega, pasa el proyecto siguiente */}
        <div className="calle-pro" aria-hidden="true" style={{ "--total": total }} data-marcha={auto && !encima && centrado}>
          {proyectos.map((p, i) => <i key={p.corto} className={i <= actual ? "pasada" : ""} style={{ "--i": i }} />)}
          <div className="micro" key={actual} style={{ "--i": actual, "--seg": `${proyectos[actual].segundos}s` }} onAnimationEnd={(e) => e.target === e.currentTarget && ir((actual + 1) % total)}>
            <svg viewBox="0 0 64 34">
              <path d="M2 28V8q0-6 6-6h44q5 0 7 6l3 10v10z" fill="var(--azul)" />
              <path d="M7 7h11v9H7zM21 7h11v9H21zM35 7h11v9H35zM49 7h4q2 0 3 3l2 6h-9z" fill="var(--vidrio)" />
              <path d="M2 20h60" stroke="var(--techo)" strokeWidth="2" />
              {[15, 48].map((x) => <g key={x} className="ruedita"><circle cx={x} cy="28" r="5.5" fill="var(--goma)" stroke="var(--techo)" strokeWidth="1.5" /><path d={`M${x - 3} 28h6M${x} 25v6`} stroke="var(--techo)" strokeWidth="1.5" /></g>)}
            </svg>
          </div>
        </div>
      </div>
      <div ref={centro}>
      <div className="pista-pro" ref={pista} onClick={alTocar} onFocus={alEnfocar} onPointerOver={(e) => setEncima(e.pointerType === "mouse" && !!e.target.closest("a, button"))} onPointerLeave={() => setEncima(false)} onScroll={alDeslizar} style={{ "--alto-diapo": alto && `${alto}px` }}>
        {proyectos.map((p, i) => (
          <div className="diapo" key={p.corto} inert={i !== actual} data-activo={visible && i === actual}>
            <article className={p.alreves ? "proyecto alreves" : "proyecto"}>
              <div className="muestra" onPointerMove={inclinar} onPointerLeave={soltar}>
                {p.fondo}
                <div className="gira3d">{visto && p.muestra}</div>
              </div>
              <div className="ficha">
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                <ul>{p.puntos.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="tec">{p.tec}</p>
                {p.mensaje
                  ? <a className="boton" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(p.mensaje)}`} target="_blank" rel="noreferrer">{p.boton}</a>
                  : <a className="boton" href="#pedido" onClick={() => pedir(p.pide)}>{p.boton}</a>}
              </div>
            </article>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
