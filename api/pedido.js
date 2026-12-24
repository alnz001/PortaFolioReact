// Recibe los pedidos. Corre en el servidor de Vercel, así que nadie puede saltearlo desde el navegador.
//
// Variables de entorno (Vercel > Settings > Environment Variables; ver .env.example):
//   TURNSTILE_SECRET  clave secreta del captcha
//   RESEND_API_KEY    clave del servicio de mail
//   MAIL_DESTINO      tu mail, donde llegan los pedidos (nunca aparece en la página)
// Sin las dos de mail, el pedido se controla igual pero NO se envía: queda en modo de prueba.
import { createHash } from "node:crypto";
import { esMail, redactar, redactarRetiro, validar, validarRetiro } from "../src/validar.js";

const MAX_BYTES = 8 * 1024;
const VENTANA = 10 * 60 * 1000;
const POR_IP = 5; // intentos cada 10 minutos
const TOPE_MAILS = 30; // mails por hora en total, para que nunca te inunden
const CLAVE_DE_PRUEBA = "1x0000000000000000000000000000000AA"; // pública, de la documentación de Cloudflare

// Memoria de cada instancia del servidor. El límite global se pone además en el firewall de Vercel.
const intentos = new Map();
const repetidos = new Map();
let mails = [];

const responder = (estado, datos, extra) => Response.json(datos, { status: estado, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra } });
const rechazar = (estado, error, extra) => responder(estado, { ok: false, error }, extra);

function pasoElLimite(ip, ahora) {
  if (intentos.size > 5000) for (const [k, v] of intentos) if (ahora - v.at(-1) > VENTANA) intentos.delete(k);
  if (intentos.size > 20000) return true;
  const lista = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA);
  if (lista.length >= POR_IP) return true;
  lista.push(ahora);
  intentos.set(ip, lista);
  return false;
}

// Corta la lectura apenas se pasa del máximo, aunque mientan en Content-Length
async function leerCuerpo(request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return null;
  if (!request.body) return "";
  const partes = [];
  let total = 0;
  for await (const parte of request.body) {
    total += parte.length;
    if (total > MAX_BYTES) return null;
    partes.push(parte);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(partes));
}

async function esHumano(token, ip, host) {
  const secreta = process.env.TURNSTILE_SECRET || CLAVE_DE_PRUEBA;
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: secreta, response: token, ...(ip !== "local" && { remoteip: ip }) }),
    signal: AbortSignal.timeout(5000),
  });
  const v = await r.json();
  if (v.success !== true) return false;
  return secreta === CLAVE_DE_PRUEBA || (v.action === "pedido" && v.hostname === host.split(":")[0]);
}

async function mandarMail(mail, contacto, huella) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": huella },
    // Texto plano, nunca HTML. El destinatario es fijo: nadie puede usar el formulario para escribirle a otro.
    body: JSON.stringify({
      from: process.env.MAIL_ORIGEN || "Portafolio <onboarding@resend.dev>",
      to: [process.env.MAIL_DESTINO],
      subject: mail.asunto,
      text: mail.lineas.map(([a, b]) => `${a}: ${b}`).join("\n\n"),
      ...(esMail(contacto) && { reply_to: contacto }),
    }),
    signal: AbortSignal.timeout(6000),
  });
  if (!r.ok) throw new Error(`mail ${r.status}`);
}

export async function POST(request) {
  const ahora = Date.now();
  const ip = request.headers.get("x-real-ip") || "local";
  const host = request.headers.get("host") || "";

  // 1. Lo más barato primero: solo pedidos que salgan de esta misma página
  let origen = "";
  try { origen = new URL(request.headers.get("origin")).host; } catch { /* sin origen válido */ }
  if (!host || origen !== host) return rechazar(403, "Origen no permitido.");
  if (!/^application\/json\b/i.test(request.headers.get("content-type") || "")) return rechazar(415, "Formato no permitido.");

  // 2. Límite por persona
  if (pasoElLimite(ip, ahora)) return rechazar(429, "Hiciste muchos intentos. Esperá 10 minutos o escribime por WhatsApp.", { "Retry-After": "600" });

  // 3. Tamaño y contenido
  let datos;
  try {
    const crudo = await leerCuerpo(request);
    if (crudo === null) return rechazar(413, "El pedido es demasiado grande.");
    datos = JSON.parse(crudo);
  } catch { return rechazar(400, "Pedido inválido."); }
  if (datos?.trampa !== "") return rechazar(400, "No pudimos validar el envío.");
  const esRetiro = datos.clase === "arrepentimiento";
  const { error, pedido } = esRetiro ? validarRetiro(datos) : validar(datos);
  if (error) return rechazar(422, error);

  // 4. Repetidos
  const dia = new Date(ahora).toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" });
  const conMail = Boolean(process.env.RESEND_API_KEY && process.env.MAIL_DESTINO);
  const huella = createHash("sha256").update(JSON.stringify(esRetiro ? { ...pedido, dia } : pedido)).digest("hex");
  // El código sale del contenido: si alguien reintenta el mismo día, recibe el mismo
  const codigo = esRetiro ? `ARR-${huella.slice(0, 8).toUpperCase()}` : undefined;
  for (const [k, t] of repetidos) if (ahora - t > VENTANA) repetidos.delete(k);
  if (repetidos.has(huella) && esRetiro) return responder(200, { ok: true, prueba: !conMail, codigo });
  if (repetidos.has(huella)) return rechazar(409, "Ese pedido ya llegó, no hace falta mandarlo de nuevo.");

  // 5. Captcha, verificado directo con Cloudflare
  if (conMail && !process.env.TURNSTILE_SECRET) {
    console.error("Falta TURNSTILE_SECRET: no se envían mails sin captcha real.");
    return rechazar(503, "El envío no está disponible. Escribime por WhatsApp.");
  }
  if (typeof datos.token !== "string" || !datos.token || datos.token.length > 2048) return rechazar(400, "Falta la verificación de que no sos un robot.");
  try {
    if (!(await esHumano(datos.token, ip, host))) return rechazar(403, "La verificación venció o no es válida. Hacela de nuevo.");
  } catch { return rechazar(503, "No pudimos hacer la verificación. Probá de nuevo o escribime por WhatsApp."); }

  // 6. Envío
  const mail = esRetiro ? redactarRetiro(pedido, codigo, dia) : redactar(pedido);
  if (conMail) {
    mails = mails.filter((t) => ahora - t < 60 * 60 * 1000);
    if (mails.length >= TOPE_MAILS) return rechazar(503, "Hay muchos pedidos en este momento. Escribime por WhatsApp.");
    mails.push(ahora);
    try { await mandarMail(mail, pedido.contacto, huella); } catch (e) {
      console.error("No salió el mail:", e.message); // sin datos del cliente en los registros
      return rechazar(502, "No se pudo enviar. Probá de nuevo o escribime por WhatsApp.");
    }
  }
  repetidos.set(huella, ahora);
  return responder(200, { ok: true, prueba: !conMail, mail, codigo });
}
