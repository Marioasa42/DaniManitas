import { sitio } from './sitio';
import { servicios, type Pregunta, type Servicio } from './servicios';

// Datos estructurados (schema.org) que Google usa para entender el negocio.
// Solo se declara lo que también se ve en la página: nada de valoraciones,
// horarios o direcciones que no estén confirmados.
const absoluta = (ruta: string) => new URL(ruta, sitio.url).toString();

export const idNegocio = `${sitio.url}/#negocio`;
const madrid = { '@type': 'City', name: 'Madrid', sameAs: 'https://es.wikipedia.org/wiki/Madrid' };

export const negocio = (imagen: string) => ({
  '@type': 'HomeAndConstructionBusiness',
  '@id': idNegocio,
  name: sitio.nombre,
  description: 'Manitas en Madrid: reformas de baños y cocinas, alicatados, suelos, iluminación y arreglos en casa.',
  url: sitio.url,
  telephone: sitio.telefono,
  email: sitio.email,
  image: imagen,
  logo: absoluta('/favicon.png'),
  priceRange: '€€',
  address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
  areaServed: madrid,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: sitio.telefono,
    email: sitio.email,
    availableLanguage: 'es',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: servicios.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.titulo, url: absoluta(`/${s.slug}`) },
    })),
  },
});

export const web = {
  '@type': 'WebSite',
  '@id': `${sitio.url}/#web`,
  url: sitio.url,
  name: sitio.nombre,
  inLanguage: 'es',
  publisher: { '@id': idNegocio },
};

export const servicioSchema = (s: Servicio, imagen: string) => ({
  '@type': 'Service',
  '@id': `${absoluta(`/${s.slug}`)}#servicio`,
  name: s.titulo,
  serviceType: s.titulo.replace(' en Madrid', ''),
  description: s.metaDescripcion,
  url: absoluta(`/${s.slug}`),
  image: imagen,
  provider: { '@id': idNegocio },
  areaServed: madrid,
});

export const migas = (tramos: { nombre: string; ruta: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: tramos.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.nombre,
    item: absoluta(t.ruta),
  })),
});

export const preguntasSchema = (preguntas: Pregunta[]) => ({
  '@type': 'FAQPage',
  mainEntity: preguntas.map(({ p, r }) => ({
    '@type': 'Question',
    name: p,
    acceptedAnswer: { '@type': 'Answer', text: r },
  })),
});
