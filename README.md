# DaniManitas

Web de [danimanitas.com](https://danimanitas.com): reformas, iluminación y arreglos en Madrid. Es un sitio estático hecho con [Astro](https://docs.astro.build), sin librerías de JavaScript.

## Trabajar en local

```
npm install
npm run dev
npm run build
```

Al subir cambios a `main`, GitHub Actions publica la web en GitHub Pages.

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Teléfono, correo y zona | `src/data/sitio.ts` |
| Servicios: textos, listas, preguntas y descripción para Google | `src/data/servicios.ts` |
| Fotos, pies y textos alternativos | `src/data/fotos.ts` |
| Colores, tipografía y espacios | `src/styles/global.css` |
| Datos estructurados para Google | `src/data/esquema.ts` |

### Añadir una foto

1. Guárdala en `src/assets/trabajos/` como `.jpeg`, con un nombre que la describa (`bano-ducha-negra.jpeg`, no `IMG_2041.jpeg`). El nombre acaba en la URL y Google Imágenes lo lee.
2. Añade su entrada en `src/data/fotos.ts` con la categoría, el texto alternativo y el pie.

Aparece sola en `/trabajos`. Para que salga también en un servicio, añade su nombre a la lista `fotos` de ese servicio.

### Añadir un servicio

Añade un bloque a `src/data/servicios.ts`. La página, el menú, el pie, el formulario, el sitemap y los datos estructurados se generan a partir de ahí. No cambies el `slug` de una página ya publicada: es su dirección en Google.

## Criterios

- Solo fotos de trabajos reales.
- No publicar valoraciones, precios, certificados ni años de experiencia que no se puedan demostrar.
- `public/og.jpg` es la imagen que aparece al compartir la web por WhatsApp (1200 × 630).
