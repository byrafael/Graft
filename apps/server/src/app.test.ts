import { describe, it, expect } from 'vitest';
import { buildApp } from './app';

describe('app', () => {
  it('builds without errors', async () => {
    const app = await buildApp();
    expect(app).toBeDefined();
  });

  it('responds to health check', async () => {
    const app = await buildApp();
    const response = await app.inject({
      method: 'GET',
      url: '/health',
    });
    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toMatchObject({
      status: 'ok',
      service: 'graft-server',
    });
  });
});
