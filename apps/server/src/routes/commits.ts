import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { repositories } from '../db/schema';
import { createStorageAdapter } from '../storage';
import { env } from '../config/env';

const ListCommitsQuerySchema = z.object({
  branch: z.string().optional(),
});

const commitRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/:repoId/commits', async (request, reply) => {
    const { repoId } = request.params as { repoId: string };
    const query = ListCommitsQuerySchema.safeParse(request.query);
    if (!query.success) {
      reply.status(400).send({ error: query.error.message });
      return;
    }

    const [repo] = await db.select().from(repositories).where(eq(repositories.id, repoId)).limit(1);
    if (!repo) {
      reply.status(404).send({ error: 'Repository not found' });
      return;
    }

    if (repo.storageMode === 'graftserver') {
      reply.status(501).send({ error: 'GraftServer storage not yet implemented' });
      return;
    }

    const adapter = createStorageAdapter(repo.storageMode);
    const path = `${env.GRAFT_STORAGE_BASE_URL}/${repo.name}`;

    try {
      const commits = await adapter.getCommits(path, query.data.branch);
      return commits;
    } catch (err) {
      reply.status(500).send({ error: `Failed to list commits: ${err}` });
    }
  });

  fastify.get('/:repoId/branches', async (request, reply) => {
    const { repoId } = request.params as { repoId: string };
    const [repo] = await db.select().from(repositories).where(eq(repositories.id, repoId)).limit(1);
    if (!repo) {
      reply.status(404).send({ error: 'Repository not found' });
      return;
    }

    if (repo.storageMode === 'graftserver') {
      reply.status(501).send({ error: 'GraftServer storage not yet implemented' });
      return;
    }

    const adapter = createStorageAdapter(repo.storageMode);
    const path = `${env.GRAFT_STORAGE_BASE_URL}/${repo.name}`;

    try {
      const branches = await adapter.getBranches(path);
      return branches.map((name) => ({ name, commit: '' }));
    } catch (err) {
      reply.status(500).send({ error: `Failed to list branches: ${err}` });
    }
  });
};

export default commitRoutes;
