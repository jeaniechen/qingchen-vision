import type { FastifyInstance } from 'fastify';
import { z } from 'zod';

const exportSchema = z.object({
  projectId: z.string(),
  format: z.enum(['png', 'jpg']),
  scale: z.enum(['1', '2', '3']),
  withGrid: z.boolean().default(false),
});

export default async function exportRoutes(fastify: FastifyInstance) {
  // 提交导出任务
  fastify.post('/api/export', async (request, reply) => {
    const { userId } = request.user as { userId: number };
    const data = exportSchema.parse(request.body);

    // TODO: 实际导出逻辑（Sharp 渲染）
    return reply.status(202).send({
      code: 0,
      message: '导出任务已提交',
      data: { projectId: data.projectId, status: 'pending' },
    });
  });

  // 查询导出状态
  fastify.get('/api/export/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    // TODO: 查询导出记录
    return { code: 0, message: 'success', data: { id, status: 'done', fileUrl: '' } };
  });
}
