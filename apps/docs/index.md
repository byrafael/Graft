# Graft

Free and open-source Git infrastructure for AI coding agents.

Graft is a programmable Git orchestration layer designed for autonomous coding systems. It provides a unified API over Git operations with support for multiple storage backends.

## Features

- **Multi-backend storage**: Local filesystem, GitHub origins, and (v2) S3-backed GraftServer
- **WebSocket RPC**: Real-time bidirectional communication for agent workflows
- **RESTful API**: Standard HTTP endpoints for repository and commit operations
- **TypeScript SDK**: First-class client library with Zod schema validation
- **API-key-first auth**: Simple, secure authentication via WorkOS

## Quick Start

```bash
# Install dependencies
bun install

# Start MySQL (via Docker)
docker-compose up -d mysql

# Run database migrations
bun run db:push --filter @graft/server

# Start the server
bun run dev --filter @graft/server
```

## Documentation

- [Getting Started](/getting-started)
- [Architecture](/architecture)
- [API Reference](/api/)
