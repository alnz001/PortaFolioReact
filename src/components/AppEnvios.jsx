import { useEffect, useState } from "react";
import hoy from "../img/envios-hoy.webp";
import ruta from "../img/envios-ruta.webp";
import plata from "../img/envios-semana.webp";
import historial from "../img/envios-historial.webp";
import mas from "../img/envios-ajustes.webp";
import mapa from "../img/envios-mapa.webp";
import barra from "../img/envios-barra.webp";
import { sinMovimiento, useVisible } from "../hooks.js";

// Capturas de la app real, hechas con datos inventados.
// "fijo": la franja amarilla del título queda quieta mientras se recorre la pantalla.
const pantallas = [
  { nombre: "Hoy", src: hoy, segundos: 11, alt: "Pantalla Hoy: lo ganado, el clima, el turno, la alcancía y la nafta" },
  { nombre: "Ruta", src: ruta, segundos: 7, fijo: true, alt: "Pantalla Ruta: recorrido en curso con las paradas entregadas y las que faltan" },
  { nombre: "Plata", src: plata, segundos: 11, fijo: true, alt: "Pantalla Plata: ganancia de la semana, predicción de cobro y resumen día por día" },
  { nombre: "Historial", src: historial, segundos: 11, fijo: true, alt: "Pantalla Historial: resumen total, récords y semanas cobradas" },
  { nombre: "Más", src: mas, segundos: 6, gris: true, alt: "Pantalla Más: perfil y secciones de ajustes" },
];

function Estado({ gris }) {
  return (
    <div className={gris ? "e-estado gris" : "e-estado"} aria-hidden="true">
      <span>16:42</span>
      <svg viewBox="0 0 44 14" width="38" height="12" fill="currentColor">
        <path d="M0 13 12 1v12z" />
        <rect x="19" y="2" width="21" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <rect x="21.5" y="4.5" width="13" height="5" rx="1" />
        <rect x="41.5" y="5" width="2" height="4" rx="1" />
      </svg>
    </div>
  );
}

export default function AppEnvios() {
  const { ref, visible } = useVisible();
  const [tab, setTab] = useState(0);
  // Al tocar una pestaña deja de moverse sola y se recorre con el dedo o la rueda
  const [mano, setMano] = useState(sinMovimiento);
  const p = pantallas[tab];

  useEffect(() => {
    if (visible) pantallas.forEach(({ src }) => { new Image().src = src; });
  }, [visible]);

  return (
    <div className="celulares" ref={ref} data-activo={visible}>
      <div className="celular chico">
        <Estado gris />
        <img src={mapa} alt="Mapa con el recorrido del turno grabado por GPS" width="624" height="1358" loading="lazy" decoding="async" />
      </div>
      <div className="celular">
        <Estado gris={p.gris} />
        <div className="e-pantalla" key={tab}>
          {p.fijo && <div className="e-titulo" style={{ backgroundImage: `url(${p.src})` }} />}
          <div className={mano ? "e-vista" : "e-vista sola"} tabIndex={mano ? 0 : undefined} role={mano ? "region" : undefined} aria-label={mano ? `Pantalla ${p.nombre}` : undefined}>
            <img src={p.src} alt={p.alt} width="624" decoding="async" style={{ animationDuration: `${p.segundos}s` }} onAnimationEnd={() => setTab((t) => (t + 1) % pantallas.length)} />
          </div>
        </div>
        <div className="e-barra" role="group" aria-label="Pantallas de la app" style={{ backgroundImage: `url(${barra})`, backgroundPositionY: `${tab * 25}%` }}>
          {pantallas.map(({ nombre }, i) => (
            <button key={nombre} type="button" aria-label={nombre} aria-pressed={i === tab} onClick={() => { setMano(true); setTab(i); }} />
          ))}
        </div>
      </div>
    </div>
  );
}
