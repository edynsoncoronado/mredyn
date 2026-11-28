// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// La web vive en https://edynsoncoronado.github.io/mredyn/
// Cuando conectes un dominio propio (p. ej. mredyn.com): cambia `site` y elimina `base`.
export default defineConfig({
  site: 'https://edynsoncoronado.github.io',
  base: '/mredyn',
  vite: {
    plugins: [tailwindcss()],
  },
});
