import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import prisma from '../db.js';

const createSchema = z.object({
  name: z.string().min(1).max(128),
  canvasConfig: z.string(),
  elements: z.string(),
  palette: z.string().optional(),
});

const updateSchema = createSchema.partial();

export default async function projectRoutes(fastify: FastifyInstance) {
  fastify.get('/api/projects', async (request) => {
    const { userId } = request.user as { userId: number };
    const projects = await prisma.project.findMany({
      where: { userId, isDeleted: false },
      orderBy: { updatedAt: 'desc' },
    });
    return { code: 0, message: 'success', data: projects };
  });

  fastify.post('/api/projects', async (request, reply) => {
    const { userId } = request.user as { userId: number };
    const data = createSchema.parse(request.body);
    const project = await prisma.project.create({
      data: { userId, ...data, palette: data.palette || '[]' },
    });
    return reply.status(201).send({ code: 0, message: 'success', data: project });
  });

  fastify.get('/api/projects/:id', async (request, reply) => {
    const { userId } = request.user as { userId: number };
    const { id } = request.params as { id: string };
    const project = await prisma.project.findFirst({ where: { id, userId, isDeleted: false } });
    if (!project) return reply.status(404).send({ code: 404, message: '项目不存在', data: null });
    return { code: 0, message: 'success', data: project };
  });

  fastify.put('/api/projects/:id', async (request, reply) => {
    const { userId } = request.user as { userId: number };
    const { id } = request.params as { id: string };
    const data = updateSchema.parse(request.body);
    const result = await prisma.project.updateMany({
      where: { id, userId },
      data: { ...data, version: { increment: 1 } },
    });
    if (result.count === 0) return reply.status(404).send({ code: 404, message: '项目不存在', data: null });
    return { code: 0, message: 'success', data: null };
  });

  fastify.delete('/api/projects/:id', async (request) => {
    const { userId } = request.user as { userId: number };
    const { id } = request.params as { id: string };
    await prisma.project.updateMany({ where: { id, userId }, data: { isDeleted: true } });
    return { code: 0, message: 'success', data: null };
  });
}
