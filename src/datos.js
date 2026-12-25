// Contenido editable del portafolio.
export const EDAD = 25; // acordate de actualizarla
export const CIUDAD = "Buenos Aires, Capital Federal";
export const WHATSAPP = "5491154737617";
export const INSTAGRAM = "https://www.instagram.com/alaaanbj_";
export const GITHUB = "https://github.com/alnz001";

// Lo que se va escribiendo en el título del inicio y en el cartel del colectivo
export const oficios = ["páginas web", "tiendas online", "apps para celular"];
export const cartel = ["ALAN DEV", "PAGINAS WEB", "TIENDAS", "APPS", "CONTAME TU IDEA"];

// Opciones del pedido. Cada extra lleva el dibujo que aparece en el boceto (ver Boceto.jsx).
export const tipos = {
  web: {
    nombre: "Una página web",
    detalle: "Para mostrar tu negocio, tu marca o tu trabajo",
    extras: [["Galería de fotos", "galeria"], ["Formulario de contacto", "form"], ["Botón de WhatsApp", "chat"], ["Mapa y horarios", "mapa"], ["Turnos online", "calendario"], ["Novedades o blog", "texto"], ["Lista de precios o menú", "lista"], ["Opiniones de clientes", "estrella"], ["Videos", "video"], ["Preguntas frecuentes", "pregunta"], ["Más de un idioma", "idioma"], ["Aparecer en Google", "buscar"]],
  },
  tienda: {
    nombre: "Una tienda online",
    detalle: "Para vender con catálogo y carrito",
    extras: [["Catálogo con filtros", "grilla"], ["Carrito y pagos", "carrito"], ["Cálculo de envíos", "mapa"], ["Cupones y ofertas", "cupon"], ["Botón de WhatsApp", "chat"], ["Panel para cargar productos", "grafico"], ["Talles y colores", "talles"], ["Buscador", "buscar"], ["Favoritos", "corazon"], ["Cuentas de clientes", "usuario"], ["Opiniones y puntajes", "estrella"], ["Aviso de poco stock", "aviso"]],
  },
  app: {
    nombre: "Una app para celular",
    detalle: "Para usar en la calle, en el trabajo o con clientes",
    extras: [["Cuentas de usuario", "usuario"], ["Mapa y recorridos", "mapa"], ["Avisos", "aviso"], ["Chat", "chat"], ["Fotos", "galeria"], ["Reportes y gráficos", "grafico"], ["Agenda y calendario", "calendario"], ["Pagos y cobros", "carrito"], ["Entrar con huella", "candado"], ["Usarla sin internet", "nube"], ["Listas y tareas", "lista"], ["Buscador", "buscar"]],
  },
  mejora: {
    nombre: "Mejorar una que ya tengo",
    detalle: "Más rápida, más linda o más clara",
    extras: [["Diseño nuevo", "galeria"], ["Que cargue rápido", "aviso"], ["Que se vea bien en celular", "usuario"], ["Animaciones", "cupon"], ["Textos nuevos", "texto"], ["Aparecer en Google", "buscar"], ["Modo claro y oscuro", "idioma"], ["Sumar una tienda", "carrito"], ["Sumar turnos online", "calendario"], ["Más seguridad", "candado"], ["Ver las visitas", "grafico"], ["Botón de WhatsApp", "chat"]],
  },
};

export const ejemplosIdea = [
  "Tengo una peluquería y quiero que saquen turno solos...",
  "Vendo ropa por Instagram y quiero una tienda propia...",
  "Hago repartos y quiero anotar todo desde el celular...",
];
export const arranques = ["Tengo un negocio de ", "Quiero vender ", "Me gusta el estilo de ", "Hoy lo hago a mano y "];
export const plazos = ["Lo antes posible", "En uno o dos meses", "Sin apuro"];
