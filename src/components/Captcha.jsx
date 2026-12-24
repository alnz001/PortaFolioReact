import { useEffect, useRef, useState } from "react";
import { CLAVE_CAPTCHA } from "../enviar.js";

let carga;
function cargar() {
  carga ??= new Promise((bien, mal) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? bien(window.turnstile) : mal(new Error("captcha")));
    s.onerror = () => { s.remove(); carga = undefined; mal(new Error("captcha")); };
    document.head.append(s);
  });
  return carga;
}

// Captcha de Cloudflare. Se descarga recién al llegar a este paso.
export default function Captcha({ alCambiar }) {
  const caja = useRef(null);
  const [fallo, setFallo] = useState(false);
  useEffect(() => {
    let vivo = true, id, api;
    cargar().then((t) => {
      if (!vivo) return;
      api = t;
      id = t.render(caja.current, {
        sitekey: CLAVE_CAPTCHA,
        action: "pedido",
        language: "es",
        size: "flexible",
        theme: document.documentElement.dataset.tema === "claro" ? "light" : "dark",
        "refresh-expired": "auto",
        callback: (token) => { setFallo(false); alCambiar(token); },
        "expired-callback": () => alCambiar(""),
        "error-callback": () => { alCambiar(""); setFallo(true); return true; },
      });
    }).catch(() => vivo && setFallo(true));
    return () => { vivo = false; alCambiar(""); if (id) api.remove(id); };
  }, [alCambiar]);
  return (
    <div className="captcha">
      <div ref={caja} />
      {fallo && <p className="nota">No cargó la verificación. Revisá tu conexión o el bloqueador de anuncios, o escribime por WhatsApp.</p>}
    </div>
  );
}
