import fp from 'fastify-plugin';
import type { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { jwtVerify, createRemoteJWKSet } from 'jose';
import { env } from '../config/env';

const JWKS = createRemoteJWKSet(new URL('/oauth2/jwks', env.WORKOS_AUTHKIT_DOMAIN));

const authPlugin: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.addHook('onRequest', async (request, reply) => {
    // Skip health checks
    if (request.url === '/health') return;

    // Extract token from Authorization header or WebSocket query param
    let token: string | undefined;

    const authHeader = request.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.slice(7);
    }

    // Fallback to query param for WebSocket upgrades
    if (!token && 'access_token' in request.query) {
      token = String(request.query.access_token);
    }

    if (!token) {
      reply.status(401).send({ error: 'Unauthorized: missing access token' });
      return;
    }

    try {
      const { payload } = await jwtVerify(token, JWKS, {
        issuer: env.WORKOS_AUTHKIT_DOMAIN,
        audience: env.WORKOS_CLIENT_ID,
        clockTolerance: 60,
      });

      request.user = {
        orgId: payload.org_id as string | undefined,
        clientId: payload.sub as string,
      };
    } catch (err) {
      request.log.warn({ err }, 'Invalid access token');
      reply.status(401).send({ error: 'Unauthorized: invalid access token' });
    }
  });
};

export default fp(authPlugin, { name: 'auth' });

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      orgId?: string;
      clientId: string;
    };
  }
}
