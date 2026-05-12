import { execa } from 'execa';
import type { StorageAdapter, GitCommit, StorageConfig } from './types';

export class LocalStorageAdapter implements StorageAdapter {
  constructor(private config: StorageConfig = {}) {}

  async clone(url: string, path: string): Promise<void> {
    await execa('git', ['clone', url, path]);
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
