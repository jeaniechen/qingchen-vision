# 清橙视觉 · 前端代码规范

## 技术栈
- React 18 + TypeScript (strict mode)
- Vite 5 + Tailwind CSS 4
- Zustand 状态管理
- react-router v7 路由
- Konva.js + react-konva Canvas 引擎
- colord 颜色处理

## 目录结构（铁律）

```
src/
├── pages/           # 页面文件（一个页面一个目录）
│   └── {page}/
│       ├── index.tsx         # 页面入口（≤250行）
│       ├── components/       # 页面专属组件
│       └── constants.ts      # 页面专属常量
├── components/      # 全局共享组件
│   └── {domain}/    # 按功能域分目录
├── stores/          # Zustand stores（一个文件一个 store）
├── hooks/           # React custom hooks（useXxx）
├── types/           # TypeScript 类型定义
├── config/          # 配置常量（预设、选项）
├── utils/           # 纯函数工具
└── styles/          # 全局样式 + CSS 变量
```

## 组件规范

### 文件命名
- 组件文件：`PascalCase.tsx`（如 `ColorPicker.tsx`）
- Hook 文件：`useXxx.ts`（如 `useCanvasZoom.ts`）
- Store 文件：`xxxStore.ts`（如 `editorStore.ts`）
- 类型文件：`xxx.ts`（如 `element.ts`）

### 组件拆分
- 页面组件必须拆分为 `index.tsx` + `components/` 子目录
- 单个组件文件 ≤ 300 行
- 单个函数/方法 ≤ 50 行
- JSX 嵌套 ≤ 3 层（超过必须抽取子组件）

### 组件模板
```tsx
// 1. imports (React → 第三方 → 项目内)
import { useState } from 'react';
import { useEditorStore } from '../../stores/editorStore';

// 2. types
interface Props {
  title: string;
  onClose: () => void;
}

// 3. component
export default function MyComponent({ title, onClose }: Props) {
  // hooks
  const store = useEditorStore();
  
  // handlers
  const handleClick = () => { /* ... */ };
  
  // render
  return <div>{title}</div>;
}
```

## 状态管理（Zustand）

- 一个 store 一个文件，用 `create<T>()` 泛型
- Store 命名：`useXxxStore`
- 禁止在组件内直接修改 store 深层字段，必须通过 actions
- 复杂逻辑抽到 `hooks/` 中，store 只做数据存储

## 样式规范

- 首选 Tailwind 原子类
- 组件特有样式用 `className`，不新建 CSS 文件
- 全局设计变量定义在 `src/styles/design-tokens.css`
- 颜色值必须引用 CSS 变量，禁止到处硬编码 hex

## API 调用规范（后续启用）

- 统一通过 `src/api/request.ts` 发送请求
- 响应拦截器自动解包 `{ code, data, message }`
- 禁止组件内直接写 fetch/axios

## 禁止事项

- ❌ `any` 类型（除非第三方库回调）
- ❌ 组件内直接操作 DOM（使用 ref）
- ❌ 未读文件就编辑
- ❌ 擅自创建文档文件（*.md）
- ❌ 硬编码颜色 hex 值
- ❌ 单个文件超过 300 行
