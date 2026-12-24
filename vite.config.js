import { readFileSync } from "node:fs";
import { Readable } from "node:stream";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { POST } from "./api/pedido.js";

// "npm run preview" usa las mismas cabeceras de seguridad que Vercel, para probarlas en local
const { headers } = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url)));
const seguras = Object.fromEntries(headers[0].headers.map((h) => [h.key, h.value]));
try { process.loadEnvFile(".env.local"); } catch { /* sin claves: modo de prueba */ }

// Hace andar api/pedido.js en tu compu, igual que en Vercel
function servidorLocal() {
  const usar = (server) => {
    server.middlewares.use("/api/pedido", async (req, res) => {
      if (req.method !== "POST") return res.writeHead(405, { Allow: "POST" }).end();
      try {
        const r = await POST(new Request(`http://${req.headers.host}/api/pedido`, { method: "POST", headers: req.headers, body: Readable.toWeb(req), duplex: "half" }));
        res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
      } catch { res.writeHead(400).end(); }
    });
  };
  return { name: "servidor-local", configureServer: usar, configurePreviewServer: usar };
}

export default defineConfig({
  plugins: [react(), servidorLocal()],
  build: { assetsInlineLimit: 0 }, // sin archivos incrustados: la política de seguridad es más estricta
  preview: { headers: seguras },
});
