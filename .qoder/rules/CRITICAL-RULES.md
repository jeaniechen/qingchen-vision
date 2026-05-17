# 清橙视觉 - 关键规则速查

## 开发前必须检查
- [ ] `.env` 已配置（backend/.env: DATABASE_URL, JWT_SECRET, QINIU_*, ZHIPU_*）
- [ ] `npm run db:migrate && npm run db:seed` 数据库已初始化
- [ ] `npm run typecheck` 前后端均通过
- [ ] 前端从 `@qingchen-vision/shared` 导入类型，不在本地重复定义

## 铁律
1. **类型单一真相源**: shared/ 是唯一类型定义处，前端通过 re-export 使用
2. **组件 colocation**: 与页面紧耦合的组件放在页面同级目录，被多处使用的才抽到 components/
3. **Prisma 单例**: 所有路由通过 `src/db.ts` 获取 PrismaClient，禁止 new PrismaClient()
4. **密码用 bcrypt**: 禁止 SHA-256 等简单哈希
5. **不泄露 passwordHash**: API 返回用户数据前必须解构排除

## 端口
- 前端: 5173 (Vite)
- 后端: 3000 (Fastify)
