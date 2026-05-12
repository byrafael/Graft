import { z } from 'zod';

export interface StorageAdapter {
  clone(url: string, path: string): Promise<void>;
  pull(path: string): Promise<void>;
  push(path: string): Promise<void>;
  getCommits(path: string, branch?: string): Promise<GitCommit[]>;
  getBranches(path: string): Promise<string[]>;
  exec(path: string, args: string[]): Promise<string>;
}

export const GitCommitSchema = z.object({
  sha: z.string(),
  message: z.string(),
  author: z.string(),
  date: z.date(),
});

export type GitCommit = z.infer<typeof GitCommitSchema>;

export interface StorageConfig {
  baseUrl?: string;
  token?: string;
}
