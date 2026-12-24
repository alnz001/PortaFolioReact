// Manda el pedido al servidor (api/pedido.js), que lo controla de nuevo antes de enviarlo.
// Clave pública del captcha. Sin configurar usa la de prueba de Cloudflare, que NO protege.
export const CLAVE_CAPTCHA = import.meta.env.VITE_TURNSTILE_SITE || "1x00000000000000000000AA";
export const EN_PRUEBA = !import.meta.env.VITE_TURNSTILE_SITE;

export async function enviarPedido(datos, espera = 1700) {
  const minimo = new Promise((listo) => setTimeout(listo, espera)); // lo que tarda el colectivo en irse
  let r;
  try {
    r = await fetch("/api/pedido", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(15000),
    });
  } catch { throw new Error("No hay conexión. Probá de nuevo o escribime por WhatsApp."); }
  const respuesta = await r.json().catch(() => null);
  if (!respuesta?.ok) throw new Error(respuesta?.error || "No se pudo enviar. Probá de nuevo o escribime por WhatsApp.");
  await minimo;
  return respuesta;
}
