import Fastify from 'fastify';
import type { FastifyInstance } from 'fastify';
import authPlugin from './plugins/auth';
import wsPlugin from './plugins/websocket';
import healthRoutes from './routes/health';
import repoRoutes from './routes/repositories';
import commitRoutes from './routes/commits';
import { env } from './config/env';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === 'development' ? 'debug' : 'info',
      transport:
        env.NODE_ENV === 'development'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
              },
            }
          : undefined,
    },
  });

  // Plugins
  await app.register(authPlugin);
  await app.register(wsPlugin);

  // Routes
  await app.register(healthRoutes, { prefix: '/health' });
  await app.register(repoRoutes, { prefix: '/repositories' });
  await app.register(commitRoutes, { prefix: '/repositories' });

  return app;
}
