import 'dotenv/config';
import { buildApp } from './app';
import { env } from './config/env';

async function main() {
  const app = await buildApp();
  try {
    await app.listen({ port: Number(env.PORT), host: '0.0.0.0' });
    app.log.info(`Graft server listening on http://0.0.0.0:${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

main();
