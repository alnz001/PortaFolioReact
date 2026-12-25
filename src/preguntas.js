// CÓMO TRABAJO Y PREGUNTAS FRECUENTES. Si cambiás algo acá, revisá que src/legales.js diga lo mismo.
import { ANTICIPO, AVANCE_HORAS, ENTREGA_DIAS } from "./planes.js";

export const etapas = [
  ["Me contás tu idea", "Dejá que fluya, aunque esté desordenada. La anoto y le damos forma juntos."],
  ["Acordamos y arrancamos", `Cerramos por escrito qué incluye, el precio y el plazo. Empiezo con el pago del plan o del ${ANTICIPO}%.`],
  [`Ves un avance en ${AVANCE_HORAS} horas`, "Desde que verifico el pago. Me decís qué te gusta y qué cambiarías."],
  ["Te la entrego", `Por lo general, en ${ENTREGA_DIAS} días hábiles. La revisamos juntos y es tuya.`],
];

export const compromiso = [
  ["Mis errores los arreglo yo", "Sin costo, tengas plan o no."],
  ["Lo tuyo es tuyo", "El dominio y el proyecto quedan para vos."],
  ["Trato directo", "Hablás siempre conmigo, de principio a fin."],
];

// El primer dato de cada una es su dibujo: reloj, ojo, mundo, cambios, escudo, lugar o idea
export const preguntas = [
  ["reloj", "¿Cuánto tarda?", `Por lo general, ${ENTREGA_DIAS} días hábiles desde que verifico el pago y tengo tus textos y fotos. Puede estar antes, y si tu proyecto necesita más dedicación, el plazo se extiende. En las apps lo definimos según lo que lleve. Siempre lo acordamos por escrito antes de empezar.`],
  ["ojo", "¿Cuándo veo el primer avance?", `Dentro de las ${AVANCE_HORAS} horas de verificado el pago te muestro un avance de lo que hablamos.`],
  ["mundo", "¿El dominio es mío?", "Sí, es completamente tuyo. Si más adelante querés seguir con otra persona, te lo llevás."],
  ["cambios", "¿Cuántos cambios puedo pedir?", "Los que incluye tu plan: una ronda en el Económico, tres en el Full y sin límite hasta publicar en el Premium. Sin plan, tenés una ronda. Mi objetivo es que quedes conforme con el resultado."],
  ["escudo", "¿Qué pasa si algo falla?", "Si el error es mío, me hago cargo y lo arreglo sin costo, tengas plan o no. Tampoco se descuenta de los beneficios de tu plan."],
  ["lugar", "¿Podemos vernos en persona?", "Sí. Soy de Capital Federal y trabajo desde mi casa, pero según la zona puedo acercarme a tu local o encontrarnos en un punto intermedio para conversar, anotar todo y armar la idea juntos."],
  ["idea", "¿Y si todavía no tengo clara la idea?", "No hace falta. Contame qué hacés y qué te gustaría lograr, y la construimos a partir de ahí."],
];
