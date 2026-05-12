import { describe, it, expect } from 'vitest';
import { GraftConfigSchema } from './types';

describe('GraftConfigSchema', () => {
  it('validates a valid config', () => {
    const result = GraftConfigSchema.safeParse({
      baseUrl: 'http://localhost:3000',
      apiKey: 'test-key',
    });
    expect(result.success).toBe(true);
  });

  it('requires baseUrl', () => {
    const result = GraftConfigSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('validates baseUrl as URL', () => {
    const result = GraftConfigSchema.safeParse({
      baseUrl: 'not-a-url',
    });
    expect(result.success).toBe(false);
  });
});
