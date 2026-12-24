// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://danimanitas.com',
  trailingSlash: 'never',
  build: {
    // GitHub Pages sirve /pagina.html en /pagina sin redirección. Con carpetas
    // respondería un 301 a /pagina/ y no coincidiría con la URL canónica.
    format: 'file',
    inlineStylesheets: 'always',
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Gabarito',
      cssVariable: '--fuente-gabarito',
      fallbacks: ['Trebuchet MS', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'],
            weight: '400 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--fuente-figtree',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2'],
            weight: '300 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
