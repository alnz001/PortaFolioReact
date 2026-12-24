import { useMaquina } from "../hooks.js";
import { cartel } from "../datos.js";

function Rueda({ lugar }) {
  return (
    <svg className={`rueda gira ${lugar}`} viewBox="-50 -50 100 100">
      <circle r="47" fill="var(--goma)" />
      <circle r="28" fill="var(--chapa)" stroke="var(--azul)" strokeWidth="5" />
      <path d="M0-22V22M-22 0H22M-15-15 15 15M15-15-15 15" stroke="var(--azul)" strokeWidth="4" />
      <circle r="8" fill="var(--azul)" />
    </svg>
  );
}

function Ventana({ x, w = 116 }) {
  return (
    <g>
      <rect x={x} y="122" width={w} height="84" rx="10" fill="var(--marco)" />
      <path d={`M${x + 8} 130h${w - 16}v68h-${w - 16}z`} fill="var(--vidrio)" />
      <path d={`M${x + w - 8} 144v54h-60z`} fill="var(--vidrio2)" />
    </g>
  );
}

export default function Colectivo({ activo = true }) {
  const texto = useMaquina(cartel, { activo, escribir: 90, pausa: 1700 });
  return (
    <div className="colectivo">
      <div className="faros" />
      <div className="cuerpo">
        <svg viewBox="0 0 1100 380">
          <path d="M52 316V62q0-34 34-34h878q46 0 62 44l34 128q6 22 6 44v72z" fill="var(--azul)" />
          <path d="M52 262h1014v54H52z" fill="var(--azul2)" />
          <path d="M52 108V62q0-34 34-34h878q46 0 62 44l10 36z" fill="var(--techo)" />
          <path d="M52 226h1010l3 12H52z" fill="var(--techo)" />
          <rect x="500" y="40" width="505" height="62" rx="8" fill="#000" />
          <text x="90" y="86" className="linea">alandev</text>
          {[84, 212, 340, 468].map((x) => <Ventana key={x} x={x} />)}
          <rect x="612" y="118" width="116" height="194" rx="10" fill="var(--marco)" />
          <path d="M622 128h44v174h-44zM674 128h44v174h-44z" fill="var(--vidrio)" />
          <path d="M666 210v92h-44zM718 210v92h-44z" fill="var(--vidrio2)" />
          <Ventana x={752} w={120} />
          <path d="M896 122h140l24 84H896z" fill="var(--marco)" />
          <path d="M904 130h126l20 68H904z" fill="var(--vidrio)" />
          <path d="M940 198q0-28 26-30-14-6-14-20 0-16 17-16t17 16q0 14-13 20 26 4 26 30z" fill="var(--marco)" />
          <path d="M1008 198l12-34" stroke="var(--marco)" strokeWidth="6" strokeLinecap="round" />
          <path d="M1040 248h26v30h-26q-10-15 0-30z" fill="#fff" />
          <path d="M330 292c30-34 58-30 60-10 1 14-20 14-18 2M330 292c-30-34-58-30-60-10-1 14 20 14 18 2M330 292c60 10 90 4 118-18M330 292c-60 10-90 4-118-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <path d="M112 318a62 62 0 0 1 124 0zM808 318a62 62 0 0 1 124 0z" fill="var(--marco)" />
        </svg>
        <span className="led">{texto}<b>_</b></span>
      </div>
      <Rueda lugar="atras" />
      <Rueda lugar="adelante" />
    </div>
  );
}
