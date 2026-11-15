# syntax=docker/dockerfile:1
# Build the Strapi admin once, then run it from a smaller non-root image.
FROM node:24-bookworm-slim AS dependencies
WORKDIR /opt/strapi
COPY package.json package-lock.json ./
RUN npm ci

FROM dependencies AS build
COPY . ./
ENV NODE_ENV=production
# The declarations are generated from the schemas in this clean build context.
# They are ignored locally, so no stale declaration can mask a schema change.
# Uploads are deliberately excluded from the image context, but Strapi's Upload
# plugin requires the empty runtime directory while generating declarations.
RUN mkdir -p public/uploads \
  && npm run strapi -- ts:generate-types \
  && npm run build \
  && npm prune --omit=dev

FROM node:24-bookworm-slim AS runtime
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=1337
WORKDIR /opt/strapi
RUN groupadd --system strapi && useradd --system --gid strapi --create-home strapi
COPY --from=build --chown=strapi:strapi /opt/strapi/package.json /opt/strapi/package-lock.json ./
# `strapi start` uses this TypeScript project descriptor to resolve `dist` as
# the runtime directory.  Do not copy config/*.ts: Strapi must load the
# compiled config/*.js under dist/config instead.
COPY --from=build --chown=strapi:strapi /opt/strapi/tsconfig.json ./tsconfig.json
COPY --from=build --chown=strapi:strapi /opt/strapi/node_modules ./node_modules
COPY --from=build --chown=strapi:strapi /opt/strapi/dist ./dist
COPY --from=build --chown=strapi:strapi /opt/strapi/public ./public
# These paths are created by Strapi while initialising database migrations,
# transient state, and the local upload provider.  Keep ownership narrowly
# scoped to runtime state rather than running the service as root.
RUN install -d -o strapi -g strapi \
    /opt/strapi/database/migrations \
    /opt/strapi/.tmp \
    /opt/strapi/public/uploads
USER strapi
EXPOSE 1337
CMD ["npm", "run", "start"]
