# syntax=docker/dockerfile:1
# Production image: built by Gitea Actions from a clean checkout and pushed to the Gitea registry.
# The server only pulls it. Migrations run at container start; the schema is never "pushed".

FROM node:22-bookworm-slim AS deps
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

FROM deps AS build
COPY . .
RUN --mount=type=cache,target=/app/.next/cache npm run test:migrations && npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app ./
# public/media holds uploads; .next/cache/images holds resized copies. Both are volumes in production.
RUN mkdir -p /app/public/media /app/.next/cache/images && chown -R node:node /app/public/media /app/.next/cache && chmod +x /app/deploy/entrypoint.sh
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/globals/settings').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["/app/deploy/entrypoint.sh"]
