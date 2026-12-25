// TÉRMINOS Y CONDICIONES. Es un texto de base: hacelo revisar por un abogado antes de publicarlo.
import { ANTICIPO, AVANCE_HORAS, DESCUENTO_RENOVAR, ENTREGA_DIAS } from "./planes.js";

// Datos de quién vende: la ley pide mostrarlos antes de contratar. Los que están vacíos no aparecen.
export const titular = { "Nombre completo": "", CUIT: "", Domicilio: "", Mail: "", "Horario de atención": "" };
export const vigencia = "24 de diciembre de 2026";

export const terminos = [
  ["Cómo se contrata", [
    "Mandar el pedido desde esta página es gratis y no te compromete a nada: es una consulta.",
    "La contratación empieza cuando acordamos por escrito, por WhatsApp o mail, qué incluye tu proyecto, el precio final y el plazo, y pagás el plan o, si no elegís uno, el anticipo.",
    "Navegar por esta página no significa aceptar estos términos. Te los paso antes de que pagues para que los leas y los guardes.",
  ]],
  ["Precios y planes", [
    "Los precios están en pesos argentinos. Los que dicen “desde” son orientativos: el precio final es el que acordamos por escrito.",
    "Lo que pagás por el plan se descuenta entero del total del proyecto.",
    `Si preferís no tomar un plan y acordar todo por WhatsApp, para empezar se paga el ${ANTICIPO}% del total. El resto se paga como lo acordemos por escrito.`,
    "Una vez acordado el precio, no cambia, salvo que pidas algo que no estaba incluido. En ese caso te paso el costo antes y decidís vos.",
  ]],
  ["Qué incluye cada plan", [
    "Cada plan incluye lo que figura en su tarjeta: dominio, hosting, rondas de cambios y soporte, por el tiempo indicado.",
    "Si no elegís un plan, tu proyecto incluye una ronda de cambios.",
    "Si algo de lo que entregué falla por un error mío, lo arreglo sin costo, tengas plan o no. No se descuenta de las rondas de cambios ni de los demás beneficios.",
    "El soporte es la ayuda para usar tu proyecto y resolver dudas durante el tiempo indicado. Las funciones nuevas se presupuestan aparte.",
    "Si tu plan incluye un dominio, el dominio es tuyo.",
  ]],
  ["Cuando termina el tiempo de tu plan", [
    `Si querés seguir con el mismo plan, lo renovás con un ${DESCUENTO_RENOVAR}% de descuento sobre su precio vigente. La renovación cubre el hosting, las copias de seguridad y el soporte por el mismo tiempo que trae el plan.`,
    "Si querés cambiar a otro plan, pagás el precio común de ese plan, sin descuento.",
    "El dominio se renueva una vez por año. Te aviso el costo antes de que venza.",
    "Nada se renueva ni se cobra solo: te aviso antes y decidís vos. Si no seguís, el proyecto sigue siendo tuyo y te paso los archivos.",
  ]],
  ["Cuándo empieza el trabajo", [
    `No avanzo con el proyecto sin el pago previo: el del plan, o el ${ANTICIPO}% del total si no elegiste uno. Primero verifico que la transferencia se haya acreditado.`,
    "Con el pago verificado, te pido que me confirmes por escrito que querés arrancar. Recién ahí empiezo a programar y registro tu dominio, si tu plan lo incluye. Ese mensaje marca el inicio del trabajo a tu medida.",
    `Dentro de las ${AVANCE_HORAS} horas de verificado el pago te muestro un primer avance.`,
    `El plazo habitual de entrega es de ${ENTREGA_DIAS} días hábiles desde que el pago está verificado y tengo tu material. Según el proyecto puede ser menor o mayor, y en las apps se define en cada caso: vale el que acordamos por escrito.`,
    "Para cumplir el plazo necesito que me pases a tiempo los textos, las fotos y los datos. Si se demoran, el plazo se corre los mismos días.",
  ]],
  ["Arrepentimiento y devoluciones", [
    "Si contrataste a distancia, por ejemplo porque compraste por error, tenés 10 días corridos desde la contratación para arrepentirte, sin costo y sin dar explicaciones.",
    "Si el trabajo a tu medida todavía no empezó, te devuelvo todo lo que pagaste, sea un plan o el anticipo.",
    "Una vez que confirmaste el inicio y el trabajo avanzó, no hay devolución de lo ya hecho, porque está hecho según lo que pediste y no se puede reutilizar (artículo 1116 del Código Civil y Comercial).",
    "Si no te entrego lo acordado o no funciona como corresponde, conservás todos los derechos que te da la ley, incluida la devolución.",
  ]],
  ["Contenido y propiedad", [
    "Los textos, fotos y marcas que me pases siguen siendo tuyos. Tenés que contar con permiso para usarlos.",
    "Cuando terminás de pagar, el proyecto y sus archivos son tuyos. Las herramientas de terceros mantienen sus propias licencias.",
  ]],
  ["Tus datos", [
    "Uso tu nombre, tu contacto y lo que me contás solo para responderte y hacer tu proyecto. No los vendo ni los comparto para publicidad.",
    "Para recibir los mensajes y frenar robots, la página usa servicios de terceros de envío de mail, hosting y verificación, que procesan esos datos.",
    "El nombre y el contacto son necesarios para poder responderte. Podés pedirme ver, corregir o borrar tus datos por WhatsApp (Ley 25.326).",
    "La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
  ]],
  ["Reclamos", [
    "Escribime por WhatsApp y lo vemos. También podés reclamar ante Defensa del Consumidor de tu zona.",
    "Se aplican las leyes argentinas. Estos términos pueden actualizarse, pero para tu proyecto valen los que estaban vigentes cuando contrataste.",
  ]],
];
