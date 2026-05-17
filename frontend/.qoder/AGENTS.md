# AGENTS.md — 视觉设计排版工具

> **Qoder 入口文件。本项目所有上下文：技术栈、目录结构、开发规范、需求文档索引。**

---

## 项目概览

| 项 | 内容 |
|----|------|
| 产品 | 视觉设计排版工具（待命名） |
| 一句话 | 面向专业设计师的手机排版工具，精准取色 + AI 审美 |
| 主用户 | Zen 的堂妹（专业视觉设计师） |
| 平台 | React PWA，移动优先，可安装到 iOS/Android 桌面 |
| 仓库 | 三个独立仓库：web（前端）、server（后端）、shared（共享类型） |

---

## 仓库结构

```
frontend/          # 前端 Repo — React PWA
backend/        # 后端 Repo — Fastify + Prisma + SQLite
shared/        # 共享类型 Repo — DesignElement、CanvasConfig 等
```

| 仓库 | 部署产物 | 部署方式 | 独立性 |
|------|---------|---------|--------|
| web | 静态文件 (dist/) | scp → Nginx 目录 | 改 UI 不影响后端 |
| server | Node.js 进程 | PM2 restart :3000 | 改 API 不影响前端 |
| shared | npm 包 | 两边 `npm install` | 类型改动同步发布 |

---

## 完整技术栈

### 前端

| 层 | 选型 | 版本/包名 | 说明 |
|----|------|----------|------|
| 框架 | **React** | 19.x | 函数组件 + Hooks |
| 构建 | **Vite** | 8.x | 极速 HMR |
| 语言 | TypeScript | 5.7 | 全栈统一 TS |
| 状态管理 | **Zustand** | 5.x | 轻量，类 Pinia 体验 |
| Canvas | **Konva.js** + react-konva | 9.x | 画布渲染、元素变换、网格层 |
| 样式 | **Tailwind CSS** | 4.x | 原子化 CSS |
| 路由 | react-router | v7 | SPA 路由 |
| PWA | vite-plugin-pwa | - | 可安装到桌面、离线缓存 |
| 取色 | Canvas 2D getImageData | 原生 | 像素级颜色提取 |

### 后端

| 层 | 选型 | 版本/包名 | 说明 |
|----|------|----------|------|
| 运行时 | **Node.js** | 20 LTS | 轻量、事件驱动 |
| 框架 | **Fastify** | 5.x | 高性能、TS 一等公民、内置 Schema 校验 |
| 语言 | TypeScript | 5.x | 全栈统一 TS |
| ORM | **Prisma** | 5.x | 类型安全、自动迁移、VS Code 智能提示 |
| 校验 | Zod | 3.x | 请求体/环境变量校验 |
| 图片处理 | Sharp | 0.33 | 缩略图、导出渲染 |
| 七牛云 SDK | qiniu | npm | 文件上传 OSS |
| 进程守护 | **PM2** | 5.x | 生产进程管理 |

### 数据 & 存储

| 层 | 选型 | 配置 | 说明 |
|----|------|------|------|
| 数据库 | **SQLite**（WAL 模式） | 单文件，ECS 本地 | 零部署、零成本，Prisma 原生支持 |
| 对象存储 | **七牛云 Kodo** | 10GB 免费 + 20GB CDN/月 | 用户图片、导出文件 |
| AI 模型 | **智谱 GLM-5V-Turbo** | API 调用 | 配色建议、风格识别、排版优化 |

### 鉴权

| 层 | 选型 | 说明 |
|----|------|------|
| 认证 | **JWT**（jsonwebtoken） | 用户登录后签发，7 天有效 |
| 中间件 | Fastify hook | 除登录接口外，所有 API 校验 `Authorization: Bearer <token>` |
| 初始用户 | 种子脚本创建 | 堂妹一个用户，启动时种子脚本写入 `users` 表 |

### 文件上传

```
前端 → POST /api/files/upload → Fastify 生成七牛云上传 Token → 前端直传七牛云
```

| 步骤 | 说明 |
|------|------|
| 1. 前端选图 | 相册 / 拍照 / 粘贴 |
| 2. 请求上传 Token | `POST /api/files/upload-token` → 返回 `{ token, key, uploadUrl }` |
| 3. 前端直传七牛云 | 用 Token 直接上传，不经过后端中转 |
| 4. 回调确认 | 上传成功后回调 `POST /api/files/callback` → 写入 `files` 表 |

### 数据备份

| 策略 | 说明 |
|------|------|
| 方式 | cron 定时任务，每天凌晨 3 点 |
| 源 | `backend/data/qingchen.db`（SQLite 文件） |
| 目标 | 七牛云 Kodo，路径 `backups/qingchen-YYYY-MM-DD.db` |
| 保留 | 最近 7 天 + 每月 1 号的版本 |
| 恢复 | 从七牛云下载 → 替换文件 → PM2 restart

### 部署

| 层 | 选型 | 说明 |
|----|------|------|
| 服务器 | ECS 2核4G | 99元/年 |
| 反向代理 | Nginx | Zen 自搭，静态文件 + 反代 Node :3000 |
| 证书 | Let's Encrypt | 免费 SSL |
| 域名 | 已备案域名 | HTTPS 必须 |
| **年费** | **~260 元** | ECS 99 + 域名 60 + AI ~100 |

---

## 当前状态

| 组件 | 状态 | 说明 |
|------|------|------|
| web（前端） | ✅ 完成 | `/Users/jeanniechen/mvp/frontend` — 画布/取色/网格/文字形状/图层/导出/PWA（localStorage 模式） |
| web API 层 | 🔴 待开发 | `src/api/` 替换 localStorage 为后端 API 调用 |
| server（后端） | ✅ 已创建 | `/Users/jeanniechen/mvp/backend` — Fastify + Prisma + SQLite + JWT |
| shared（类型） | ✅ 已创建 | `/Users/jeanniechen/mvp/shared` — 共用类型定义，npm 包 |

---

## 需求文档索引

```
requirements/
├── README.md
├── cost.md                                       # 项目成本总览
├── prd/
│   └── design-tool-prd.md                        # 产品需求（定位、功能全景、交互设计）
├── user-stories/
│   └── design-tool-user-stories-v2.0.md          # 11 个模块的用户故事
└── api-design/
    └── design-tool-api-design.md                 # API 设计（目标态）
```

---

## 技术架构

```
frontend (React PWA)        backend (Fastify)
  │ 移动优先 · PWA · 手势交互              │ Prisma + SQLite
  │ Zustand → API → HTTP                 │ AI 代理 (GLM-5V-Turbo)
  │          │                            │
  │          └── HTTPS ──────────────────┤
  │                                      │
ECS 2核4G (99元/年)
  ├── Nginx → frontend/dist (静态) + 反代 → server :3000
  ├── SQLite (WAL)   项目/用户/调色板
  └── 七牛云 Kodo     图片/CDN

shared (npm)
  └── 前后端共用类型，两边 npm install
```

---

## 分层架构

### 前端分层（frontend/）

```
Pages          # 路由级组件，组装布局，不写业务逻辑
  ↓ props
Components     # UI 组件，接收 props 渲染，不调 API
  ↓ actions
Stores         # Zustand，唯一的状态和数据流入口
  ↓ fetch
API            # 请求封装，调用后端接口，返回类型化数据
  ↓ types
Shared         # @qingchen-vision/shared 中的前端消费类型
```

| 层 | 职责 | 不能做的事 |
|----|------|-----------|
| Pages | 路由入口，组装组件 | 不直接调 API |
| Components | 纯 UI 渲染 | 不持有全局状态 |
| Stores | 状态管理，调用 API | 不写 UI 逻辑 |
| API | HTTP 请求封装 | 不处理业务逻辑 |
| Utils | 纯函数（颜色转换、Canvas 操作） | 不依赖 React |

### 后端分层（backend/）

```
Routes         # 校验输入 → 调 Service → 格式化响应
  ↓
Services       # 业务逻辑，协调多个 Prisma 操作
  ↓
Prisma         # ORM，数据库读写
  ↓
SQLite         # 数据持久化

Hooks           # Fastify hooks，横切关注点（鉴权、日志、错误）
  ↓（注入 req）
Routes / Services
```

| 层 | 职责 | 不能做的事 |
|----|------|-----------|
| Routes | 参数校验（Zod）、调 Service、返回 HTTP 响应 | 不写业务逻辑 |
| Services | 业务逻辑、事务编排 | 不操作 req/res |
| Prisma | 数据库 CRUD | 不写业务判断 |
| Hooks | 鉴权、日志、错误拦截 | 不处理业务 |

### 共享类型（shared/）

```typescript
// @qingchen-vision/shared
// 前后端共用，前端 install 最新版，后端的唯一真相源

export interface DesignElement { ... }
export interface CanvasConfig { ... }
export interface ProjectDTO { ... }
export interface ApiResponse<T> { ... }
```

---

## 目录结构

### frontend/（前端）

```
frontend/
├── src/
│   ├── pages/                  # 路由级页面
│   │   ├── IndexPage.tsx       # 首页（项目列表 + 模板入口）
│   │   ├── EditorPage.tsx      # 编辑器（核心页面）
│   │   ├── TemplatesPage.tsx   # 模板市场
│   │   └── ProfilePage.tsx     # 个人中心
│   ├── components/
│   │   ├── canvas/             # Canvas（画布、网格层、变换框）
│   │   ├── panels/             # 面板（属性、图层、调色板、AI）
│   │   ├── layout/             # 布局（顶栏、浮动 Pill、半屏 Sheet）
│   │   └── ui/                 # 通用 UI
│   ├── stores/                 # Zustand Store
│   ├── hooks/                  # 自定义 Hooks
│   ├── api/                    # 请求封装（auth、projects、files、ai）
│   └── utils/                  # 纯函数（color、canvas、export）
├── public/                     # 静态资源
├── package.json
├── vite.config.ts
└── tsconfig.json
```

### backend/（后端）

```
backend/
├── src/
│   ├── index.ts                # 入口，启动 Fastify
│   ├── app.ts                  # Fastify 配置（插件、hooks、路由注册）
│   ├── routes/                 # 路由层
│   │   ├── auth.ts             # 登录/注册
│   │   ├── projects.ts         # 项目 CRUD
│   │   ├── files.ts            # 文件上传 Token
│   │   ├── ai.ts               # AI 代理
│   │   └── export.ts           # 导出任务
│   ├── services/               # 业务逻辑层
│   ├── hooks/                  # Fastify hooks（鉴权、日志、错误）
│   ├── utils/                  # 工具（jwt、qiniu）
│   └── types/                  # 服务端专属类型
├── prisma/
│   ├── schema.prisma           # 数据库 Schema
│   └── seed.ts                 # 种子脚本
├── data/                       # SQLite 文件（gitignore）
├── scripts/
│   └── backup.sh               # 定时备份
├── package.json
└── tsconfig.json
```

### shared/（共享类型）

```
shared/
├── src/
│   ├── index.ts                # 统一导出
│   ├── types/
│   │   ├── design.ts           # DesignElement、CanvasConfig
│   │   ├── project.ts          # ProjectDTO
│   │   └── api.ts              # ApiResponse<T>、PaginationDTO
├── package.json
└── tsconfig.json
```

---

## 核心数据模型

```typescript
// 设计元素
interface DesignElement {
  id: string; type: 'text'|'rect'|'circle'|'line'|'image';
  x: number; y: number; width: number; height: number;
  rotation: number; opacity: number; locked: boolean; visible: boolean; name: string;
  text?: { content; fontFamily; fontSize; color; lineHeight; align };
  shape?: { fill; stroke; strokeWidth; cornerRadius? };
}

// 画布配置
interface CanvasConfig {
  width: number; height: number; preset?: string;
  backgroundColor: string; showGrid: boolean; gridSize: number; zoom: number;
}
```

---

## 关键交互模式

### 移动端（<768px）

- **画布是主角**：全屏 Canvas，UI 按需出现
- **浮动 Pill**：底部居中毛玻璃条，上下文切换：
  - 未选中 → `[+文字] [+形状] [取色] [图层]`
  - 已选中 → `[名称] [色块] [W×H] [···]`
- **半屏 Sheet**：默认 45vh，可拖拽到 75vh，含属性/图层/AI 三个 Tab
- **手势**：双指缩放画布、单指拖拽元素、下滑关闭 Sheet

### 桌面端（≥768px）

- 三栏布局：左工具栏 48px + 中画布 + 右面板 280px
- 顶栏：返回/项目名/撤销/重做/缩放/网格/导出

---

## 环境变量

```bash
# backend/.env（生产环境，不提交 Git）

# 数据库
DATABASE_URL="file:./data/qingchen.db"

# JWT
JWT_SECRET="<随机生成 64 位字符串>"

# 智谱 AI
ZHIPU_API_KEY="<your-api-key>"

# 七牛云 Kodo
QINIU_ACCESS_KEY="<your-ak>"
QINIU_SECRET_KEY="<your-sk>"
QINIU_BUCKET="qingchen-vision"
QINIU_DOMAIN="<your-cdn-domain>"
QINIU_CALLBACK_URL="https://<domain>/api/files/callback"

# 初始用户（种子脚本）
SEED_USER_NAME="堂妹"
SEED_USER_PASSWORD="<初始密码>"
```

---

## 编码规范

### 前端（React + TypeScript）
- 函数组件 + Hooks，不写 class
- 状态管理走 Zustand Store
- Canvas 操作封装在 `utils/canvas.ts`
- 颜色值用设计令牌（CSS 变量），不硬编码 hex
- 移动端触摸目标 ≥ 44px

### 后端（Node.js Fastify）
- routes 只做 Zod 校验 + 调 Service + 返回响应
- services 写全部业务逻辑，不碰 `request` / `reply`
- 数据库操作通过 Prisma，不手写 SQL
- 敏感配置走环境变量，不提交代码
- AI Key 后端代理，前端永远看不到
- shared 类型是唯一真相源，server `types/` 只放服务端专属类型

---

## 部署

```
ECS 2核4G (99元/年)
├── Nginx (Zen 自搭)
│   ├── /var/www/frontend/  ← frontend/dist 静态文件
│   └── /api/* → http://127.0.0.1:3000
├── PM2 → backend/dist/index.js :3000
├── SQLite (WAL) → backend/data/qingchen.db
└── cron → backup.sh → 七牛云 Kodo
```

每次部署独立：

```
frontend: npm run build → rsync dist/ → Nginx
backend:  git pull → npm install → npm run build → PM2 restart
```

年费：ECS 99 + 域名 60 + AI ~100 ≈ 260 元/年

---

## 产品配色（设计令牌）

| Token | 色值 | 用途 |
|-------|------|------|
| `--qc-accent` | #FF5E3A | 品牌强调色 |
| `--qc-bg-canvas` | #F2F2F7 | 编辑器背景 |
| `--qc-bg-panel` | #FFFFFF | 面板/卡片 |
| `--qc-text-primary` | #1D1D1F | 主文本 |
| `--qc-text-muted` | #8E8E93 | 次要文本 |
| `--qc-border` | #E5E5EA | 分割线 |
