import { siCss, siExpo, siFirebase, siGit, siHtml5, siJavascript, siPython, siReact, siSass, siTailwindcss, siTypescript, siVite } from "simple-icons";
import Titulo from "./Titulo.jsx";
import Icono from "./Icono.jsx";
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
            <p>
              Trabajo desde Argentina con emprendedores y pequeñas empresas. Me formé de manera autodidacta y
              con cursos de desarrollo web, y hoy hago desde la página de un negocio hasta apps para celular.
            </p>
            <p>Busco que cada proyecto se vea bien, cargue rápido y sea cómodo en cualquier pantalla.</p>
          </div>
        </div>
        <dl className="cifras">
          <div><dt>años de experiencia</dt><dd>3</dd></div>
          <div><dt>proyectos completados</dt><dd>+15</dd></div>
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
