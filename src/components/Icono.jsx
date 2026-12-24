export default function Icono({ de, tam = 24 }) {
  return <svg viewBox="0 0 24 24" width={tam} height={tam} fill="currentColor" aria-hidden="true"><path d={de.path} /></svg>;
}
