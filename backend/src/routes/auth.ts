import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import prisma from '../db.js';

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export default async function authRoutes(fastify: FastifyInstance) {
  // 登录
  fastify.post('/api/auth/login', async (request, reply) => {
    const { username, password } = loginSchema.parse(request.body);

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      return reply.status(401).send({ code: 401, message: '用户不存在', data: null });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.status(401).send({ code: 401, message: '密码错误', data: null });
    }

    const token = fastify.jwt.sign({ userId: user.id, username: user.username });

    return {
      code: 0,
      message: 'success',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          nickname: user.nickname,
          avatarUrl: user.avatarUrl,
        },
      },
    };
  });

  // 获取当前用户
  fastify.get('/api/auth/me', async (request) => {
    const { userId } = request.user as { userId: number };
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return { code: 401, message: '用户不存在', data: null };
    }
    // 不返回 passwordHash
    const { passwordHash: _, ...safeUser } = user;
    return { code: 0, message: 'success', data: safeUser };
  });
}
