import { useEffect, useState } from "react";
import inicio from "../img/compra-inicio.webp";
import venta from "../img/compra-venta.webp";
import productos from "../img/compra-productos.webp";
import historial from "../img/compra-historial.webp";
import { sinMovimiento, useVisible } from "../hooks.js";

// Capturas de la app real, hechas con datos inventados.
const pantallas = [
  ["Inicio", inicio, "Resumen del mes: ventas, ganancia y productos para reponer"],
  ["Venta", venta, "Nueva venta: productos cargados, medio de pago y total"],
  ["Stock", productos, "Productos con precios y stock, en rojo los que faltan"],
  ["Historial", historial, "Historial de ventas con el detalle de cada una"],
];

export default function Compra() {
  const { ref, visible } = useVisible();
  const [tab, setTab] = useState(0);
  const [mano, setMano] = useState(sinMovimiento); // al tocar un botón deja de cambiar sola

  useEffect(() => {
    if (!visible || mano) return;
    const id = setTimeout(() => setTab((t) => (t + 1) % pantallas.length), 3800);
    return () => clearTimeout(id);
  }, [visible, mano, tab]);

  return (
    <div ref={ref}>
      <div className="navegador">
        <div className="cromo"><i /><i /><i /><span>Sistema de Compra y Venta</span></div>
        <div className="escritorio">
          {pantallas.map(([nombre, src, alt], i) => (
            <img key={nombre} src={src} alt={i === tab ? alt : ""} aria-hidden={i !== tab} className={i === tab ? "ve" : ""} width="1284" height="781" decoding="async" />
          ))}
        </div>
      </div>
      <div className="vistas" role="group" aria-label="Pantallas del sistema">
        {pantallas.map(([nombre], i) => (
          <button key={nombre} type="button" aria-pressed={i === tab} onClick={() => { setMano(true); setTab(i); }}>{nombre}</button>
        ))}
      </div>
    </div>
  );
}
