# 前端开发规则 (React + Vite + Zustand)

## 组件组织
- 页面组件放 `pages/`，布局组件放 `components/layout/`，业务组件放 `components/panels/|canvas/|tools/`
- 与页面紧耦合的子组件 colocate 在页面目录下
- 被 2 个以上页面使用的组件才提升到 `components/`
- 自定义 hook 统一放 `hooks/`

## 状态管理
- Zustand store 在 `stores/`，每个 store 一个文件
- 组件内局部状态用 `useState`
- 跨组件共享但不需要持久化的用 Context（按需）

## 类型使用
- 从 `@qingchen-vision/shared` 导入共用类型
- 前端专属类型（Command, ToolType 等）通过 `types/element.ts` re-export
- 禁止 `as any`，除非与第三方库交互

## UI 设计
- Tailwind CSS v4 + CSS 自定义属性（`--qc-*`）
- 主题色: `#FF5E3A` (accent orange)
- 间距: 4px 基础网格
- iOS safe-area 支持: `env(safe-area-inset-*)`
