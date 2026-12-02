# ---------------------------------------------------------------------------
# Zeeshan Akram — Portfolio
# Multi-stage build: deps -> build -> minimal runtime (Next.js standalone)
# The site listens on port 8090 inside the container.
# ---------------------------------------------------------------------------

ARG NODE_VERSION=22-alpine

# ---------- 1) Install dependencies ----------
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------- 2) Build ----------
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Public URL of the site (used for SEO / Open Graph / sitemap). Override at build time:
#   docker compose build --build-arg SITE_URL=https://your-domain.com
ARG SITE_URL=http://localhost:8090
ENV SITE_URL=${SITE_URL}
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ---------- 3) Runtime ----------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=8090 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 8090

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8090/api/health || exit 1

CMD ["node", "server.js"]
