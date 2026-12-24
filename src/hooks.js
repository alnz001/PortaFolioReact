import { useEffect, useRef, useState } from "react";

export const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Marca data-activo mientras la sección se ve. Lo que no se ve, no gasta.
export function useVisible(opciones) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [visto, setVisto] = useState(false);
  const margen = opciones?.margen ?? "0px";
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setVisto(true);
    }, { rootMargin: margen });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [margen]);
  return { ref, visible, visto };
}

// Escribe y borra frases, letra por letra.
export function useMaquina(frases, { activo = true, escribir = 70, borrar = 32, pausa = 1900 } = {}) {
  const [estado, setEstado] = useState({ i: 0, n: 0, borrando: false });
  const frase = frases[estado.i % frases.length];
  useEffect(() => {
    if (!activo || sinMovimiento()) return;
    const { i, n, borrando } = estado;
    let espera = borrando ? borrar : escribir;
    let sigue = { i, n: n + (borrando ? -1 : 1), borrando };
    if (!borrando && n === frase.length) { espera = pausa; sigue = { i, n, borrando: true }; }
    if (borrando && n === 0) { espera = 300; sigue = { i: (i + 1) % frases.length, n: 0, borrando: false }; }
    const id = setTimeout(() => setEstado(sigue), espera);
    return () => clearTimeout(id);
  }, [estado, activo, frase, frases, escribir, borrar, pausa]);
  return sinMovimiento() ? frase : frase.slice(0, estado.n);
}

// "bien" apenas el dato es válido. "mal" recién al salir del campo o al dejar de escribir, para no retar a quien va por la mitad.
export function useRevision(valor, valido) {
  const [revisado, setRevisado] = useState("");
  useEffect(() => {
    const id = setTimeout(() => setRevisado(valor), 1000);
    return () => clearTimeout(id);
  }, [valor]);
  const estado = !valor.trim() ? "" : valido ? "bien" : revisado === valor ? "mal" : "";
  return { estado, revisar: () => setRevisado(valor) };
}
