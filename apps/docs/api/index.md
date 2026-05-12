# API Reference

## REST Endpoints

### Health

- `GET /health` - Service health check

### Repositories

- `GET /repositories` - List all repositories
- `GET /repositories/:id` - Get repository by ID
- `POST /repositories` - Create a new repository

### Commits

- `GET /repositories/:repoId/commits?branch=` - List commits
- `GET /repositories/:repoId/branches` - List branches

## WebSocket RPC

Connect to `ws://localhost:3000/ws` and send JSON-RPC style messages:

```json
{
  "id": "1",
  "method": "repositories.list",
  "params": {}
}
```

### Methods

- `repositories.list`
- `repositories.get`
- `repositories.create`
- `commits.list`
- `branches.list`
