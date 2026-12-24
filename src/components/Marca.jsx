// Tilde verde si el dato está bien, X roja si algo está mal
export default function Marca({ estado }) {
  if (!estado) return null;
  return (
    <svg key={estado} className={`sello-dato ${estado}`} viewBox="0 0 24 24" width="30" height="30" role="img" aria-label={estado === "bien" ? "Está bien" : "Hay algo mal"}>
      <circle cx="12" cy="12" r="11" />
      <path pathLength="1" d={estado === "bien" ? "m7 12.5 3.500 3.500L17 8.500" : "m8 8 8 8M16 8l-8 8"} />
    </svg>
  );
}
