import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import fp from 'fastify-plugin';
import { z } from 'zod';

const WsMessageSchema = z.object({
  id: z.string(),
  method: z.string(),
  params: z.record(z.unknown()).default({}),
});

const wsPlugin: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  await fastify.register(import('@fastify/websocket'));

  fastify.get('/ws', { websocket: true }, (socket, req) => {
    // Auth context is already validated by the onRequest hook and attached to req.user
    if (!req.user) {
      socket.close(1008, 'Unauthorized');
      return;
    }

    socket.on('message', async (message: Buffer) => {
      try {
        const raw = JSON.parse(message.toString());
        const parsed = WsMessageSchema.safeParse(raw);
        if (!parsed.success) {
          socket.send(JSON.stringify({ id: raw.id ?? 'unknown', error: { message: 'Invalid message format' } }));
          return;
        }

        const { id, method, params } = parsed.data;
        const result = await handleRpc(fastify, method, params);
        socket.send(JSON.stringify({ id, result }));
      } catch (err) {
        socket.send(JSON.stringify({ id: 'unknown', error: { message: String(err) } }));
      }
    });
  });
};

async function handleRpc(fastify: FastifyInstance, method: string, params: Record<string, unknown>): Promise<unknown> {
  switch (method) {
    case 'repositories.list':
      return fastify.inject({ method: 'GET', url: '/repositories' }).then((r) => JSON.parse(r.body));
    case 'repositories.get': {
      const id = z.string().parse(params.id);
      return fastify.inject({ method: 'GET', url: `/repositories/${id}` }).then((r) => JSON.parse(r.body));
    }
    case 'repositories.create': {
      return fastify.inject({ method: 'POST', url: '/repositories', payload: params }).then((r) => JSON.parse(r.body));
    }
    case 'commits.list': {
      const repoId = z.string().parse(params.repoId);
      const branch = z.string().optional().parse(params.branch);
      const query = branch ? `?branch=${encodeURIComponent(branch)}` : '';
      return fastify.inject({ method: 'GET', url: `/repositories/${repoId}/commits${query}` }).then((r) => JSON.parse(r.body));
    }
    case 'branches.list': {
      const repoId = z.string().parse(params.repoId);
      return fastify.inject({ method: 'GET', url: `/repositories/${repoId}/branches` }).then((r) => JSON.parse(r.body));
    }
    default:
      throw new Error(`Unknown method: ${method}`);
  }
}

export default fp(wsPlugin, { name: 'websocket-rpc' });
