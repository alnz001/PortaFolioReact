// PLANES. Revisá acá los precios: están en pesos argentinos.
// base    = desde cuánto sale el proyecto solo, sin plan
// entrega = qué recibe quien no quiere plan
// precio  = lo que se paga por el plan; se descuenta entero del total
// total   = desde cuánto sale el proyecto con ese plan (ya suma dominio y hosting)
// Cuando se termina el tiempo del plan:
export const DESCUENTO_RENOVAR = 20; // % menos si sigue con el mismo plan. Si cambia de plan, paga el precio común
export const ANTICIPO = 50; // % del total que paga quien no elige plan, antes de empezar
export const ENTREGA_DIAS = 7; // días hábiles, plazo habitual
export const AVANCE_HORAS = 24; // primer avance, desde que se verifica el pago
export const renovar = (precio) => Math.round((precio * (100 - DESCUENTO_RENOVAR)) / 10000) * 100;
export const actualizado = "diciembre de 2026";
export const pesos = (n) => `$ ${Math.round(n).toLocaleString("es-AR")}`;

const nivel = (id, nombre, precio, total, lema, beneficios) => ({ id, nombre, precio, total, lema, beneficios });

export const planes = {
  web: {
    base: 250000,
    entrega: "la página terminada, con todos sus archivos",
    niveles: [
      nivel("economico", "Económico", 40000, 275000, "Para arrancar con lo justo", [
        "Dominio .com.ar por 1 año", "Hosting por 3 meses", "Protección HTTPS",
        "Boceto de la portada antes de empezar", "1 ronda de cambios", "Adaptada a celular", "Botón de WhatsApp", "15 días de soporte",
      ]),
      nivel("full", "Full", 70000, 295000, "Para un negocio que quiere consultas", [
        "Hosting por 6 meses", "Copias de seguridad todas las semanas",
        "Boceto de todas las secciones", "3 rondas de cambios", "Formulario y mapa", "Preparada para aparecer en Google", "60 días de soporte",
      ]),
      nivel("premium", "Premium", 110000, 320000, "Para destacarse de verdad", [
        "Dominio .com o .com.ar por 1 año", "Hosting por 12 meses", "Copias de seguridad todos los días",
        "Rondas de cambios sin límite hasta publicar", "Animaciones a medida", "Modo claro y oscuro", "Ayuda para escribir los textos", "Prioridad y 6 meses de soporte",
      ]),
    ],
  },
  tienda: {
    base: 450000,
    entrega: "la tienda terminada, con todos sus archivos",
    niveles: [
      nivel("economico", "Económico", 55000, 480000, "Para salir a vender", [
        "Dominio .com.ar por 1 año", "Hosting por 3 meses", "Protección HTTPS",
        "Boceto de la portada y del producto", "Te cargo los primeros 15 productos", "Pedidos por WhatsApp", "1 ronda de cambios", "15 días de soporte",
      ]),
      nivel("full", "Full", 90000, 505000, "Para una tienda de ropa en marcha", [
        "Hosting por 6 meses", "Copias de seguridad todas las semanas",
        "Te cargo hasta 50 productos", "Talles, colores y filtros", "Cupones de descuento", "3 rondas de cambios", "60 días de soporte",
      ]),
      nivel("premium", "Premium", 140000, 540000, "Para vender en serio", [
        "Dominio .com o .com.ar por 1 año", "Hosting por 12 meses", "Copias de seguridad todos los días",
        "Te cargo hasta 150 productos", "Reporte de ventas y aviso de poco stock", "Favoritos y cuentas de clientes", "Una clase para manejar tu panel", "Prioridad y 6 meses de soporte",
      ]),
    ],
  },
  app: {
    base: 900000,
    entrega: "el archivo APK de tu app, listo para instalar",
    niveles: [
      nivel("economico", "Económico", 65000, 930000, "Para probar tu idea", [
        "Página de descarga con dominio .com.ar por 1 año", "Hosting por 3 meses", "Protección HTTPS",
        "Boceto de las pantallas principales", "App para Android (APK)", "1 ronda de cambios", "Ícono de la app", "15 días de soporte",
      ]),
      nivel("full", "Full", 110000, 960000, "Para usarla todos los días", [
        "Hosting y base de datos por 6 meses", "Copias de seguridad todas las semanas",
        "Prototipo que podés tocar antes de programar", "Cuentas de usuario y avisos", "Datos guardados en la nube", "3 rondas de cambios", "60 días de soporte",
      ]),
      nivel("premium", "Premium", 190000, 1010000, "Para que la usen muchos", [
        "Dominio .com o .com.ar por 1 año", "Hosting y base de datos por 12 meses", "Copias de seguridad todos los días",
        "Mapa, chat o reportes, el que necesites", "Animaciones a medida", "Ayuda para publicarla en Google Play", "Versiones de prueba todas las semanas", "Prioridad y 6 meses de soporte",
      ]),
    ],
  },
  mejora: {
    base: 150000,
    entrega: "tu web con los cambios que acordamos",
    niveles: [
      nivel("economico", "Económico", 30000, 170000, "Para saber qué mejorar", [
        "Alta o renovación del dominio .com.ar por 1 año", "Hosting por 3 meses", "Protección HTTPS",
        "Revisión completa de tu sitio", "Lista de mejoras por prioridad", "Arreglos para celular", "1 ronda de cambios", "15 días de soporte",
      ]),
      nivel("full", "Full", 55000, 190000, "Para que se note el cambio", [
        "Hosting por 6 meses", "Copias de seguridad todas las semanas",
        "Boceto del diseño nuevo", "Mejora de velocidad, medida antes y después", "Preparada para aparecer en Google", "3 rondas de cambios", "60 días de soporte",
      ]),
      nivel("premium", "Premium", 90000, 215000, "Para dejarla como nueva", [
        "Dominio .com o .com.ar por 1 año", "Hosting por 12 meses", "Copias de seguridad todos los días",
        "Rediseño de todas las secciones", "Animaciones a medida", "Una función nueva a elección", "Ayuda para reescribir los textos", "Prioridad y 6 meses de soporte",
      ]),
    ],
  },
};
