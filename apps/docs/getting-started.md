# Getting Started

## Prerequisites

- [Bun](https://bun.sh) >= 1.1.0
- MySQL 8.0+
- Git

## Installation

```bash
# Clone the repository
git clone https://github.com/your-org/graft.git
cd graft

# Install dependencies
bun install
```

## Environment Setup

Create a `.env` file in `apps/server`:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=mysql://root:root@localhost:3306/graft
GRAFT_STORAGE_BASE_URL=/tmp/graft-storage
```

## Database Setup

```bash
# Generate migrations
bun run db:generate --filter @graft/server

# Push schema to database
bun run db:push --filter @graft/server
```

## Running the Server

```bash
bun run dev --filter @graft/server
```

The server will be available at `http://localhost:3000`.

## Using the SDK

```typescript
import { GraftClient } from '@graft/sdk';

const client = new GraftClient({
  baseUrl: 'http://localhost:3000',
  apiKey: 'your-api-key',
});

await client.connect();

const repos = await client.listRepositories();
console.log(repos);

await client.disconnect();
```

## Storage Modes

### Local

Stores repositories on the local filesystem at `GRAFT_STORAGE_BASE_URL`.

### GitHub

Uses `git clone` with optional token authentication for private repositories.

### GraftServer (v2)

S3-backed storage. Not yet implemented for MVP.
