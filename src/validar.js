// Reglas del pedido. Las usan el navegador (para avisar) y el servidor (para decidir).
// El servidor nunca confía en lo que ya controló el navegador.
import { plazos, tipos } from "./datos.js";
import { ANTICIPO, pesos, planes } from "./planes.js";

export const LIMITES = { nombre: 60, contacto: 90, idea: 800, propio: 40, propios: 10, detalle: 120, enlaces: 2 };

// Solo pasa lo que está en la lista: letras de cualquier idioma, números y puntuación común.
// Quedan afuera < > { } [ ] \ ` | ^ ~, los emojis, los caracteres invisibles y los que dan vuelta el texto.
const reglas = {
  texto: /[^\p{L}\p{M}\p{N} \n.,;:!?¿¡()'"@#%&/+*=_$°ºª€-]/gu,
  corto: /[^\p{L}\p{M}\p{N} .,:!?¿¡()'"%&/+$°ºª€-]/gu,
  nombre: /[^\p{L}\p{M} .'-]/gu,
  contacto: /[^A-Za-z0-9@.+_ ()%-]/g,
};

export function filtrar(valor, clase, max) {
  return String(valor).normalize("NFC").replace(/\r\n?/g, "\n").replace(reglas[clase], "")
    .replace(/(\p{M}{2})\p{M}+/gu, "$1") // acentos apilados
    .replace(/ {3,}/g, "  ").replace(/\n{3,}/g, "\n\n")
    .slice(0, max);
}

export const esMail = (t) => t.length <= 90 && /^[A-Za-z0-9_%+-]+(\.[A-Za-z0-9_%+-]+)*@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/.test(t);
export const esTelefono = (t) => /^\+[\d ()-]{8,26}$/.test(t) && /^\d{8,15}$/.test(t.replace(/\D/g, ""));

const texto = (v, max) => typeof v === "string" && v.length <= max;
const limpio = (v, clase, max) => texto(v, max) && filtrar(v, clase, max) === v;
function errorDePersona(d) {
  if (!limpio(d.nombre, "nombre", LIMITES.nombre) || !/\p{L}.*\p{L}/u.test(d.nombre)) return "Poné tu nombre, solo con letras.";
  if (!texto(d.contacto, LIMITES.contacto) || !(esMail(d.contacto) || esTelefono(d.contacto))) return "Revisá el contacto: dejá un mail o un teléfono con código de área.";
}

// Botón de arrepentimiento: solo lo mínimo, la ley no deja pedir trámites extra
export function validarRetiro(d) {
  const error = errorDePersona(d) || (!limpio(d.detalle, "corto", LIMITES.detalle) && "Revisá qué contrataste: tiene signos que no se aceptan o es muy largo.");
  return error ? { error } : { pedido: { clase: "arrepentimiento", nombre: d.nombre.trim(), contacto: d.contacto, detalle: d.detalle.trim() } };
}
export const redactarRetiro = (p, codigo, dia) => ({
  asunto: `ARREPENTIMIENTO ${codigo}: ${p.nombre}`,
  lineas: [
    ["Código", codigo], ["Recibido", dia], ["Nombre", p.nombre], ["Contacto", p.contacto], ["Qué contrató", p.detalle || "No lo aclaró"],
    ["Qué hacer", "Tenés 24 horas para confirmarle este código por mail o WhatsApp. Si no empezaste el trabajo, devolvé todo lo pagado"],
  ],
});

export const nombreCompleto = (t) => /\p{L}[^ ]* +.*\p{L}[^ ]*\p{L}/u.test(t); // dos palabras, y el apellido de dos letras o más

// Revisa todo el pedido. Devuelve { error } o { pedido } ya limpio.
export function validar(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return { error: "Pedido inválido." };
  if (typeof d.tipo !== "string" || !Object.hasOwn(tipos, d.tipo)) return { error: "Elegí qué necesitás." };
  const conocidos = tipos[d.tipo].extras.map(([t]) => t);
  if (!Array.isArray(d.extras) || d.extras.length > conocidos.length || !d.extras.every((x) => conocidos.includes(x))) return { error: "Hay una opción que no existe." };
  if (!Array.isArray(d.propios) || d.propios.length > LIMITES.propios || !d.propios.every((x) => limpio(x, "corto", LIMITES.propio) && x.trim())) return { error: "Revisá las opciones que agregaste." };
  if (!limpio(d.idea, "texto", LIMITES.idea)) return { error: "Tu idea tiene signos que no se aceptan o es muy larga." };
  if ((d.idea.match(/https?:|www\./gi) ?? []).length > LIMITES.enlaces) return { error: "Dejá como mucho 2 enlaces en tu idea." };
  if (!plazos.includes(d.plazo)) return { error: "Elegí para cuándo lo necesitás." };
  if (!["", "sin"].includes(d.plan) && !planes[d.tipo].niveles.some((n) => n.id === d.plan)) return { error: "Ese plan no existe." };
  const error = errorDePersona(d);
  if (error) return { error };
  if (!nombreCompleto(d.nombre)) return { error: "Poné tu nombre y tu apellido." };

  return { pedido: {
    tipo: d.tipo, extras: [...new Set(d.extras)], propios: d.propios.map((x) => x.trim()), idea: d.idea.trim(),
    plazo: d.plazo, plan: d.plan, nombre: d.nombre.trim(), contacto: d.contacto,
  } };
}

// Arma el mail. Los precios salen de planes.js, nunca de lo que manda el navegador.
export function redactar(p) {
  const { entrega, niveles } = planes[p.tipo];
  const nivel = niveles.find((n) => n.id === p.plan);
  const nombreTipo = tipos[p.tipo].nombre;
  return {
    asunto: `Pedido de ${p.nombre}: ${nombreTipo.toLowerCase()}`,
    lineas: [
      ["Quiere", nombreTipo],
      ["Que tenga", [...p.extras, ...p.propios].join(", ") || "Sin definir"],
      ["Su idea", p.idea || "Prefiere contarla después"],
      ["Plan", nivel ? `${nivel.nombre}, ${pesos(nivel.precio)} (se descuentan del total)` : p.plan === "sin" ? `Sin plan, a convenir. Paga el ${ANTICIPO}% antes de empezar. Se entrega ${entrega}` : "Todavía no lo eligió"],
      ["Para cuándo", p.plazo],
      ["Nombre y apellido", p.nombre],
      ["Contacto", p.contacto],
    ],
  };
}
