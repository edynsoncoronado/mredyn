# MrEdyn

Web de la marca MrEdyn: **Aprende programación e IA construyendo proyectos reales.**

Publicada en https://edynsoncoronado.github.io/mredyn/

## Tecnologías

- [Astro](https://astro.build): sitio estático, rápido y bueno para SEO.
- [Tailwind CSS](https://tailwindcss.com): estilos.
- GitHub Actions + GitHub Pages: cada push a `main` se publica solo.

## Desarrollo local

```bash
npm install
npm run dev -- --host 0.0.0.0   # http://localhost:4321/mredyn/
npm run build    # genera dist/
```

## Desarrollo con Docker

Solo necesitas Docker; no hace falta instalar Node.

- **Con Docker Compose:** desde la raíz del repo ejecuta
  `docker compose -f .devcontainer/docker-compose.yml up --build`
  y abre http://localhost:4321/mredyn/. Los cambios en `src/` se ven al instante.
- **Con VS Code:** instala la extensión *Dev Containers*, abre el repo y elige
  **Reopen in Container**. El servidor arranca solo en el puerto 4321.

Para agregar una dependencia dentro del contenedor:
`docker compose -f .devcontainer/docker-compose.yml exec web npm install <paquete>`.

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Enlaces a redes, lista de espera, correo, fecha de lanzamiento | `src/config.ts` |
| Agregar un curso | nuevo `.md` en `src/content/cursos/` |
| Agregar un proyecto o caso | nuevo `.md` en `src/content/proyectos/` |
| Textos de las secciones | `src/pages/index.astro` |
| Colores de la marca | `src/styles/global.css` |

## Activar GitHub Pages (una sola vez)

En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Dominio propio (más adelante)

En `astro.config.mjs` cambia `site` por tu dominio y elimina la línea `base`. Luego configúralo en Settings → Pages → Custom domain.
