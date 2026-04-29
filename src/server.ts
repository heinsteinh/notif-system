import Fastify from 'fastify';
import { prisma, closeDatabaseConnection } from './db/prisma';

const app = Fastify({
  logger: true,
});

app.decorate('prisma', prisma);

app.get('/health/db', async () => {
  await prisma.$queryRaw`SELECT 1`;
  return { status: 'ok' };
});

app.addHook('onClose', async () => {
  await closeDatabaseConnection();
});

app.listen({ port: 3000, host: '0.0.0.0' });
