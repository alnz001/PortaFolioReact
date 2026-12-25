import Titulo from "./Titulo.jsx";
import Vehiculo from "./Vehiculo.jsx";
import { tipos } from "../datos.js";
import { ANTICIPO, DESCUENTO_RENOVAR, actualizado, pesos, planes, renovar } from "../planes.js";
import { sinMovimiento, useVisible } from "../hooks.js";

// Cada número gira hasta quedar en el suyo, como el contador de un auto
function Precio({ valor }) {
  return (
    <p className="precio" aria-label={pesos(valor)}>
      <span aria-hidden="true">
        {[...pesos(valor)].map((c, i) => (/\d/.test(c) ? <span className="dig" key={i}><i style={{ "--d": c, "--j": i }}>{"0\n1\n2\n3\n4\n5\n6\n7\n8\n9"}</i></span> : c))}
      </span>
    </p>
  );
}

// La tarjeta se inclina hacia el mouse y la luz lo sigue
function mover(e) {
  if (e.pointerType !== "mouse" || sinMovimiento()) return;
  const t = e.currentTarget, r = t.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  t.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
  t.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  t.style.setProperty("--mx", `${x * r.width}px`);
  t.style.setProperty("--my", `${y * r.height}px`);
}
function soltar(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function Plan({ n, i, anterior, elegido, elegir }) {
  const { ref, visible, visto } = useVisible({ margen: "0px 0px -18% 0px" });
  const parte = (n.precio / n.total) * 100;
  return (
    <article ref={ref} data-activo={visible} className={`plan ${n.id}${visto ? " ya" : ""}${elegido ? " elegido" : ""}`} style={{ "--i": i }} onPointerMove={mover} onPointerLeave={soltar}>
      {n.id === "full" && <span className="vuelta" aria-hidden="true"><i /></span>}
      <span className="foco" aria-hidden="true"><i /></span>
      <h3>{n.nombre}{n.id === "full" && <small>Recomendado</small>}</h3>
      <p className="lema">{n.lema}</p>
      <Precio valor={n.precio} />
      <div className="tramo" aria-hidden="true" style={{ "--p": `${parte}%` }}>
        <div className="cuenta"><i style={{ width: `${parte}%` }} /></div>
        <div className="va"><Vehiculo plan={n.id} /></div>
      </div>
      <p className="resta">Total desde {pesos(n.total)}. Con el plan ya pagado, te quedan {pesos(n.total - n.precio)}.</p>
      <ul>
        {anterior && <li className="todo">Todo lo del {anterior}, y además:</li>}
        {n.beneficios.map((b, j) => <li key={b} style={{ "--j": j }}>{b}</li>)}
      </ul>
      <p className="seguir"><span>{DESCUENTO_RENOVAR}% menos</span> Al terminar, seguís con este plan por <b>{pesos(renovar(n.precio))}</b></p>
      <a className="boton" href="#pedido" onClick={elegir}>{elegido ? "Elegido, seguir" : `Elegir ${n.nombre}`}</a>
    </article>
  );
}

export default function Planes({ tipo, setTipo, plan, setPlan }) {
  const { ref, visible } = useVisible();
  const { base, entrega, niveles } = planes[tipo];
  return (
    <section className="franja" id="planes">
      <div className="ancho">
        <Titulo>Lo que pagás por el plan se descuenta del total</Titulo>
        <p className="entrada">Elegís un plan para arrancar, te llevás sus beneficios y ese monto se resta entero del precio final.</p>
        <fieldset className="pestanas" aria-label="Tipo de proyecto">
          {Object.entries(tipos).map(([k, t]) => (
            <label key={k} className="opcion">
              <input type="radio" name="tipo-plan" checked={tipo === k} onChange={() => setTipo(k)} />
              <span><b>{t.nombre}</b></span>
            </label>
          ))}
        </fieldset>
        <div className="planes">
          {niveles.map((n, i) => (
            <Plan key={tipo + n.id} n={n} i={i} anterior={niveles[i - 1]?.nombre} elegido={plan === n.id} elegir={() => setPlan(n.id)} />
          ))}
        </div>
        <div className="sinplan" ref={ref} data-activo={visible}>
          <div>
            <h3>¿No querés un plan? Lo hablamos <span className="charla" aria-hidden="true"><i /><i /><i /></span></h3>
            <p>Me contás qué necesitás y acordamos un precio final. Te entrego solo lo que pediste: {entrega}. Incluye una ronda de cambios y, si hay un error mío, lo arreglo igual. No incluye dominio, hosting, soporte ni los demás beneficios.</p>
            <ol className="senda">
              <li>Hablamos por WhatsApp y cerramos el precio</li>
              <li>Transferís el {ANTICIPO}% del total</li>
              <li>Verifico el pago y arranco</li>
            </ol>
          </div>
          <div>
            <p className="precio">A convenir</p>
            <p className="resta">Como referencia, desde {pesos(base)}: arrancás con {pesos((base * ANTICIPO) / 100)}.</p>
            <a className="boton borde" href="#pedido" onClick={() => setPlan("sin")}>{plan === "sin" ? "Elegido, seguir" : "Seguir sin plan"}</a>
          </div>
        </div>
        <p className="aclara">Precios en pesos argentinos, a {actualizado}. El total final depende de lo que pidas y lo acordamos antes de empezar. Cuando termina el tiempo del plan, podés seguir con el mismo y pagar un {DESCUENTO_RENOVAR}% menos, o cambiar a otro a su precio común. Nada se renueva solo. Elegir un plan acá no te cobra nada.</p>
      </div>
    </section>
  );
}
