import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { config } from '../app.js';

const colorSuggestSchema = z.object({
  imageUrl: z.string().url(),
  projectId: z.string().optional(),
});

const styleIdentifySchema = z.object({
  imageUrl: z.string().url(),
});

const layoutOptimizeSchema = z.object({
  imageUrl: z.string().url(),
  projectId: z.string().optional(),
});

export default async function aiRoutes(fastify: FastifyInstance) {
  // 配色建议
  fastify.post('/api/ai/color-suggest', async (request) => {
    const { imageUrl } = colorSuggestSchema.parse(request.body);

    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.zhipu.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-5v-turbo',
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: imageUrl } },
            { type: 'text', text: '分析这张图片的色彩构成，推荐3-5套配色方案。每套方案包含主色、辅色、点缀色，输出HEX色值。用JSON格式返回。' },
          ],
        }],
      }),
    });

    const data = await response.json() as Record<string, unknown>;
    return { code: 0, message: 'success', data };
  });

  // 风格识别
  fastify.post('/api/ai/style-identify', async (request) => {
    const { imageUrl } = styleIdentifySchema.parse(request.body);

    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.zhipu.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-5v-turbo',
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: imageUrl } },
            { type: 'text', text: '识别这张图片/设计的视觉风格，给出2-3个风格标签（如"日系简约""欧美时尚""中国风""科技感"等），用JSON格式返回。' },
          ],
        }],
      }),
    });

    const data = await response.json() as Record<string, unknown>;
    return { code: 0, message: 'success', data };
  });

  // 排版优化
  fastify.post('/api/ai/layout-optimize', async (request) => {
    const { imageUrl } = layoutOptimizeSchema.parse(request.body);

    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.zhipu.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-5v-turbo',
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: imageUrl } },
            { type: 'text', text: '分析这张设计稿的排版布局，给出3-5条具体改进建议（精确到像素），用JSON格式返回。' },
          ],
        }],
      }),
    });

    const data = await response.json() as Record<string, unknown>;
    return { code: 0, message: 'success', data };
  });
}
