# Graft

> Free and open-source Git infrastructure for AI coding agents, inspired by code.storage.

Graft is a programmable Git orchestration layer designed for autonomous coding systems.

## Apps

- **Server** (`apps/server`) - Fastify-based orchestration server with MySQL, Drizzle ORM, and WebSocket RPC
- **Docs** (`apps/docs`) - Vitepress documentation site with Typedoc API references
- **SDK** (`packages/sdk`) - TypeScript client library with native fetch and WebSocket transport

## Tech Stack

- **Runtime**: Bun
- **Monorepo**: Turborepo
- **Language**: TypeScript 6.0
- **Linting/Formatting**: Biome
- **Testing**: Vitest
- **Validation**: Zod
- **Backend**: Fastify, MySQL, Drizzle ORM, execa (Git), @fastify/websocket
- **Auth**: WorkOS (API-key-first)
- **Docs**: Vitepress, Typedoc
- **Build**: tsup (SDK)
- **Versioning**: Changesets
- **Containerization**: Docker + docker-compose

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) >= 1.2.0
- MySQL 8.0+
- Git

### Installation

```bash
bun install
```

### Environment

```bash
cp apps/server/.env.example apps/server/.env
# Edit apps/server/.env with your settings
```

### Database

```bash
# Start MySQL via Docker
docker-compose up -d mysql

# Push schema
bun run db:push --filter @graft/server
```

### Development

```bash
# Start all apps in dev mode
bun run dev

# Or start individually
bun run dev --filter @graft/server
bun run dev --filter @graft/docs
```

## Scripts

| Command | Description |
|---------|-------------|
| `bun run build` | Build all packages and apps |
| `bun run dev` | Start all apps in development mode |
| `bun run test` | Run tests across the monorepo |
| `bun run lint` | Lint all packages |
| `bun run format` | Format code with Biome |
| `bun run typecheck` | Type-check all packages |
| `bun run changeset` | Create a new changeset |
| `bun run release` | Build packages and publish with changesets |

## Storage Modes

Graft supports three storage backends:

1. **Local** - Local filesystem at `GRAFT_STORAGE_BASE_URL`
2. **GitHub** - GitHub origins with optional token auth
3. **GraftServer** - S3-backed storage (v2, not yet implemented)

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Local FS  │     │   GitHub    │     │  GraftServer│
│  (MVP)      │     │   (MVP)     │     │   (v2)      │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │
                    ┌─────────────┐
                    │   Server    │
                    │  (Fastify)  │
                    └─────────────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────────┐  ┌─────────┐  ┌─────────┐
        │   SDK   │  │  Agent  │  │   CLI   │
        └─────────┘  └─────────┘  └─────────┘
```

## License

MIT
