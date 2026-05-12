import { z } from 'zod';

export const GraftConfigSchema = z.object({
  baseUrl: z.string().url(),
  clientId: z.string().min(1, 'WorkOS M2M client ID is required'),
  clientSecret: z.string().min(1, 'WorkOS M2M client secret is required'),
  workosDomain: z.string().url().default('https://auth.workos.com'),
});

export type GraftConfig = z.infer<typeof GraftConfigSchema>;

export interface Repository {
  id: string;
  name: string;
  origin: string;
  storageMode: 'local' | 'github' | 'graftserver';
  createdAt: Date;
  updatedAt: Date;
}

export interface Commit {
  sha: string;
  message: string;
  author: string;
  date: Date;
}

export interface Branch {
  name: string;
  commit: string;
}
