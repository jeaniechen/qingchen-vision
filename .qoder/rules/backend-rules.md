# 后端开发规则 (Fastify + Prisma + SQLite)

## Prisma
- 单例: `import prisma from '../db.js'`，禁止 `new PrismaClient()`
- 所有查询使用参数化（Prisma 默认安全）
- 软删除: `isDeleted: true`，查询默认过滤 `isDeleted: false`
- JSON 字段存储用 string 类型（SQLite 限制）

## 路由
- 路由文件放 `src/routes/`，按模块划分
- 导出 default function，接收 FastifyInstance
- 请求验证用 Zod schemas
- 响应格式: `{ code: 0, message: 'success', data: ... }`

## 认证
- JWT via `@fastify/jwt`
- 全局 `onRequest` hook 在 `src/hooks/auth.ts`
- `/api/auth/login` 无需认证
- 用户 ID 从 `request.user.userId` 获取

## 安全
- 密码: bcrypt (cost=10)，禁止 SHA-256
- API 响应绝不返回 `passwordHash` 字段
- CORS: 生产环境限制 origin，开发环境允许全部

## 配置
- 环境变量在 `src/app.ts` 集中管理
- 敏感信息（JWT_SECRET, API_KEY）只走环境变量
- 默认值仅用于 dev（如 JWT_SECRET='dev-secret'）
