# 全栈核心规则

## 单一真相源
- `shared/src/index.ts` 是类型定义的唯一来源
- 前端 types/ 目录仅做 re-export，不定义已存在的类型
- API 响应格式: `{ code: number, message: string, data: T }`

## 开发流程
1. 修改 Prisma schema → 运行 `npx prisma migrate dev`
2. 后端路由直接使用 Prisma（简单 CRUD 不需要 Service 层）
3. 复杂业务逻辑（外部 API、事务）可抽到 `src/services/`
4. 前后端联调：前端 Vite proxy 自动转发 `/api` 到后端

## 目录结构
```
qingchen-vision/
├── frontend/     # React + Vite + Zustand
├── backend/      # Fastify + Prisma + SQLite
├── shared/       # @qingchen-vision/shared 共用类型
└── .qoder/       # AI Agent 规则和技能
```

## 命名规范
- 文件名: PascalCase (组件), camelCase (hooks/utils), kebab-case (配置文件)
- API 字段: camelCase（与 shared 类型保持一致）
- 数据库: snake_case（Prisma 自动映射）
