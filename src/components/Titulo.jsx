import { useVisible } from "../hooks.js";

// Título que se escribe solo al aparecer. El espacio ya está reservado: nada salta.
export default function Titulo({ children }) {
  const { ref, visto } = useVisible({ margen: "0px 0px -12% 0px" });
  let n = 0;
  return (
    <h2 ref={ref} className={visto ? "escrito ya" : "escrito"} aria-label={children}>
      {children.split(" ").map((palabra, p) => (
        <span key={p} aria-hidden="true">
          <span className="palabra">
            {[...palabra].map((l, i) => <i key={i} style={{ "--n": n++ }}>{l}</i>)}
          </span>{" "}
        </span>
      ))}
    </h2>
  );
}
