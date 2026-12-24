// Cada plan viaja en lo suyo: bici, colectivo o cohete. Miran a la derecha y miden 48 x 30.
const Rueda = ({ x, r = 6 }) => (
  <g className="v-rueda" style={{ transformOrigin: `${x}px ${29 - r}px` }}>
    <circle cx={x} cy={29 - r} r={r - 1} fill="none" stroke="currentColor" strokeWidth="2" />
    <path d={`M${x - r + 1} ${29 - r}h${2 * r - 2}M${x} ${30 - 2 * r}v${2 * r - 2}`} stroke="currentColor" strokeWidth="1.2" />
  </g>
);

export default function Vehiculo({ plan }) {
  return (
    <svg className="vehiculo" viewBox="0 0 48 30" width="48" height="30" aria-hidden="true">
      {plan === "economico" && (
        <>
          <Rueda x={11} r={8} /><Rueda x={37} r={8} />
          <path d="M11 21 17 11h15l-9 10zM17 11l6 10M37 21 31 6h5M13 8h8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {plan === "full" && (
        <>
          <g className="v-caja">
            <path d="M2 7a4 4 0 0 1 4-4h33c3 0 4 2 5 5l2 8v8H2z" fill="currentColor" />
            <path d="M6 8h7v6H6zM16 8h7v6h-7zM26 8h7v6h-7zM36 8h4l2 6h-6z" fill="var(--hueco)" />
          </g>
          <circle cx="12" cy="24" r="6.5" fill="var(--hueco)" /><circle cx="36" cy="24" r="6.5" fill="var(--hueco)" />
          <Rueda x={12} r={5.5} /><Rueda x={36} r={5.5} />
        </>
      )}
      {plan === "premium" && (
        <>
          <path className="v-fuego" d="M13 10 1 15l12 5z" fill="var(--fuego)" />
          <path d="M13 8h17c8 0 14 4 17 7-3 3-9 7-17 7H13z" fill="currentColor" />
          <path d="M22 8 12 1v7zM22 22l-10 7v-7z" fill="currentColor" />
          <circle cx="31" cy="15" r="3.6" fill="var(--hueco)" />
        </>
      )}
    </svg>
  );
}
