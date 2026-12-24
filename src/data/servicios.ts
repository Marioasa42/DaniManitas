import type { FotoId } from './fotos';

export interface Pregunta {
  p: string;
  r: string;
}

export interface Servicio {
  /** URL de la página. No cambiar una vez publicada: Google la recuerda. */
  slug: string;
  /** Nombre corto para el menú. */
  menu: string;
  /** Texto de la opción en el formulario de WhatsApp. */
  opcion: string;
  /** Ejemplo de mensaje que se muestra bajo el formulario. */
  ejemplo: string;
  titulo: string;
  metaTitulo: string;
  metaDescripcion: string;
  resumen: string;
  entradilla: string;
  portada: FotoId;
  trabajos: { titulo: string; lista: string[] }[];
  paraElPresupuesto: string[];
  fotos: FotoId[];
  preguntas: Pregunta[];
}

export const servicios: Servicio[] = [
  {
    slug: 'reforma-de-banos-madrid',
    menu: 'Baños',
    opcion: 'Un baño',
    ejemplo: 'cambiar la bañera por una ducha y poner azulejo nuevo.',
    titulo: 'Reforma de baños en Madrid',
    metaTitulo: 'Reforma de baños en Madrid | DaniManitas',
    metaDescripcion:
      'Reformo tu baño en Madrid: cambio de bañera por ducha, alicatado, sanitarios, mampara y luz. Envíame fotos por WhatsApp y te doy un presupuesto cerrado.',
    resumen: 'Cambiar la bañera por una ducha o dejarlo nuevo de arriba abajo.',
    entradilla:
      'Cambio la bañera por un plato de ducha, renuevo el azulejo o hago el baño entero, con sanitarios, grifería, mampara y luz.',
    portada: 'bano-azulejo-espiga-verde',
    trabajos: [
      {
        titulo: 'Ducha',
        lista: ['Cambio de bañera por plato de ducha', 'Mampara y columna de ducha', 'Hornacinas para dejar los geles'],
      },
      {
        titulo: 'Paredes y suelo',
        lista: ['Alicatado recto, en espiga o con pieza grande', 'Suelo nuevo', 'Juntas y silicona'],
      },
      {
        titulo: 'Sanitarios y grifería',
        lista: ['Inodoro y mueble de lavabo', 'Grifería de lavabo y ducha', 'Tomas de agua y desagües'],
      },
      {
        titulo: 'Luz y calor',
        lista: ['Focos empotrados en el techo', 'Espejo con luz', 'Radiador toallero'],
      },
    ],
    paraElPresupuesto: [
      'Una foto desde la puerta y otra de cada pared.',
      'El largo y el ancho del baño, aunque sean aproximados.',
      'Qué quieres cambiar y qué se queda como está.',
      'El azulejo o los sanitarios que te gustan, si ya los has visto.',
    ],
    fotos: [
      'bano-blanco-ducha-espejo-led',
      'bano-toallero-negro',
      'ducha-hornacinas-alicatado-en-obra',
      'bano-en-obra-focos-empotrados',
    ],
    preguntas: [
      {
        p: '¿Cuánto cuesta reformar un baño en Madrid?',
        r: 'Depende de los metros, del azulejo que elijas y de si hay que mover tuberías. Por eso no doy un precio de catálogo: con fotos y medidas te preparo un presupuesto cerrado para tu baño.',
      },
      {
        p: '¿Puedes cambiar solo la bañera por un plato de ducha?',
        r: 'Sí, no hace falta reformar el baño entero. Al quitar la bañera suele quedar un trozo de pared sin azulejo, así que antes de darte precio vemos cómo cubrirlo.',
      },
      {
        p: '¿Cuánto dura la obra?',
        r: 'Depende de cuánto cambiemos. Acordamos la fecha junto con el presupuesto, para que puedas organizarte en casa.',
      },
    ],
  },
  {
    slug: 'reforma-de-cocinas-madrid',
    menu: 'Cocinas',
    opcion: 'Una cocina',
    ejemplo: 'renovar el azulejo del frente y añadir dos enchufes.',
    titulo: 'Reforma de cocinas en Madrid',
    metaTitulo: 'Reforma de cocinas en Madrid | DaniManitas',
    metaDescripcion:
      'Reforma de cocinas en Madrid: alicatado, suelo, tomas de agua, enchufes, muebles y luz. Mándame fotos de tu cocina y te preparo un presupuesto cerrado.',
    resumen: 'Paredes, suelo, agua, enchufes y luz, coordinados por la misma persona.',
    entradilla:
      'Preparo paredes, suelo, agua y enchufes para que los muebles encajen a la primera, y dejo la luz donde de verdad cocinas.',
    portada: 'cocina-abierta-isla-piedra-verde',
    trabajos: [
      {
        titulo: 'Paredes y suelo',
        lista: ['Frente de cocina con azulejo o pieza grande', 'Alicatado completo', 'Suelo nuevo'],
      },
      {
        titulo: 'Agua y desagües',
        lista: ['Tomas para fregadero y lavavajillas', 'Cambio de grifo y fregadero', 'Llaves de corte accesibles'],
      },
      {
        titulo: 'Enchufes',
        lista: ['Enchufes sobre la encimera', 'Tomas para horno, placa y campana', 'Enchufes en la isla'],
      },
      {
        titulo: 'Muebles y luz',
        lista: ['Montaje de muebles', 'Lámparas colgantes sobre la isla', 'Focos en el techo y luz bajo mueble'],
      },
    ],
    paraElPresupuesto: [
      'Una foto general y otra de cada pared.',
      'Las medidas de la cocina o el plano de la tienda de muebles.',
      'Dónde quieres el fregadero, la placa y el frigorífico.',
      'Si los muebles ya están comprados o todavía no.',
    ],
    fotos: [
      'cocina-alicatada-tomas-de-agua',
      'pared-efecto-marmol-vetas-doradas',
      'cocina-azulejo-rojo-blanco-enchufes',
    ],
    preguntas: [
      {
        p: '¿Cuánto cuesta reformar una cocina?',
        r: 'Lo que más cambia el precio son los metros, los muebles y si se mueven el agua o los enchufes. Con fotos y medidas te preparo un presupuesto cerrado para la tuya.',
      },
      {
        p: 'Ya tengo los muebles encargados. ¿Puedes preparar la cocina?',
        r: 'Sí. Mándame el plano de la tienda y dejo las paredes, el agua y los enchufes donde los necesitan los muebles.',
      },
      {
        p: '¿Puedes cambiar solo el azulejo del frente?',
        r: 'Sí. El frente entre la encimera y los muebles altos se puede renovar sin tocar el resto de la cocina.',
      },
    ],
  },
  {
    slug: 'alicatados-y-suelos-madrid',
    menu: 'Suelos y azulejos',
    opcion: 'Suelo o azulejo',
    ejemplo: 'poner suelo hidráulico en un salón de 20 metros.',
    titulo: 'Alicatados y suelos en Madrid',
    metaTitulo: 'Alicatados y suelos en Madrid | DaniManitas',
    metaDescripcion:
      'Alicatados y suelos en Madrid: azulejo en espiga, baldosa hidráulica, piezas grandes, piedra y chimeneas. Mira trabajos reales y pide presupuesto cerrado.',
    resumen: 'Baldosa hidráulica, espiga, piezas grandes, piedra y chimeneas.',
    entradilla:
      'Coloco baldosa con dibujo, azulejo en espiga, piezas grandes y piedra. En todos el truco es el mismo: replantear bien antes de pegar la primera.',
    portada: 'suelo-estrellas-gris-verde',
    trabajos: [
      {
        titulo: 'Suelos',
        lista: ['Baldosa hidráulica y geométrica', 'Porcelánico, también imitación madera', 'Rodapiés y remates'],
      },
      {
        titulo: 'Paredes',
        lista: ['Azulejo recto, a rompejuntas o en espiga', 'Piezas grandes de efecto mármol', 'Revestimiento de piedra'],
      },
      {
        titulo: 'Rincones con más trabajo',
        lista: ['Chimeneas revestidas', 'Hornacinas', 'Esquinas y encuentros con carpintería'],
      },
    ],
    paraElPresupuesto: [
      'Los metros cuadrados de suelo o pared.',
      'Una foto de cómo está ahora la superficie.',
      'El modelo de baldosa y su medida, si ya la tienes.',
      'Si hay que quitar el suelo o el azulejo actual.',
    ],
    fotos: [
      'suelo-hidraulico-circulos',
      'chimenea-granito-negro',
      'chimenea-electrica-pared-piedra',
      'pared-efecto-marmol-vetas-doradas',
      'pared-revestimiento-flores',
      'bano-azulejo-espiga-verde',
    ],
    preguntas: [
      {
        p: '¿Se puede poner suelo nuevo encima del viejo?',
        r: 'A veces sí, si el suelo actual está firme y nivelado y las puertas tienen margen para la nueva altura. Con unas fotos te digo si en tu casa merece la pena.',
      },
      {
        p: '¿Cuántas baldosas tengo que comprar?',
        r: 'Siempre algo más que los metros justos, porque los cortes gastan material. En espiga o con dibujo se corta más. Te digo la cantidad cuando tenga las medidas.',
      },
      {
        p: '¿Cambias solo unas piezas rotas?',
        r: 'Sí, si guardas piezas sueltas o encontramos el mismo modelo. Mándame una foto de la baldosa y su medida.',
      },
    ],
  },
  {
    slug: 'iluminacion-led-madrid',
    menu: 'Iluminación',
    opcion: 'Luz o enchufes',
    ejemplo: 'poner tiras LED en una estantería y cambiar una lámpara.',
    titulo: 'Instalación de iluminación en Madrid',
    metaTitulo: 'Instalación de iluminación LED en Madrid | DaniManitas',
    metaDescripcion:
      'Instalo iluminación en Madrid: tiras LED, líneas empotradas en el techo, luces de escalera, lámparas y enchufes. Mira trabajos reales y pide presupuesto.',
    resumen: 'Tiras LED, líneas en el techo, luces de escalera, lámparas y enchufes.',
    entradilla:
      'Desde colgar una lámpara hasta pensar la luz de toda la casa: tiras LED en muebles, líneas empotradas en el techo y luces de escalera.',
    portada: 'lamparas-colgantes-salon',
    trabajos: [
      {
        titulo: 'Luz integrada',
        lista: ['Tiras LED en estanterías y muebles', 'Líneas de luz empotradas en el techo', 'Luces de cortesía en escaleras'],
      },
      {
        titulo: 'Lámparas y focos',
        lista: ['Lámparas colgantes y apliques', 'Focos empotrados', 'Puntos de luz nuevos'],
      },
      {
        titulo: 'Enchufes y cuadro',
        lista: ['Enchufes e interruptores', 'Cambio de sitio de una toma', 'Cuadro eléctrico de la vivienda'],
      },
    ],
    paraElPresupuesto: [
      'Una foto de la habitación entera, con el techo.',
      'Qué quieres iluminar: la mesa, una estantería, un paso.',
      'La lámpara o el enlace de la tienda, si ya la has elegido.',
      'Una foto del cuadro eléctrico, si hay que añadir puntos.',
    ],
    fotos: [
      'escalera-madera-luces-empotradas',
      'estanteria-tiras-led',
      'techo-linea-led-cuadrada',
      'luz-led-perimetral-techo',
      'cuadro-electrico-dos-filas',
      'enchufes-pared-alicatada',
    ],
    preguntas: [
      {
        p: '¿Hay que hacer obra para poner tiras LED?',
        r: 'En una estantería o bajo un mueble, normalmente no. Si la línea va empotrada en el techo sí hay que abrir, y conviene hacerlo antes de pintar.',
      },
      {
        p: '¿Luz cálida o luz fría?',
        r: 'Para salón y dormitorio suele gustar más la cálida, y para cocina y baño una neutra. Si dudas, lo vemos en tu casa antes de comprar nada.',
      },
      {
        p: '¿Instalas una lámpara que he comprado yo?',
        r: 'Sí. Mándame una foto de la lámpara y otra del punto de luz donde quieres ponerla.',
      },
    ],
  },
  {
    slug: 'manitas-a-domicilio-madrid',
    menu: 'Arreglos',
    opcion: 'Un arreglo',
    ejemplo: 'montar un armario, colgar una lámpara y arreglar un grifo.',
    titulo: 'Manitas a domicilio en Madrid',
    metaTitulo: 'Manitas a domicilio en Madrid | DaniManitas',
    metaDescripcion:
      'Manitas a domicilio en Madrid para montar muebles, colgar lámparas, cambiar grifos y enchufes o sellar la ducha. Escríbeme por WhatsApp con una foto.',
    resumen: 'Los trabajos pequeños que llevan meses en la lista.',
    entradilla:
      'Montar un mueble, colgar una lámpara, cambiar un grifo que gotea. Haz una lista con todo lo pendiente y lo resolvemos en la misma visita siempre que se pueda.',
    portada: 'cocina-azulejo-rojo-blanco-enchufes',
    trabajos: [
      {
        titulo: 'Colgar y montar',
        lista: ['Muebles y estanterías', 'Cuadros, espejos y cortinas', 'Soportes de televisión'],
      },
      {
        titulo: 'Agua',
        lista: ['Grifos que gotean', 'Cisternas', 'Silicona de ducha, bañera y fregadero'],
      },
      {
        titulo: 'Luz',
        lista: ['Lámparas y apliques', 'Enchufes e interruptores', 'Bombillas y focos fundidos'],
      },
      {
        titulo: 'Puertas y paredes',
        lista: ['Puertas que rozan', 'Manillas y cerraduras interiores', 'Agujeros y desconchones'],
      },
    ],
    paraElPresupuesto: [
      'Una foto de cada cosa que hay que arreglar.',
      'La marca o el modelo, si es un grifo, una cisterna o un mueble.',
      'Tu zona de Madrid y qué días te vienen bien.',
    ],
    fotos: ['enchufes-pared-alicatada', 'bano-toallero-negro', 'estanteria-tiras-led'],
    preguntas: [
      {
        p: '¿Vienes para un trabajo pequeño?',
        r: 'Sí. Si tienes varias cosas pendientes, júntalas en un mismo mensaje y aprovechamos la visita.',
      },
      {
        p: '¿Me dices el precio antes de venir?',
        r: 'En la mayoría de arreglos me basta con fotos para darte un presupuesto. Si hace falta verlo en persona, te lo digo.',
      },
      {
        p: '¿Tengo que comprar yo las piezas?',
        r: 'Lo hablamos antes: a veces es mejor que elijas tú el grifo o la lámpara, y a veces hace falta una pieza concreta. En el presupuesto queda claro qué está incluido.',
      },
    ],
  },
];

export const preguntasGenerales: Pregunta[] = [
  {
    p: '¿Cómo pido presupuesto?',
    r: 'Mándame fotos por WhatsApp y cuéntame qué quieres hacer. Si con eso no basta, voy a verlo. Después te doy un presupuesto cerrado.',
  },
  {
    p: '¿En qué zonas trabajas?',
    r: 'En Madrid y alrededores. Si no sabes si llego a tu zona, dímela en el primer mensaje y te contesto.',
  },
  {
    p: '¿Haces trabajos pequeños o solo reformas?',
    r: 'Las dos cosas. Puedes llamarme para cambiar un grifo, para poner la luz de una escalera o para reformar el baño entero.',
  },
  {
    p: '¿Quién hace el trabajo?',
    r: 'Hablas conmigo desde el primer mensaje hasta la entrega. Al terminar revisamos juntos el resultado antes de darlo por acabado.',
  },
];
