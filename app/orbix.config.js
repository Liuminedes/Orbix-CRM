// Configuración de la landing de Orbix. Todo lo marcado con TODO lo debes llenar tú.

// Número de WhatsApp con indicativo y sin "+" ni espacios (el mismo de vyntraorbit.com).
export const WHATSAPP_NUMBER = "573177686358";

export const DEMO_MESSAGE = "Hola, quiero una demo de Orbix";
export const demoUrl = (msg = DEMO_MESSAGE) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
export const DEMO_URL = demoUrl();

// TODO: URL del video (YouTube/Vimeo en formato embed, o un .mp4/.webm). Vacío = la sección no se muestra.
export const VIDEO_URL = "";

export const SITE_URL = "https://orbix.vyntraorbit.com";

// El popup de demo envía aquí: es el mismo endpoint de correo de vyntraorbit.com (permite este origen por CORS).
export const CONTACT_API = "https://vyntraorbit.com/api/contact";

export const CONTACT = {
  email: "vyntraorbit@gmail.com",
  whatsappLabel: "+57 317 768 6358",
  vyntraUrl: "https://vyntraorbit.com",
  privacyHref: "/politica-de-datos", // TODO: crear esta página
  termsHref: "/terminos", // TODO: crear esta página
};
