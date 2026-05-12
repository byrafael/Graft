# SDK Reference

See [Typedoc generated API](../api-reference) for detailed SDK documentation.

## GraftClient

Main entry point for interacting with a Graft server.

### Constructor

```typescript
new GraftClient(config: GraftConfig)
```

### Methods

- `connect(): Promise<void>`
- `disconnect(): Promise<void>`
- `listRepositories(): Promise<Repository[]>`
- `getRepository(id: string): Promise<Repository>`
- `createRepository(name: string, origin: string, storageMode: string): Promise<Repository>`
- `listCommits(repoId: string, branch?: string): Promise<Commit[]>`
- `listBranches(repoId: string): Promise<Branch[]>`
