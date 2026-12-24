import { Suspense, lazy, useRef, useState } from "react";
import Colectivo from "./Colectivo.jsx";
import { oficios } from "../datos.js";
import { sinMovimiento, useMaquina, useVisible } from "../hooks.js";

const Juego = lazy(() => import("./Juego.jsx")); // se descarga recién al jugar

// Cada capa se dibuja dos veces seguidas para poder repetirse sin corte.
const lejos = [[0, 130, 190], [150, 90, 280], [260, 150, 170], [440, 110, 310], [570, 170, 200], [770, 90, 330], [880, 150, 220], [1060, 120, 270], [1210, 170, 180], [1410, 150, 250]];
const cerca = [[10, 170, 150], [250, 150, 210], [460, 210, 130], [740, 150, 190], [960, 220, 140], [1240, 160, 230], [1430, 140, 160]];
const arboles = [[200, 1.1], [700, 0.9], [1190, 1.2]];

function Edificios({ lista, sombra }) {
  return lista.map(([x, w, h]) => {
    let luces = "";
    for (let y = 420 - h + 18, f = 0; y < 384; y += 38, f++)
      for (let c = 0; c < Math.floor((w - 20) / 32); c++)
        if ((f * 7 + c * 5 + w) % 4) luces += `M${x + 16 + c * 32} ${y}h14v20h-14z`;
    return (
      <g key={x}>
        <path d={`M${x} 420v-${h}h${w}v${h}zM${x + w * 0.2} ${420 - h}v-22h34v22z`} fill="var(--e)" />
        <path d={`M${x + w} 420v-${h}h-${sombra}v${h}z`} fill="var(--e2)" />
        <path d={luces} fill="var(--luz)" />
      </g>
    );
  });
}

function Capa({ nombre, children }) {
  return (
    <div className={`capa ${nombre}`}>
      <div className="corre">
        {[0, 1].map((k) => <svg key={k} viewBox="0 0 1600 420" preserveAspectRatio="none">{children}</svg>)}
      </div>
    </div>
  );
}

function bocina() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const ctx = new Audio();
  const vol = ctx.createGain();
  vol.connect(ctx.destination);
  vol.gain.setValueAtTime(0.07, ctx.currentTime);
  vol.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  for (const hz of [349, 440]) {
    const o = ctx.createOscillator();
    o.type = "square";
    o.frequency.value = hz;
    o.connect(vol);
    o.start();
    o.stop(ctx.currentTime + 0.5);
  }
  setTimeout(() => ctx.close(), 700);
}

export default function Inicio() {
  const { ref, visible } = useVisible();
  const bus = useRef(null);
  const [jugando, setJugando] = useState(false);
  const texto = useMaquina(oficios, { activo: visible });

  function tocar() {
    bocina();
    if (sinMovimiento()) return;
    bus.current.animate(
      { transform: ["none", "translateY(-9%) rotate(-2deg)", "translateY(0)", "translateY(-3%)", "none"] },
      { duration: 600, easing: "ease-out" },
    );
  }

  return (
    <section className="inicio" id="inicio" ref={ref} data-activo={visible && !jugando}>
      <div className="presentacion">
        <h1 aria-label="Hola, soy Alan. Hago páginas web, tiendas online y apps para celular.">
          <span aria-hidden="true">Hola, soy Alan.<br />Hago <em>{texto}<b className="cursor" /></em></span>
        </h1>
        <div className="sube">
          <p>Elegí qué necesitás, contame tu idea y mirá cómo se va armando el boceto. Después te contacto yo.</p>
          <div className="acciones">
            <a className="boton" href="#pedido">Contar mi idea</a>
            <a className="boton borde" href="#proyectos">Ver proyectos</a>
          </div>
        </div>
      </div>
      <div className="escena">
        <div className="astro" aria-hidden="true" />
        <div className="estrellas" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ left: `${(i * 61) % 100}%`, top: `${(i * 37) % 62}%`, animationDelay: `${-i * 0.7}s` }} />)}</div>
        <div aria-hidden="true">
          <Capa nombre="lejos"><Edificios lista={lejos} sombra={20} /></Capa>
          <Capa nombre="cerca">
            <Edificios lista={cerca} sombra={28} />
            {arboles.map(([x, s]) => (
              <g key={x} transform={`translate(${x} 422) scale(${s})`}>
                <path d="M-7 0C-4-60-8-90-34-128l8-5C-8-112-2-104 1-92 6-112 16-126 34-142l7 6C18-108 9-70 10 0z" fill="var(--e2)" />
                <path d="M-92-128c-20-34 8-66 38-60 8-34 58-42 78-14 36-12 70 20 56 52 18 26-8 54-36 44-24 20-56 14-66-2-26 18-62 10-70-20z" fill="var(--hoja)" />
                <path d="M-54-188c8-34 58-42 78-14 36-12 70 20 56 52-10-16-32-22-50-12-14-18-44-20-56-2-14-12-34-8-42 6-14-12-8-32 14-30z" fill="var(--hoja2)" />
              </g>
            ))}
          </Capa>
          <div className="calle"><div className="corre" /></div>
        </div>
        <button className="viaje" type="button" onClick={tocar} aria-label="Tocar la bocina del colectivo">
          <span className="llega"><span ref={bus} className="salta"><Colectivo activo={visible && !jugando} /></span></span>
        </button>
        <button className="jugar" type="button" onClick={() => setJugando(true)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 5 5.500c0 4-1 6-3 6-1.500 0-2.300-2-3.500-3h-7c-1.200 1-2 3-3.500 3-2 0-3-2-3-6A5 5 0 0 1 7 7zM8 9.500v5M5.500 12h5M16 11h.1M18.500 13h.1" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Subite a jugar
        </button>
        {jugando && <Suspense fallback={null}><Juego cerrar={() => setJugando(false)} /></Suspense>}
      </div>
    </section>
  );
}
