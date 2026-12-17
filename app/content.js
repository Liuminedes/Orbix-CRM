// Todo el texto de Orbix: la portada (raíz) y una página por nicho. Cambia textos aquí, sin tocar componentes.

export const META = {
  title: "Orbix · Agente de IA para WhatsApp, hecho para tu negocio | Vyntra Orbit",
  description:
    "Orbix atiende tus chats de WhatsApp, Instagram y Messenger con un agente de IA hecho para tu tipo de negocio: clínicas, concesionarios y tiendas.",
};

// Menú de las páginas de nicho.
export const NAV = {
  links: [
    { href: "#demo", label: "Demo" },
    { href: "#funciones", label: "Funciones" },
    { href: "#incluye", label: "Qué incluye" },
    { href: "#faq", label: "FAQ" },
  ],
  cta: "Agenda una demo",
};

// Menú de la portada.
export const ROOT_NAV = [
  { href: "/clinicas", label: "Clínicas" },
  { href: "/concesionarios", label: "Concesionarios" },
  { href: "/tiendas", label: "Tiendas" },
];

/* ---------- Portada: escoge tu negocio ---------- */

export const CHOOSER = {
  eyebrow: "Orbix by Vyntra Orbit",
  title: "Un agente de IA para tus chats, hecho para tu tipo de negocio.",
  subtitle:
    "Responde por WhatsApp, Instagram y Messenger, 24/7, y habla el idioma de tu negocio: pacientes y citas, vehículos y test drives, pedidos y envíos. Escoge el tuyo y pruébalo.",
  cards: [
    {
      href: "/clinicas",
      icon: "Stethoscope",
      title: "Clínicas y consultorios",
      body: "Una recepcionista con IA que agenda, confirma citas y le hace seguimiento a cada tratamiento.",
      points: ["Agenda y confirmaciones", "Tratamientos y abonos", "Pacientes que vuelven"],
      cta: "Ver Orbix para clínicas",
    },
    {
      href: "/concesionarios",
      icon: "CarFront",
      title: "Concesionarios y compraventas",
      body: "Un asesor con IA que responde por cada carro en segundos y lleva al interesado hasta el test drive.",
      points: ["Vitrina y test drives", "Avalúo del usado", "Seguimiento al crédito"],
      cta: "Ver Orbix para concesionarios",
    },
    {
      href: "/tiendas",
      icon: "ShoppingBag",
      title: "Tiendas y marcas",
      body: "Un vendedor con IA que conoce tu catálogo y tus existencias, cobra con link de pago y sigue el envío.",
      points: ["Catálogo por sede", "Pedidos y pagos", "Envíos y recompra"],
      cta: "Ver Orbix para tiendas",
    },
  ],
  other: "¿Tu negocio es otro? Escríbenos y te mostramos cómo se adapta.",
  otherCta: "Escríbenos por WhatsApp",
};

/* ---------- Páginas por nicho ---------- */

export const PAGES = {
  clinicas: {
    slug: "clinicas",
    demo: "clinica",
    meta: {
      title: "Orbix para clínicas · Recepción por WhatsApp con IA | Vyntra Orbit",
      description:
        "Orbix responde a tus pacientes por WhatsApp, Instagram y Messenger, agenda y confirma citas y le hace seguimiento a cada tratamiento. Hecho para clínicas y consultorios.",
    },
    demoMessage: "Hola, quiero una demo de Orbix para mi clínica",
    hero: {
      eyebrow: "Orbix para clínicas y consultorios",
      title: "Tus pacientes te escriben a las 10 p. m. Orbix les agenda la cita.",
      subtitle:
        "Una recepcionista con IA que responde por WhatsApp, Instagram y Messenger, agenda y confirma citas, y le escribe a cada paciente para que termine su tratamiento.",
      secondary: "Ver qué hace",
    },
    problems: [
      "La recepción no da abasto con los mensajes.",
      "El paciente no llega y la silla queda vacía.",
      "Se hace la valoración, pero el tratamiento nunca empieza.",
    ],
    features: {
      eyebrow: "Hecho para tu clínica",
      title: "Lo que hace Orbix mientras tú atiendes pacientes.",
      items: [
        { icon: "CalendarDays", title: "Agenda la cita en el chat", body: "Ve los espacios libres de cada doctor y agenda sin que nadie tenga que contestar el teléfono.", points: ["Por doctor y por tratamiento", "Responde precios y preparación", "También fuera de horario"] },
        { icon: "BellRing", title: "Confirma un día antes", body: "Le escribe a cada paciente para confirmar. Si cancela, reagenda en el mismo chat y ofrece el espacio a la lista de espera.", points: ["Recordatorio automático", "Reagenda sin llamadas", "Lista de espera"] },
        { icon: "ClipboardList", title: "Sigue cada tratamiento", body: "Sesiones, abonos y próxima cita de cada paciente. Si alguien se atrasa o queda sin cita, le escribe.", points: ["Ortodoncia, implantes, estética", "Recordatorio de abonos", "Alerta de pacientes perdidos"] },
        { icon: "RotateCcw", title: "Trae de vuelta a tus pacientes", body: "Campañas por WhatsApp para controles semestrales y para quienes no vuelven hace meses.", points: ["Controles y limpiezas", "Promociones de temporada", "Respuestas atendidas por la IA"] },
        { icon: "ChartLine", title: "Sabe qué anuncio llena tu agenda", body: "Cada cita queda conectada con el anuncio de Meta que trajo al paciente: cuánto invertiste y cuánto facturaste.", points: ["Retorno por anuncio", "Citas por campaña", "Qué pausar y qué subir"] },
        { icon: "ShieldCheck", title: "No diagnostica: agenda", body: "Tú defines las reglas. La IA nunca da diagnósticos, siempre agenda una valoración y te pasa el chat cuando el paciente lo pide.", points: ["Reglas definidas por ti", "Pasa el chat a recepción", "Aprende lo que no supo"] },
      ],
    },
    audience: {
      eyebrow: "Para quién",
      title: "Para consultorios y clínicas que atienden por chat.",
      chips: ["Odontología", "Estética y dermatología", "Cirugía plástica", "Fisioterapia", "Oftalmología", "Laboratorios e imágenes"],
      body: "Funciona junto al software clínico que ya usas: Orbix se encarga de la conversación y la agenda, no de la historia clínica.",
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "En marcha en tu clínica sin cambiar cómo trabajas.",
      steps: [
        { title: "Conectamos tus canales", body: "Tu WhatsApp, Instagram y Messenger, con tu recepción y tus doctores." },
        { title: "Cargamos tratamientos y agenda", body: "Precios, preparación, horarios de cada doctor y tus reglas." },
        { title: "La recepcionista IA atiende", body: "Tus pacientes reciben respuesta y tú ves cuántas citas se agendan y de dónde llegan." },
      ],
      closing: "Nosotros lo implementamos por ti.",
    },
    faq: [
      { q: "¿La IA da diagnósticos o recomendaciones médicas?", a: "No. Responde precios, horarios y preparación, agenda valoraciones y te pasa el chat cuando la pregunta es clínica. Esas reglas las defines tú." },
      // TODO: confirmar con qué agendas o software clínico se integra hoy.
      { q: "¿Reemplaza mi software de historias clínicas?", a: "No. Orbix maneja la conversación y la agenda de citas; la historia clínica sigue en tu software." },
    ],
    final: { title: "Que ningún paciente se quede sin cita.", body: "Agenda una demo y te mostramos Orbix funcionando con una clínica como la tuya." },
  },

  concesionarios: {
    slug: "concesionarios",
    demo: "concesionario",
    meta: {
      title: "Orbix para concesionarios · Interesados por WhatsApp con IA | Vyntra Orbit",
      description:
        "Orbix responde en segundos a cada interesado por WhatsApp, Instagram y Messenger, agenda test drives, recibe el avalúo del usado y sigue cada crédito. Hecho para concesionarios y compraventas.",
    },
    demoMessage: "Hola, quiero una demo de Orbix para mi concesionario",
    hero: {
      eyebrow: "Orbix para concesionarios y compraventas",
      title: "El que responde primero, vende el carro.",
      subtitle:
        "Un asesor con IA que contesta en segundos por cada vehículo, con precio, fotos y kilometraje, agenda el test drive y le hace seguimiento al crédito hasta la entrega.",
      secondary: "Ver qué hace",
    },
    problems: [
      "Preguntan de noche y en la mañana ya compraron en otro lado.",
      "Se pierde quién atendió a quién y cuánto se demoró.",
      "No sabes qué anuncio trae compradores y cuál trae curiosos.",
    ],
    features: {
      eyebrow: "Hecho para tu concesionario",
      title: "Lo que hace Orbix mientras tus asesores venden.",
      items: [
        { icon: "CarFront", title: "Responde por cada carro", body: "Conoce tu vitrina: precio, fotos, kilometraje y si está disponible o reservado. Nunca ofrece un carro vendido.", points: ["Fotos y ficha en el chat", "Disponible, reservado o vendido", "Interesados por vehículo"] },
        { icon: "KeyRound", title: "Agenda el test drive", body: "Ofrece horarios, agenda con el asesor libre y le recuerda al cliente antes de venir.", points: ["Agenda por asesor", "Recordatorio antes de la cita", "Reagenda si no llega"] },
        { icon: "ClipboardCheck", title: "Recibe el avalúo del usado", body: "Pide por WhatsApp las fotos y los datos del carro que entrega y arma la ficha para tu perito.", points: ["Fotos y kilometraje", "Ficha lista para peritaje", "Oferta enviada al chat"] },
        { icon: "Landmark", title: "Sigue cada crédito", body: "Pide los documentos que faltan y te muestra en qué va cada solicitud con cada financiera.", points: ["Documentos completos", "Estado por financiera", "Aviso al cliente"] },
        { icon: "Users", title: "Reparte y mide a tus asesores", body: "Asigna cada interesado, avisa cuando alguien se demora y te muestra quién cierra más.", points: ["Asignación automática", "Alertas de demora", "Ventas por asesor"] },
        { icon: "ChartLine", title: "Sabe qué anuncio vende carros", body: "Cada venta conectada con el anuncio que trajo al comprador, y campañas por WhatsApp cuando entran carros nuevos.", points: ["Retorno por anuncio", "Nuevos ingresos a tus contactos", "Ferias y temporadas"] },
      ],
    },
    audience: {
      eyebrow: "Para quién",
      title: "Para quien vende vehículos por chat.",
      chips: ["Concesionarios", "Compraventas de usados", "Motos", "Vehículos de carga", "Maquinaria", "Renta de vehículos"],
      body: "Se adapta a tu vitrina, tus etapas de venta y las financieras con las que trabajas.",
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "En marcha en tu concesionario sin cambiar cómo vendes.",
      steps: [
        { title: "Conectamos tus canales", body: "Tu WhatsApp, Instagram y Messenger, con tus asesores y tus sedes." },
        { title: "Cargamos tu vitrina y tus reglas", body: "Vehículos, precios, fotos, financieras y cuándo pasar el chat a un asesor." },
        { title: "El asesor IA atiende", body: "Cada interesado recibe respuesta en segundos y tú ves qué anuncio trae compradores." },
      ],
      closing: "Nosotros lo implementamos por ti.",
    },
    faq: [
      // TODO: confirmar si se lee el inventario de su sistema o se carga en Orbix.
      { q: "¿Cómo conoce el asesor IA mi inventario?", a: "Cargamos tu vitrina en Orbix con precio, fotos y estado de cada vehículo, y la mantienes al día desde ahí." },
      { q: "¿Mis asesores pierden sus clientes?", a: "No. Cada interesado queda asignado y ves quién lo atiende. Si un asesor escribe, la IA se detiene y le deja el turno." },
    ],
    final: { title: "Que ningún comprador se vaya con otro concesionario.", body: "Agenda una demo y te mostramos Orbix funcionando con un concesionario como el tuyo." },
  },

  tiendas: {
    slug: "tiendas",
    demo: "tienda",
    meta: {
      title: "Orbix para tiendas · Vende por WhatsApp con IA | Vyntra Orbit",
      description:
        "Orbix responde a tus clientes por WhatsApp, Instagram y Messenger con precio, existencias por sede y promociones; cotiza, manda el link de pago y sigue el envío.",
    },
    demoMessage: "Hola, quiero una demo de Orbix para mi tienda",
    hero: {
      eyebrow: "Orbix para tiendas y marcas",
      title: "Vende por WhatsApp sin dejar a nadie en visto.",
      subtitle:
        "Un vendedor con IA que conoce tu catálogo y tus existencias por sede, aplica tus promociones, cotiza, manda el link de pago y responde dónde va el pedido.",
      secondary: "Ver qué hace",
    },
    problems: [
      "Te preguntan “¿hay en talla 38?” y nadie contesta a tiempo.",
      "Los pedidos se pierden entre chats, transferencias y guías.",
      "No sabes qué anuncio vende y cuál solo gasta.",
    ],
    features: {
      eyebrow: "Hecho para tu tienda",
      title: "Lo que hace Orbix mientras tú vendes.",
      items: [
        { icon: "Package", title: "Conoce tu catálogo y tus existencias", body: "Precios, tallas, colores y existencias por sede. Nunca ofrece lo que no hay.", points: ["Existencias por sede", "Tallas y colores", "Conexión con tu inventario"] },
        { icon: "Calculator", title: "Cotiza con tus promociones", body: "Aplica los descuentos vigentes, calcula el envío y manda la cotización al chat.", points: ["Descuentos aplicados solos", "Envío calculado", "Cotización en el chat"] },
        { icon: "CreditCard", title: "Cierra con link de pago", body: "Envía el link, confirma el pago y deja el pedido creado sin que nadie lo copie a mano.", points: ["Link de pago en el chat", "Pago confirmado", "Pedido creado"] },
        { icon: "Truck", title: "Responde dónde va el pedido", body: "Guía y estado de cada envío a la mano, para que el cliente no tenga que preguntar dos veces.", points: ["Guía por pedido", "Estado del envío", "Novedades a tiempo"] },
        { icon: "ShoppingCart", title: "Recupera carritos y trae recompras", body: "Campañas por WhatsApp a quien no terminó de pagar y a tus clientes de siempre.", points: ["Carritos sin pagar", "Nuevas colecciones", "Temporadas"] },
        { icon: "ChartLine", title: "Sabe qué anuncio vende", body: "Inversión, ventas y retorno de cada anuncio de Meta, conectados con cada pedido.", points: ["Retorno por anuncio", "Ventas por campaña", "Qué pausar y qué subir"] },
      ],
    },
    // Las capturas reales del producto (s-*.png) solo se muestran aquí: son de una tienda.
    shots: true,
    audience: {
      eyebrow: "Para quién",
      title: "Para tiendas que venden por chat.",
      chips: ["Moda y calzado", "Tecnología", "Belleza y cuidado personal", "Hogar y decoración", "Deportes", "Mascotas"],
      body: "Se conecta con tu inventario o ERP para que el vendedor IA responda con existencias reales.",
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "En marcha en tu tienda sin aprender nada nuevo.",
      steps: [
        { title: "Conectamos tus canales", body: "WhatsApp, Instagram y Messenger, con tus líneas y tus vendedores." },
        { title: "Cargamos catálogo, precios y promociones", body: "Lo que vendes, cuánto cuesta, tus promociones y cuándo pasar el chat a una persona." },
        { title: "El vendedor IA vende", body: "Tus clientes reciben respuesta y tú ves qué se vende y de dónde llega." },
      ],
      closing: "Nosotros lo implementamos por ti.",
    },
    faq: [
      {
        q: "¿Funciona con mi inventario o ERP?",
        // TODO: confirmar qué sistemas soportan hoy.
        a: "El vendedor IA consulta en tiempo real inventario por sede, precios y datos de clientes de tu sistema. En la demo revisamos el tuyo.",
      },
    ],
    final: { title: "Que ningún cliente se quede en visto.", body: "Agenda una demo y te mostramos Orbix funcionando con una tienda como la tuya." },
  },
};

/* ---------- Común a las páginas de nicho ---------- */

export const VIDEO = {
  eyebrow: "Mira Orbix en acción",
  title: "Así se ve un día con Orbix.",
};

// Capturas reales del producto (solo en la página de tiendas).
export const SHOTS_HEADING = {
  eyebrow: "Por dentro",
  title: "Así se ve Orbix en una tienda real.",
};

export const FEATURES = [
  {
    id: "anuncios",
    eyebrow: "Rentabilidad de anuncios",
    title: "Descubre qué anuncio vende de verdad.",
    body: "Cada venta queda conectada con el anuncio de Meta que trajo al cliente. Ves cuánto invertiste, cuánto vendiste y el retorno de cada anuncio, sin hojas de cálculo.",
    points: ["Inversión contra ventas, día a día", "ROAS por anuncio", "Cuáles rinden y cuáles gastan de más"],
    image: "/s-ads.png",
    alt: "Informe de anuncios de Orbix: inversión, ventas, ROAS y costo por venta, con una gráfica de inversión contra ventas y una tabla de ROAS por anuncio",
  },
  {
    id: "agente",
    eyebrow: "Vendedor IA",
    title: "Responde en segundos. Vende 24/7.",
    body: "Conoce tu catálogo, precios y existencias; cotiza y envía el link de pago; te pasa el chat cuando hace falta una persona.",
    points: [
      "Consulta inventario por sede, precios y clientes de tu sistema",
      "Respeta tus promociones vigentes",
      "Lo que no supo responder, se lo enseñas una vez",
    ],
    image: "/s-agent.png",
    alt: "Panel del Agente IA de Orbix: chats atendidos, ventas cerradas, chats pasados a un asesor, lo que sabe de tu sistema, promociones vigentes y preguntas pendientes",
  },
  {
    id: "pipeline",
    eyebrow: "Ventas",
    title: "Un embudo que avanza solo.",
    body: "Orbix lee cada conversación y mueve al cliente de etapa: sin atender, en conversación, cotización, medio de pago y pagado.",
    points: ["Ves quién atiende cada cliente", "Alertas cuando alguien se atrasa", "Filtra por línea y por vendedor"],
    image: "/s-pipeline.png",
    alt: "Pipeline de Orbix tipo tablero con columnas Sin atender, En conversación, Cotización, Medio de pago y Pagado",
  },
  {
    id: "bandeja",
    eyebrow: "Mensajes",
    title: "Todos tus chats en una sola pantalla.",
    body: "Ves de un vistazo quién atiende cada chat: tu equipo o el vendedor IA. Si escribes tú, la IA se detiene y te deja el turno.",
    points: ["Busca por nombre, número o mensaje", "Filtra no leídos y chats de la IA", "La ficha del cliente al lado del chat"],
    image: "/s-chat.png",
    alt: "Lista de conversaciones de Orbix con filtros y etiquetas que muestran si atiende el agente IA o un asesor",
  },
  {
    id: "cotizador",
    eyebrow: "Cotizador",
    title: "Cotiza en segundos con tus promociones.",
    body: "Busca el producto por referencia, nombre, color o código de barras. Los descuentos online se aplican solos desde tu lista de promociones y la cotización llega al chat.",
    points: ["Descuentos vigentes aplicados solos", "Envío y total calculados", "Envía la cotización directo al chat"],
    image: "/s-quote.png",
    alt: "Cotizador de Orbix con tres productos, descuentos online aplicados, envío a domicilio y total a pagar",
  },
];

export const SAMPLE_LABEL = "Datos de ejemplo";

export const OFFER = {
  eyebrow: "Qué incluye",
  title: "Además, todo lo que necesitas para atender por chat.",
  body: "Lo configuramos con tu información, tus etapas y tus reglas. Sin instalar nada.",
  items: [
    { icon: "Inbox", title: "Mensajes en un solo lugar", body: "WhatsApp, Instagram y Messenger en una pantalla, con varias líneas y personas." },
    { icon: "Megaphone", title: "Marketing", body: "Retorno de cada anuncio de Meta y campañas por WhatsApp a tus contactos." },
    { icon: "Users", title: "Ficha de cada contacto", body: "Historial, de qué anuncio llegó, etiquetas y en qué va." },
    { icon: "Zap", title: "Respuestas rápidas", body: "Plantillas para que tu equipo responda igual de bien." },
    { icon: "Plug", title: "Conexión con tu sistema", body: "La IA consulta tu información en tiempo real." },
    { icon: "ShieldCheck", title: "Roles y supervisión", body: "Ves quién atiende cada chat: tu equipo o la IA." },
    { icon: "GraduationCap", title: "Implementación incluida", body: "Lo montamos por ti y capacitamos a tu equipo." },
    // TODO: confirmar qué soporte ofreces (canal y horario).
    { icon: "Headset", title: "Acompañamiento", body: "Ajustamos la IA con lo que preguntan tus clientes." },
  ],
  cta: "Agenda una demo",
};

// Popup "Agenda una demo" (estética de vyntraorbit.com).
export const DEMO_FORM = {
  title: "Agenda una demo de Orbix",
  subtitle: "Te mostramos Orbix con un negocio como el tuyo",
  close: "Cerrar",
  fields: { firstname: "Nombre", lastname: "Apellido", business: "Negocio o empresa", type: "Tipo de negocio", phone: "WhatsApp", email: "Correo", message: "¿Qué quieres resolver?" },
  placeholders: { business: "Clínica Dental Aurora", message: "Ej.: recibimos muchos mensajes de noche y no alcanzamos a responder." },
  types: { clinica: "Clínica o consultorio", concesionario: "Concesionario o compraventa", tienda: "Tienda o marca", otro: "Otro tipo de negocio" },
  errors: { missing: "Revisa estos campos", server: "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp." },
  submit: "Enviar solicitud",
  sending: "Enviando",
  sendingTitle: "Enviando tu solicitud…",
  footnote: "Respondemos en menos de 24 horas",
  sent: { badge: "Correo enviado", title: "¡Listo, {name}!", body: "Recibimos tu solicitud. Te escribimos en menos de 24 horas para agendar la demo.", spam: "Te enviamos una confirmación a tu correo. Si no la ves en unos minutos, revisa Spam o Promociones y márcala como «No es spam» para no perder nuestra respuesta.", whatsapp: "¿Prefieres hablar ya? Escríbenos por WhatsApp" },
};

export const DEMO = {
  hint: "Pruébalo aquí mismo: recorre cada módulo, abre un chat y responde tú.",
  switchLabel: "Ver como:",
  badge: "Datos de prueba",
  note: "Negocio y cifras ficticios, solo para mostrar cómo funciona.",
};

// Preguntas comunes; cada página suma las suyas (PAGES[x].faq) antes de estas.
export const FAQ = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que nos suelen preguntar.",
  items: [
    { q: "¿Necesito cambiar mi número de WhatsApp?", a: "TODO: respuesta." },
    { q: "¿Usan la API oficial de WhatsApp?", a: "TODO: respuesta." },
    {
      q: "¿Qué pasa cuando la IA no sabe responder?",
      a: "Te pasa el chat a una persona de tu equipo y guarda la pregunta. La respondes una vez y la IA la aprende para la próxima.",
    },
    { q: "¿Mis datos están seguros?", a: "TODO: respuesta." },
    { q: "¿Cuánto tarda la implementación?", a: "TODO: respuesta." },
  ],
};

export const FOOTER = {
  brand: "Orbix",
  by: "by Vyntra Orbit",
  privacy: "Política de tratamiento de datos",
  terms: "Términos",
  whatsappAria: "Escríbenos por WhatsApp",
};
