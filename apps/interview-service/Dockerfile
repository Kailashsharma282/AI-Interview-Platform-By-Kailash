FROM node:22-slim AS builder

RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY packages ./packages
COPY apps/interview-service ./apps/interview-service

RUN pnpm install

# Generate Prisma Client
RUN pnpm --filter database generate

RUN pnpm --filter interview-service build

FROM node:22-slim AS runner
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/interview-service/dist ./apps/interview-service/dist
COPY --from=builder /app/apps/interview-service/node_modules ./apps/interview-service/node_modules
COPY --from=builder /app/apps/interview-service/package.json ./apps/interview-service/package.json

EXPOSE 3002
CMD ["node", "apps/interview-service/dist/main.js"]
