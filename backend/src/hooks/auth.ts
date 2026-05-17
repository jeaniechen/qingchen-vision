import type { FastifyInstance } from 'fastify';

export default async function authHook(fastify: FastifyInstance) {
  fastify.addHook('onRequest', async (request, reply) => {
    // 跳过登录接口
    if (request.url === '/api/auth/login') return;

    try {
      await request.jwtVerify();
    } catch {
      reply.status(401).send({ code: 401, message: '未登录或 Token 已过期', data: null });
    }
  });
}
