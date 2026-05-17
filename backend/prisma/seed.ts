import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const username = process.env.SEED_USER_NAME || '堂妹';
  const password = process.env.SEED_USER_PASSWORD || 'admin123';

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    console.log(`用户 "${username}" 已存在，跳过种子脚本`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      username,
      passwordHash,
      nickname: username,
    },
  });

  console.log(`初始用户已创建: ${username}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
