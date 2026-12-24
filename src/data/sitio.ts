// Datos del negocio. Es el único sitio donde hay que cambiarlos:
// cabecera, pie, contacto y datos estructurados leen de aquí.
export const sitio = {
  nombre: 'DaniManitas',
  url: 'https://danimanitas.com',
  telefono: '+34627014153',
  telefonoVisible: '627 014 153',
  email: 'info@danimanitas.com',
  zona: 'Madrid y alrededores',
};

export const telefonoHref = `tel:${sitio.telefono}`;
export const emailHref = `mailto:${sitio.email}`;

const whatsappBase = `https://wa.me/${sitio.telefono.replace('+', '')}`;

export const whatsappHref = (mensaje = 'Hola Dani, te escribo desde la web. Necesito ayuda con: ') =>
  `${whatsappBase}?text=${encodeURIComponent(mensaje)}`;

export const whatsappAccion = whatsappBase;
