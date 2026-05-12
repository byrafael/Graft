import type { GraftConfig, Repository, Commit, Branch } from './types';
import { GraftConfigSchema } from './types';
import { WebSocketTransport } from './transport/websocket';
import { M2MTokenManager } from './auth';

export class GraftClient {
  private config: GraftConfig;
  private transport: WebSocketTransport;
  private tokenManager: M2MTokenManager;

  constructor(config: GraftConfig) {
    const parsed = GraftConfigSchema.safeParse(config);
    if (!parsed.success) {
      throw new Error(`Invalid Graft config: ${parsed.error.message}`);
    }
    this.config = parsed.data;
    this.tokenManager = new M2MTokenManager(this.config);
    this.transport = new WebSocketTransport(this.config.baseUrl, this.tokenManager);
  }

  async connect(): Promise<void> {
    await this.transport.connect();
  }

  async disconnect(): Promise<void> {
    await this.transport.disconnect();
    this.tokenManager.clearToken();
  }

  async listRepositories(): Promise<Repository[]> {
    return this.transport.request('repositories.list', {});
  }

  async getRepository(id: string): Promise<Repository> {
    return this.transport.request('repositories.get', { id });
  }

  async createRepository(
    name: string,
    origin: string,
    storageMode: Repository['storageMode'],
  ): Promise<Repository> {
    return this.transport.request('repositories.create', { name, origin, storageMode });
  }

  async listCommits(repoId: string, branch?: string): Promise<Commit[]> {
    return this.transport.request('commits.list', { repoId, branch });
  }

  async listBranches(repoId: string): Promise<Branch[]> {
    return this.transport.request('branches.list', { repoId });
  }
}
