import type { StorageAdapter, StorageConfig } from './types';
import { LocalStorageAdapter } from './local';
import { GitHubStorageAdapter } from './github';

export { LocalStorageAdapter, GitHubStorageAdapter };
export type { StorageAdapter, StorageConfig };

export function createStorageAdapter(mode: 'local' | 'github' | 'graftserver', config: StorageConfig = {}): StorageAdapter {
  switch (mode) {
    case 'local':
      return new LocalStorageAdapter(config);
    case 'github':
      return new GitHubStorageAdapter(config);
    case 'graftserver':
      throw new Error('GraftServer storage mode is not yet implemented');
    default:
      throw new Error(`Unknown storage mode: ${mode}`);
  }
}
