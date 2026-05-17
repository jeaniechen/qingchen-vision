import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || '3000'),
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  qiniu: {
    accessKey: process.env.QINIU_ACCESS_KEY!,
    secretKey: process.env.QINIU_SECRET_KEY!,
    bucket: process.env.QINIU_BUCKET!,
    domain: process.env.QINIU_DOMAIN!,
  },
  zhipu: {
    apiKey: process.env.ZHIPU_API_KEY!,
  },
};
