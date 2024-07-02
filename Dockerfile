FROM node:20-alpine AS base

LABEL org.opencontainers.image.source=https://github.com/tonkitcstu/tonkit-web
LABEL org.opencontainers.image.description="TONKIT Web"

FROM base AS deps

RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN --mount=type=secret,id=BACKEND_SCHEME \
  --mount=type=secret,id=BACKEND_HOST \
  --mount=type=secret,id=BACKEND_PORT \
  export BACKEND_SCHEME=$(cat /run/secrets/BACKEND_SCHEME) && \
  export BACKEND_HOST=$(cat /run/secrets/BACKEND_HOST) && \
  export BACKEND_PORT=$(cat /run/secrets/BACKEND_PORT) && \
  export BACKEND_URL=${BACKEND_SCHEME}://${BACKEND_HOST}:${BACKEND_PORT} && \
  npm run build


FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN --mount=type=secret,id=BACKEND_SCHEME \
  --mount=type=secret,id=BACKEND_HOST \
  --mount=type=secret,id=BACKEND_PORT \
  export BACKEND_SCHEME=$(cat /run/secrets/BACKEND_SCHEME) && \
  export BACKEND_HOST=$(cat /run/secrets/BACKEND_HOST) && \
  export BACKEND_PORT=$(cat /run/secrets/BACKEND_PORT) && \
  export BACKEND_URL=${BACKEND_SCHEME}://${BACKEND_HOST}:${BACKEND_PORT} && \

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
