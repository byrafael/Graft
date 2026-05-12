import { execa } from 'execa';
import type { StorageAdapter, GitCommit, StorageConfig } from './types';

export class GitHubStorageAdapter implements StorageAdapter {
  constructor(private config: StorageConfig = {}) {}

  private getAuthUrl(url: string): string {
    if (!this.config.token) return url;
    // Inject token into HTTPS URLs
    if (url.startsWith('https://github.com/')) {
      return url.replace('https://', `https://${this.config.token}@`);
    }
    return url;
  }

  async clone(url: string, path: string): Promise<void> {
    const authUrl = this.getAuthUrl(url);
    await execa('git', ['clone', authUrl, path]);
  }

  async pull(path: string): Promise<void> {
    await execa('git', ['-C', path, 'pull']);
  }

  async push(path: string): Promise<void> {
    await execa('git', ['-C', path, 'push']);
  }

  async getCommits(path: string, branch = 'HEAD'): Promise<GitCommit[]> {
    const { stdout } = await execa('git', [
      '-C',
      path,
      'log',
      branch,
      '--pretty=format:%H|%s|%an|%aI',
    ]);

    return stdout.split('\n').map((line) => {
      const [sha, message, author, date] = line.split('|');
      return {
        sha,
        message,
        author,
        date: new Date(date),
      };
    });
  }

  async getBranches(path: string): Promise<string[]> {
    const { stdout } = await execa('git', ['-C', path, 'branch', '-a', '--format=%(refname:short)']);
    return stdout.split('\n').filter(Boolean);
  }

  async exec(path: string, args: string[]): Promise<string> {
    const { stdout } = await execa('git', ['-C', path, ...args]);
    return stdout;
  }
}
