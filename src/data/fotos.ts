import type { ImageMetadata } from 'astro';

// Para añadir una foto nueva: súbela a src/assets/trabajos con un nombre
// descriptivo (ese nombre acaba en la URL y lo lee Google Imágenes) y añade
// aquí su entrada. Aparecerá sola en /trabajos.
const archivos = import.meta.glob<ImageMetadata>('../assets/trabajos/*.jpeg', {
  eager: true,
  import: 'default',
});

export const categorias = {
  banos: 'Baños',
  cocinas: 'Cocinas',
  suelos: 'Suelos y paredes',
  luz: 'Luz y enchufes',
} as const;

export type Categoria = keyof typeof categorias;

interface Entrada {
  categoria: Categoria;
  /** Describe la imagen para quien no puede verla, y para Google. */
  alt: string;
  /** Pie visible. */
  pie: string;
}

const entradas = {
  'bano-azulejo-espiga-verde': {
    categoria: 'banos',
    alt: 'Baño con la pared de la ducha en azulejo verde colocado en espiga, grifería negra y lavabo blanco',
    pie: 'Ducha con azulejo verde en espiga',
  },
  'cocina-abierta-isla-piedra-verde': {
    categoria: 'cocinas',
    alt: 'Cocina abierta con isla de piedra verde veteada, muebles de madera y tres lámparas colgantes negras',
    pie: 'Cocina abierta con isla y tres colgantes',
  },
  'lamparas-colgantes-salon': {
    categoria: 'luz',
    alt: 'Dos lámparas colgantes de tela con forma de hoja encendidas en el techo de un salón',
    pie: 'Dos lámparas colgantes en un salón',
  },
  'suelo-estrellas-gris-verde': {
    categoria: 'suelos',
    alt: 'Suelo de baldosa con dibujo geométrico de estrellas blancas sobre gris verdoso',
    pie: 'Suelo de baldosa con dibujo de estrellas',
  },
  'escalera-madera-luces-empotradas': {
    categoria: 'luz',
    alt: 'Escalera de madera con cinco luces empotradas en la pared que iluminan los peldaños',
    pie: 'Escalera con luces empotradas en la pared',
  },
  'bano-toallero-negro': {
    categoria: 'banos',
    alt: 'Radiador toallero negro en un baño de azulejo blanco con ducha en tono oscuro',
    pie: 'Radiador toallero y ducha en negro',
  },
  'chimenea-electrica-pared-piedra': {
    categoria: 'suelos',
    alt: 'Pared de salón con chimenea eléctrica, hornacina iluminada y revestimiento de piedra clara',
    pie: 'Pared con chimenea eléctrica y piedra',
  },
  'estanteria-tiras-led': {
    categoria: 'luz',
    alt: 'Estantería de pared blanca con una tira LED en cada balda',
    pie: 'Estantería con una tira LED en cada balda',
  },
  'bano-blanco-ducha-espejo-led': {
    categoria: 'banos',
    alt: 'Baño blanco con plato de ducha, mampara de cristal, mueble de lavabo y espejo con luz',
    pie: 'Baño blanco con mampara y espejo con luz',
  },
  'suelo-hidraulico-circulos': {
    categoria: 'suelos',
    alt: 'Suelo de baldosa hidráulica con dibujo de círculos y estrellas en marrón y blanco, durante su colocación',
    pie: 'Baldosa hidráulica, durante la colocación',
  },
  'techo-linea-led-cuadrada': {
    categoria: 'luz',
    alt: 'Línea de luz LED empotrada en el techo formando un cuadrado',
    pie: 'Línea LED empotrada en el techo',
  },
  'chimenea-granito-negro': {
    categoria: 'suelos',
    alt: 'Chimenea revestida en granito negro pulido, con las piezas sujetas con cinta mientras agarran',
    pie: 'Chimenea en granito negro, recién colocada',
  },
  'cocina-azulejo-rojo-blanco-enchufes': {
    categoria: 'cocinas',
    alt: 'Frente de cocina con azulejo rojo y blanco en damero y enchufes sobre la encimera',
    pie: 'Enchufes en un frente de cocina en damero',
  },
  'pared-efecto-marmol-vetas-doradas': {
    categoria: 'cocinas',
    alt: 'Pared revestida con piezas grandes de efecto mármol con vetas doradas, en plena obra',
    pie: 'Piezas grandes de efecto mármol, en obra',
  },
  'luz-led-perimetral-techo': {
    categoria: 'luz',
    alt: 'Perfil LED de luz blanca recorriendo el perímetro del techo de una habitación',
    pie: 'Luz LED por el perímetro del techo',
  },
  'ducha-hornacinas-alicatado-en-obra': {
    categoria: 'banos',
    alt: 'Ducha en obra con el azulejo recién colocado, calzos de nivelación entre las piezas y dos hornacinas',
    pie: 'Alicatado con calzos de nivelación y dos hornacinas',
  },
  'pared-revestimiento-flores': {
    categoria: 'suelos',
    alt: 'Dos paredes en esquina revestidas con un dibujo de flores en tonos topo y gris',
    pie: 'Esquina revestida con dibujo de flores',
  },
  'cocina-alicatada-tomas-de-agua': {
    categoria: 'cocinas',
    alt: 'Pared de cocina alicatada en gris claro con las tomas de agua, el desagüe y los enchufes ya preparados',
    pie: 'Agua, desagüe y enchufes listos para los muebles',
  },
  'cuadro-electrico-dos-filas': {
    categoria: 'luz',
    alt: 'Cuadro eléctrico de una vivienda con dos filas de interruptores automáticos',
    pie: 'Cuadro eléctrico de dos filas',
  },
  'bano-en-obra-focos-empotrados': {
    categoria: 'banos',
    alt: 'Baño en obra con las paredes alicatadas, las tomas de agua listas y tres focos encendidos en el techo',
    pie: 'Baño en obra, con los focos ya encendidos',
  },
  'enchufes-pared-alicatada': {
    categoria: 'luz',
    alt: 'Pared alicatada en gris claro con enchufes y canaleta de superficie',
    pie: 'Enchufes en una pared alicatada',
  },
  'cuadro-electrico-tres-filas': {
    categoria: 'luz',
    alt: 'Cuadro eléctrico empotrado con tres filas de interruptores automáticos',
    pie: 'Cuadro eléctrico de tres filas',
  },
} satisfies Record<string, Entrada>;

export type FotoId = keyof typeof entradas;

export interface Foto extends Entrada {
  id: FotoId;
  src: ImageMetadata;
}

export const foto = (id: FotoId): Foto => {
  const src = archivos[`../assets/trabajos/${id}.jpeg`];
  if (!src) throw new Error(`Falta la foto src/assets/trabajos/${id}.jpeg`);
  return { id, src, ...entradas[id] };
};

export const todasLasFotos = (Object.keys(entradas) as FotoId[]).map(foto);
