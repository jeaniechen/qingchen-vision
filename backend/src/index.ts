import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { config } from './app.js';

const fastify = Fastify({ logger: true });

// Plugins
await fastify.register(cors, { origin: true });
await fastify.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' });

// Hooks
await import('./hooks/auth.js').then(m => m.default(fastify));

// Routes
await import('./routes/auth.js').then(m => m.default(fastify));
await import('./routes/projects.js').then(m => m.default(fastify));
await import('./routes/files.js').then(m => m.default(fastify));
await import('./routes/ai.js').then(m => m.default(fastify));
await import('./routes/export.js').then(m => m.default(fastify));

// Start
try {
  await fastify.listen({ port: 3000, host: '0.0.0.0' });
  console.log('Server running on http://localhost:3000');
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}

export default fastify;
