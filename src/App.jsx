import { Suspense, lazy, useEffect, useState } from "react";
import { siGithub, siInstagram, siWhatsapp } from "simple-icons";
import Tema from "./components/Tema.jsx";
import Inicio from "./components/Inicio.jsx";
import Proyectos from "./components/Proyectos.jsx";
import Planes from "./components/Planes.jsx";
import Logo from "./components/Logo.jsx";
import Preguntas from "./components/Preguntas.jsx";
import Pedido from "./components/Pedido.jsx";
import SobreMi from "./components/SobreMi.jsx";
import Icono from "./components/Icono.jsx";
import { GITHUB, INSTAGRAM, WHATSAPP } from "./datos.js";

const Legales = lazy(() => import("./components/Legales.jsx")); // se descarga recién al abrirlo
const enLink = () => ["terminos", "arrepentimiento"].find((x) => location.hash === `#${x}`);

const redes = [
  ["WhatsApp", `https://wa.me/${WHATSAPP}`, siWhatsapp],
  ["Instagram", INSTAGRAM, siInstagram],
  ["GitHub", GITHUB, siGithub],
];

export default function App() {
  const [tipo, setTipo] = useState("web");
  const [plan, setPlan] = useState("");
  const [legal, setLegal] = useState(enLink);
  useEffect(() => {
    const alCambiar = () => setLegal(enLink());
    addEventListener("hashchange", alCambiar);
    return () => removeEventListener("hashchange", alCambiar);
  }, []);
  function cerrarLegal() {
    history.replaceState(null, "", location.pathname + location.search);
    setLegal(undefined);
  }
  return (
    <>
      <header className="barra">
        <Logo />
        <nav aria-label="Secciones">
          <a href="#proyectos">Proyectos</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
          <a href="#pedido">Tu idea</a>
          <a href="#sobre-mi">Sobre mí</a>
        </nav>
        <Tema />
        <div className="avance" aria-hidden="true"><i /><svg viewBox="0 0 40 18"><path d="M1 15V4q0-3 3-3h29q3 0 4 4l2 6v4z" fill="var(--azul)" /><path d="M5 4h7v5H5zM14 4h7v5h-7zM23 4h9l2 5H23z" fill="#fff" /><circle cx="10" cy="15" r="3" fill="var(--tinta)" /><circle cx="30" cy="15" r="3" fill="var(--tinta)" /></svg></div>
      </header>
      <main>
        <Inicio />
        <Proyectos pedir={setTipo} />
        <Planes tipo={tipo} setTipo={setTipo} plan={plan} setPlan={setPlan} />
        <Preguntas />
        <Pedido tipo={tipo} setTipo={setTipo} plan={plan} setPlan={setPlan} />
        <SobreMi />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} AlanDev, Argentina</span>
        <nav className="links" aria-label="Legales">
          <a href="#terminos">Términos y condiciones</a>
          <a className="boton borde" href="#arrepentimiento">Botón de arrepentimiento</a>
        </nav>
        <nav className="redes" aria-label="Redes">
          {redes.map(([nombre, link, icono]) => (
            <a key={nombre} href={link} target="_blank" rel="noreferrer" aria-label={nombre} title={nombre}><Icono de={icono} tam={26} /></a>
          ))}
        </nav>
      </footer>
      {legal && <Suspense fallback={null}><Legales ver={legal} cerrar={cerrarLegal} /></Suspense>}
    </>
  );
}
