# 清橙视觉 · UI 设计规范

## 设计哲学
专业工具风格 — 暗色主题、极简、高对比度。参考 Figma / Canva 的设计工具调性。

## CSS 变量（design-tokens）

```css
:root {
  /* 背景层级 */
  --qc-bg-canvas:    #1a1a2e;   /* 画布底色 */
  --qc-bg-panel:     #1e1e32;   /* 面板 */
  --qc-bg-toolbar:   #252540;   /* 工具栏 */
  --qc-bg-surface:   #2a2a44;   /* 卡片/悬浮 */
  --qc-bg-hover:     #2e2e4a;   /* hover */
  --qc-bg-input:     #252540;   /* 输入框/选择器 */

  /* 文字 */
  --qc-text-primary: #e4e4f0;   /* 主文字 */
  --qc-text-muted:   #8888aa;   /* 次要文字 */
  --qc-text-dim:     #555577;   /* 禁用文字 */

  /* 语义色 */
  --qc-accent:       #e94560;   /* 强调/主色 */
  --qc-accent-hover: #d63850;   /* 强调hover */
  --qc-accent-bg:    rgba(233, 69, 96, 0.1); /* 强调背景 */

  /* 边框 */
  --qc-border:       #333355;   /* 默认边框 */
  --qc-border-light: rgba(255,255,255,0.06); /* 细分隔线 */

  /* 圆角 */
  --qc-radius-sm:    6px;
  --qc-radius-md:    8px;
  --qc-radius-lg:    12px;
  --qc-radius-xl:    16px;

  /* 间距（8px 网格） */
  --qc-space-1: 4px;
  --qc-space-2: 8px;
  --qc-space-3: 12px;
  --qc-space-4: 16px;
  --qc-space-5: 20px;
  --qc-space-6: 24px;
}
```

## 布局规范

### 桌面端（≥768px）
- 顶栏高度：44px
- 左侧工具栏宽度：48px
- 右侧面板宽度：260px
- 面板内 padding：12px

### 移动端（<768px）
- 顶栏高度：44px
- 工具栏改为底部浮动条
- 面板改为 BottomSheet（从底部滑出）

## 组件规格

| 组件 | 高度 | 圆角 | 说明 |
|------|------|------|------|
| 按钮(sm) | 28px | rounded-lg | 工具栏按钮 |
| 按钮(md) | 36px | rounded-lg | 常规操作 |
| 输入框 | 32px | rounded-lg | 文字/数字输入 |
| 选择框 | 32px | rounded-lg | 下拉选择 |
| 面板标题 | -- | -- | text-xs uppercase |

## 文字层级
- 标题：text-sm font-semibold
- 正文：text-xs
- 辅助：text-xs text-[var(--qc-text-muted)]
- 标签：text-xs font-medium uppercase tracking-wider

## 表格/列表
- 图层列表项高度：36px
- 选中态：bg-[var(--qc-accent-bg)] ring-1 ring-accent/30
- Hover：bg-[var(--qc-bg-hover)]

## 对话框
- 宽度：420px（桌面）/ 100vw - 32px（移动）
- 最大高度：80vh
- 圆角：rounded-2xl
- 遮罩：bg-black/60 backdrop-blur-sm
