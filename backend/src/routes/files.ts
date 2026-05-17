import type { FastifyInstance } from 'fastify';
import { config } from '../app.js';
import qiniu from 'qiniu';

export default async function fileRoutes(fastify: FastifyInstance) {
  fastify.post('/api/files/upload-token', async (request) => {
    const { userId } = request.user as { userId: number };
    const mac = new qiniu.auth.digest.Mac(config.qiniu.accessKey, config.qiniu.secretKey);

    const key = `uploads/${userId}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    const putPolicy = new qiniu.rs.PutPolicy({
      scope: `${config.qiniu.bucket}:${key}`,
      expires: 3600,
    });

    const token = putPolicy.uploadToken(mac);

    return {
      code: 0,
      message: 'success',
      data: { token, key, uploadUrl: 'https://upload.qiniup.com' },
    };
  });
}
