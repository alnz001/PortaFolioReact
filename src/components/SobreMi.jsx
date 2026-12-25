import { siCss, siExpo, siFirebase, siGit, siHtml5, siJavascript, siPython, siReact, siSass, siTailwindcss, siTypescript, siVite } from "simple-icons";
import Titulo from "./Titulo.jsx";
import Icono from "./Icono.jsx";
import { CIUDAD, EDAD } from "../datos.js";
import { useVisible } from "../hooks.js";

// Para poner tu foto: guardala como src/img/foto.jpg (también sirve .png o .webp)
const foto = Object.values(import.meta.glob("../img/foto.{jpg,jpeg,png,webp}", { eager: true, import: "default" }))[0];
const logos = [siReact, siJavascript, siTypescript, siTailwindcss, siHtml5, siCss, siSass, siExpo, siFirebase, siPython, siGit, siVite];

export default function SobreMi() {
  const { ref, visible } = useVisible();
  return (
    <section className="franja sobre" id="sobre-mi" ref={ref} data-activo={visible}>
      <div className="ancho">
        <div className="persona">
          <div className="retrato">
            <i className="aro gira" aria-hidden="true" />
            {foto ? <img src={foto} alt="Alan" width="160" height="160" /> : <span role="img" aria-label="Alan">A</span>}
          </div>
          <div>
            <Titulo>Alan, desarrollador web freelance</Titulo>
            <ul className="soy">
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21h16v-8H4zM4 16.5c2.7 2 5.3-2 8 0s5.3-2 8 0M12 13V9" /><path className="llamita" d="M12 3c2 2.3 1.5 4 0 4s-2-1.7 0-4z" /></svg>{EDAD} años</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path className="alfiler" d="M12 20s7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 7 11 7 11zM12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" /><path d="M7 22h10" /></svg>{CIUDAD}</li>
            </ul>
            <p>
              Trabajo con emprendedores y pequeñas empresas. Me formé de manera autodidacta y
              con cursos de desarrollo web, y hoy hago desde la página de un negocio hasta apps para celular.
            </p>
            <p>Busco que cada proyecto se vea bien, cargue rápido y sea cómodo en cualquier pantalla.</p>
          </div>
        </div>
        <dl className="cifras">
          <div><dt>años de experiencia</dt><dd>3</dd></div>
          <div><dt>proyectos completados</dt><dd>+10</dd></div>
          <div><dt>diseño, código y publicación</dt><dd>De punta a punta</dd></div>
        </dl>
      </div>
      <div className="cinta" aria-label={`Trabajo con ${logos.map((l) => l.title).join(", ")}`} role="img">
        <div className="corre">
          {[...logos, ...logos].map((l, i) => <span key={i}><Icono de={l} tam={34} />{l.title}</span>)}
        </div>
      </div>
    </section>
  );
}
