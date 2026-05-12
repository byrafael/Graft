import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { createId } from '@paralleldrive/cuid2';
import { db } from '../db';
import { repositories } from '../db/schema';
import { createStorageAdapter } from '../storage';
import { env } from '../config/env';

const CreateRepoSchema = z.object({
  name: z.string().min(1),
  origin: z.string().url(),
  storageMode: z.enum(['local', 'github', 'graftserver']),
});

const repoRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/', async () => {
    return db.select().from(repositories);
  });

  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const [repo] = await db.select().from(repositories).where(eq(repositories.id, id)).limit(1);
    if (!repo) {
      reply.status(404).send({ error: 'Repository not found' });
      return;
    }
    return repo;
  });

  fastify.post('/', async (request, reply) => {
    const parsed = CreateRepoSchema.safeParse(request.body);
    if (!parsed.success) {
      reply.status(400).send({ error: parsed.error.message });
      return;
    }

    const { name, origin, storageMode } = parsed.data;

    // Clone the repo immediately for local/github modes
    if (storageMode === 'local' || storageMode === 'github') {
      const adapter = createStorageAdapter(storageMode);
      const path = `${env.GRAFT_STORAGE_BASE_URL}/${name}`;
      try {
        await adapter.clone(origin, path);
      } catch (err) {
        reply.status(500).send({ error: `Failed to clone repository: ${err}` });
        return;
      }
    }

    const id = createId();
    await db.insert(repositories).values({
      id,
      name,
      origin,
      storageMode,
    });

    const [repo] = await db.select().from(repositories).where(eq(repositories.id, id)).limit(1);
    reply.status(201).send(repo);
  });
};

export default repoRoutes;
