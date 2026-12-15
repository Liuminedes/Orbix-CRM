// Configuración de la landing de Orbix. Todo lo marcado con TODO lo debes llenar tú.

// TODO: número de WhatsApp con indicativo y sin "+" ni espacios, ej. "57XXXXXXXXXX".
export const WHATSAPP_NUMBER = "";

export const DEMO_MESSAGE = "Hola, quiero una demo de Orbix";
export const demoUrl = (msg = DEMO_MESSAGE) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
export const DEMO_URL = demoUrl();

// TODO: URL del video (YouTube/Vimeo en formato embed, o un .mp4/.webm). Vacío = la sección no se muestra.
export const VIDEO_URL = "";

export const SITE_URL = "https://orbix.vyntraorbit.com";

export const CONTACT = {
  email: "TODO@correo.com", // TODO: correo de contacto de Orbix
  whatsappLabel: "+57 TODO", // TODO: número visible en el footer
  vyntraUrl: "https://vyntraorbit.com",
  privacyHref: "/politica-de-datos", // TODO: crear esta página
  termsHref: "/terminos", // TODO: crear esta página
};
