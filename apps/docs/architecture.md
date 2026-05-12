# Architecture

Graft is structured as a monorepo with three main components:

## Server (`apps/server`)

The orchestration layer built on Fastify with:
- **MySQL + Drizzle ORM** for persistence
- **Native Git via execa** for repository operations
- **WebSocket RPC** for real-time agent communication
- **WorkOS Auth** with API-key-first authentication

## SDK (`packages/sdk`)

TypeScript client library:
- **Native fetch** for HTTP compatibility
- **WebSocket transport** for RPC
- **Zod schemas** for runtime validation
- **tsup** for dual ESM/CJS builds

## Docs (`apps/docs`)

VitePress-powered documentation with Typedoc API references.

## Storage Backends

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
                    └─────────────┘
                           │
                    ┌─────────────┐
                    │     SDK     │
                    └─────────────┘
```
