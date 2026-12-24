// Dibujo de cada pieza, en una grilla de 100 x 56
const c = "var(--b1)", s = "var(--b2)", a = "var(--azul)";
const piezas = {
  galeria: <><rect x="4" y="6" width="44" height="44" rx="4" fill={s} /><path d="M4 46l14-18 12 13 7-7 11 12v4H4z" fill={a} /><circle cx="37" cy="17" r="5" fill={c} /><rect x="52" y="6" width="44" height="20" rx="4" fill={a} /><rect x="52" y="30" width="44" height="20" rx="4" fill={s} /></>,
  form: <><rect x="4" y="6" width="92" height="11" rx="3" fill={s} /><rect x="4" y="21" width="92" height="11" rx="3" fill={s} /><rect x="4" y="37" width="40" height="13" rx="4" fill={a} /></>,
  chat: <><path d="M4 12q0-6 6-6h46q6 0 6 6v10q0 6-6 6H16l-8 7v-7q-4-1-4-6z" fill={s} /><path d="M96 30q0-5-6-5H48q-6 0-6 5v11q0 6 6 6h36l8 6v-7q4-1 4-5z" fill={a} /><path d="M14 17h34M52 36h32" stroke={c} strokeWidth="3" strokeLinecap="round" /></>,
  mapa: <><rect x="4" y="6" width="92" height="44" rx="4" fill={s} /><path d="M4 34l30-12 26 14 36-20M36 6v44" stroke={c} strokeWidth="3" fill="none" /><path d="M66 12a9 9 0 0 1 9 9c0 7-9 15-9 15s-9-8-9-15a9 9 0 0 1 9-9z" fill={a} /><circle cx="66" cy="21" r="3.4" fill="#fff" /></>,
  calendario: <><rect x="4" y="6" width="92" height="10" rx="3" fill={a} />{Array.from({ length: 18 }, (_, i) => <rect key={i} x={4 + (i % 6) * 15.7} y={20 + Math.floor(i / 6) * 11} width="13" height="8" rx="2" fill={i === 8 || i === 15 ? a : s} />)}</>,
  texto: <><rect x="4" y="6" width="56" height="8" rx="3" fill={a} />{[20, 29, 38, 47].map((y, i) => <rect key={y} x="4" y={y} width={92 - (i % 3) * 14} height="4" rx="2" fill={s} />)}</>,
  grilla: <>{[0, 1, 2].map((i) => <g key={i}><rect x={4 + i * 32} y="6" width="28" height="30" rx="4" fill={i === 1 ? a : s} /><rect x={4 + i * 32} y="40" width="20" height="4" rx="2" fill={s} /><rect x={4 + i * 32} y="47" width="12" height="4" rx="2" fill={a} /></g>)}</>,
  carrito: <><path d="M10 12h10l8 24h30l7-18H24" fill="none" stroke={a} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /><circle cx="32" cy="45" r="4.5" fill={a} /><circle cx="53" cy="45" r="4.5" fill={a} /><rect x="72" y="14" width="24" height="5" rx="2" fill={s} /><rect x="72" y="24" width="24" height="5" rx="2" fill={s} /><rect x="72" y="35" width="24" height="12" rx="4" fill={a} /></>,
  cupon: <><path d="M4 10h92v12a6 6 0 0 0 0 12v12H4V34a6 6 0 0 0 0-12z" fill={a} /><path d="M66 12v32" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" /><path d="M24 38l20-20M26 21h.1M42 35h.1" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>,
  grafico: <><rect x="4" y="6" width="92" height="44" rx="4" fill={s} />{[14, 22, 17, 30, 36].map((h, i) => <rect key={i} x={13 + i * 16} y={46 - h} width="10" height={h} rx="2" fill={i > 2 ? a : c} />)}</>,
  usuario: <><circle cx="22" cy="20" r="12" fill={a} /><path d="M4 50q0-16 18-16t18 16z" fill={a} /><rect x="50" y="12" width="46" height="8" rx="3" fill={s} /><rect x="50" y="26" width="34" height="5" rx="2" fill={s} /><rect x="50" y="37" width="28" height="12" rx="5" fill={a} /></>,
  lista: <>{[8, 23, 38].map((y, i) => <g key={y}><rect x="4" y={y} width="11" height="11" rx="3" fill={i < 2 ? a : s} /><rect x="22" y={y + 3} width={50 - i * 8} height="5" rx="2" fill={s} /><rect x="82" y={y + 3} width="14" height="5" rx="2" fill={a} /></g>)}</>,
  estrella: <>{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${12 + i * 19} 19)`} d="M0-9l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L0 5l-5.600 3 1.300-6.200L-9-2.500l6.300-.7z" fill={i < 4 ? a : s} />)}<rect x="4" y="36" width="80" height="5" rx="2" fill={s} /><rect x="4" y="46" width="52" height="5" rx="2" fill={s} /></>,
  video: <><rect x="4" y="6" width="92" height="44" rx="5" fill={s} /><circle cx="50" cy="26" r="12" fill={a} /><path d="M46 20l10 6-10 6z" fill="#fff" /><path d="M10 45h80" stroke={c} strokeWidth="2.500" /><circle cx="36" cy="45" r="3" fill={a} /></>,
  pregunta: <>{[6, 22, 38].map((y, i) => <g key={y}><rect x="4" y={y} width="92" height="12" rx="4" fill={i ? s : a} /><path d={i ? `M84 ${y + 6}h6M87 ${y + 3}v6` : `M84 ${y + 6}h6`} stroke="#fff" strokeWidth="2" /></g>)}</>,
  idioma: <><rect x="4" y="16" width="92" height="24" rx="12" fill={s} /><rect x="4" y="16" width="46" height="24" rx="12" fill={a} /><circle cx="27" cy="28" r="5" fill="#fff" /><circle cx="73" cy="28" r="5" fill={c} /></>,
  buscar: <><rect x="4" y="6" width="92" height="16" rx="8" fill={s} /><circle cx="15" cy="13" r="4" fill="none" stroke={a} strokeWidth="3" /><path d="M18 16l4 4" stroke={a} strokeWidth="3" strokeLinecap="round" /><rect x="4" y="29" width="50" height="6" rx="2" fill={a} /><rect x="4" y="40" width="86" height="4" rx="2" fill={s} /><rect x="4" y="48" width="70" height="4" rx="2" fill={s} /></>,
  talles: <>{[0, 1, 2, 3].map((i) => <rect key={i} x={4 + i * 24} y="6" width="20" height="18" rx="4" fill={i === 1 ? a : s} />)}{[a, s, c, "#fff"].map((f, i) => <circle key={i} cx={14 + i * 24} cy="40" r="8" fill={f} stroke={s} strokeWidth="2" />)}</>,
  corazon: <><rect x="4" y="6" width="40" height="44" rx="5" fill={s} /><path d="M72 46C54 34 52 26 54 20c3-8 14-8 18 0 4-8 15-8 18 0 2 6 0 14-18 26z" fill={a} /></>,
  candado: <><path d="M38 26v-7a12 12 0 0 1 24 0v7" fill="none" stroke={c} strokeWidth="5" /><rect x="30" y="25" width="40" height="26" rx="6" fill={a} /><circle cx="50" cy="38" r="4" fill="#fff" /></>,
  nube: <><path d="M26 44a13 13 0 0 1 0-26 18 18 0 0 1 34-3 14 14 0 0 1 14 29z" fill={s} /><path d="M40 32l7 7 14-15" fill="none" stroke={a} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></>,
  propia: <><rect x="6" y="8" width="88" height="40" rx="6" fill="none" stroke={a} strokeWidth="3" strokeDasharray="7 5" /><path d="M50 18v20M40 28h20" stroke={a} strokeWidth="5" strokeLinecap="round" /></>,
  aviso: <><rect x="4" y="8" width="92" height="18" rx="6" fill={a} /><circle cx="15" cy="17" r="4.5" fill="#fff" /><path d="M26 17h44" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><rect x="10" y="31" width="80" height="15" rx="6" fill={s} /></>,
};

export default function Boceto({ tipo, extras, nombre }) {
  return (
    <div className={`boceto ${tipo === "app" ? "esapp" : ""}`} role="img" aria-label={`Boceto con ${extras.length} secciones elegidas`}>
      <div className="cromo"><i /><i /><i /><span>{nombre.trim() ? `Proyecto de ${nombre.trim()}` : "Tu proyecto"}</span></div>
      <div className={`lienzo ${extras.length > 6 ? "muchas" : ""}`}>
        <div className="tapa" key={tipo}><b /><b /><em /></div>
        {extras.map(([titulo, dibujo]) => (
          <div className="pieza" key={tipo + titulo}><svg viewBox="0 0 100 56">{piezas[dibujo]}</svg><small>{titulo}</small></div>
        ))}
        {!extras.length && <p>Elegí qué querés que tenga y va apareciendo acá.</p>}
      </div>
    </div>
  );
}
