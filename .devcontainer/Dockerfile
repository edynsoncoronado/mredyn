# Entorno de desarrollo de la web MrEdyn (Astro + Tailwind)
FROM node:22-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends git ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Carpetas con permisos del usuario node
# (los volúmenes de node_modules y de Claude Code heredan este propietario al crearse)
RUN mkdir -p /workspace/node_modules /home/node/.claude \
 && chown -R node:node /workspace /home/node/.claude

WORKDIR /workspace
USER node

EXPOSE 4321
