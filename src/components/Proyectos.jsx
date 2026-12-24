import Titulo from "./Titulo.jsx";
import AppEnvios from "./AppEnvios.jsx";
import larga from "../img/nova-larga.webp";
import chica from "../img/nova-celular.webp";
import { useVisible } from "../hooks.js";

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

export default function Proyectos({ pedir }) {
  const { ref, visible } = useVisible();
  return (
    <section className="franja" id="proyectos">
      <div className="ancho">
        <Titulo>Dos proyectos, por dentro</Titulo>

        <article className="proyecto">
          <div className="muestra" onPointerMove={inclinar} onPointerLeave={soltar}>
            <div className="gira3d">
              <div className="navegador">
                <div className="cromo"><i /><i /><i /><span>NOVA Studio</span></div>
                <div className="ventana"><img src={larga} alt="Tienda NOVA Studio: portada, categorías y catálogo de ropa con filtros" width="1280" height="3400" loading="lazy" decoding="async" /></div>
              </div>
              <div className="movil"><img src={chica} alt="NOVA Studio en el celular" width="507" height="1040" loading="lazy" decoding="async" /></div>
            </div>
          </div>
          <div className="ficha">
            <h3>NOVA Studio, tienda de ropa</h3>
            <p>Tienda completa para hombre y mujer, con catálogo que se filtra por talle, color y precio.</p>
            <ul>
              <li>Carrito, cupones y envío gratis desde un monto</li>
              <li>Cuentas de clientes y favoritos</li>
              <li>Panel privado para manejar productos y pedidos</li>
              <li>Modo claro y oscuro</li>
            </ul>
            <p className="tec">JavaScript, CSS y Python</p>
            <a className="boton" href="#pedido" onClick={() => pedir("tienda")}>Quiero una tienda así</a>
          </div>
        </article>

        <article className="proyecto alreves">
          <div className="muestra" onPointerMove={inclinar} onPointerLeave={soltar}>
            <div className="ondas" aria-hidden="true" ref={ref} data-activo={visible}><i /><i /><i /></div>
            <div className="gira3d"><AppEnvios /></div>
          </div>
          <div className="ficha">
            <h3>Envíos, control para repartidores</h3>
            <p>Para repartidores de cualquier app de delivery, o para quien quiera controlar sus ganancias. Lleva los turnos, el recorrido y la plata del día. Tocá las pestañas y recorrela, con datos de ejemplo.</p>
            <ul>
              <li>Recorrido por GPS con mapa en vivo</li>
              <li>Cuánto se ganó por turno, semana y mes</li>
              <li>Control de nafta y alcancía para ahorrar</li>
              <li>Chat y datos sincronizados entre celulares</li>
            </ul>
            <p className="tec">React Native, Expo, TypeScript y Firebase</p>
            <a className="boton" href="#pedido" onClick={() => pedir("app")}>Quiero una app así</a>
          </div>
        </article>
      </div>
    </section>
  );
}
