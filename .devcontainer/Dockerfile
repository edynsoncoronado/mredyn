# Entorno de desarrollo de la web MrEdyn (Astro + Tailwind)
FROM node:22-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends git ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# node_modules vive en un volumen propio; se crea aquí para que pertenezca al usuario node
RUN mkdir -p /workspace/node_modules && chown -R node:node /workspace

WORKDIR /workspace
USER node

EXPOSE 4321
