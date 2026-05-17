# 视觉设计排版工具 · 需求文档

## 文件导航

| 文档 | 路径 | 说明 |
|------|------|------|
| **PRD v2.0** | [prd/design-tool-prd.md](./prd/design-tool-prd.md) | 产品需求文档：定位、功能全景、技术架构、数据库设计 |
| **用户故事** | [user-stories/design-tool-user-stories-v2.0.md](./user-stories/design-tool-user-stories-v2.0.md) | 10 个 Quest 的前端交互设计 + 验收标准 |
| **API 设计** | [api-design/design-tool-api-design.md](./api-design/design-tool-api-design.md) | 后端 RESTful API：用户/项目/模板/AI/文件/导出 |

## 技术栈

| 层 | 选型 |
|----|------|
| 前端 | UniApp (Vue 3) → 微信小程序 |
| 后端 | Node.js + Express + TypeScript |
| 数据库 | MySQL 8.0 + Redis |
| ORM | Prisma |
| 文件存储 | 阿里云 OSS |
| AI | 智谱 GLM-4V |

## 当前状态

- **React 原型**（`/Users/jeanniechen/mvp/qingchen-vision`）：MVP 画布/取色/网格/文字形状/图层/导出/PWA 已完成
- **PRD v2.0**：完整版产品定义，含后端架构、用户系统、云端同步、模板、AI
- **UniApp 版本**：待开发（PRD v2.0 为蓝图）
