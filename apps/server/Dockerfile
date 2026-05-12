# Build stage
FROM oven/bun:1.1 AS builder

WORKDIR /app

# Copy workspace config
COPY package.json turbo.json biome.json ./
COPY packages/tsconfig ./packages/tsconfig
COPY packages/sdk ./packages/sdk
COPY apps/server ./apps/server

# Install dependencies
RUN bun install --frozen-lockfile

# Build SDK (dependency of server)
RUN bun run build --filter=@graft/sdk

# Build server
RUN bun run build --filter=@graft/server

# Production stage
FROM oven/bun:1.1-slim

WORKDIR /app

# Copy built artifacts and node_modules
COPY --from=builder /app/apps/server/dist ./dist
COPY --from=builder /app/apps/server/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages

# Create storage directory
RUN mkdir -p /app/storage

EXPOSE 3000

CMD ["bun", "dist/index.js"]
