# Tailwind CSS v4 与 Token 整合方案 (`TAILWIND_INTEGRATION.md`)

---

## 1. 解决的历史漂移问题

| 问题项 | 原状 | TASK-002 修复结果 |
| :--- | :--- | :--- |
| **`tailwind.config.js` 主色漂移** | 第 29 行硬编码 `primary: 'var(--theme-color, #0957DE)'` | 改为 `'var(--theme-color, #37c2bc)'`，与 `design_tokens.json` 一致 |
| **`main.css` 硬编码紫底** | 第 100 行 `.template-corpus-apply` 硬编码 `#9e58e9` | 改为 `var(--theme-color, #37c2bc)` |
| **扫描范围遗漏 `src/layouts/`** | `content` 与 `@source` 仅扫描 `pages`、`sub`、`components` | 均已补充 `./src/layouts/**/*.{uts,uvue}` |
| **CSS 变量引入缺失** | 未在全局样式导入单源生成的 CSS 变量 | `main.css` 顶层引入 `@import './src/ui/tokens/generated/tokens.css';` |

---

## 2. Tailwind 语义类名映射

在 `tailwind.config.js` 中将语义颜色、圆角与阴影绑定至 `tokens.css` 变量：
- **颜色**：`bg-primary` / `text-primary`、`bg-surface-page` / `bg-surface-card` / `bg-surface-elevated` / `bg-surface-subtle`、`text-ink-primary` / `text-ink-secondary` / `text-ink-muted`、`border-line` / `border-line-strong`、`text-{success,warning,danger,info}`。
- **圆角与阴影**：`rounded-ui-{none,sm,md,lg,xl}`、`shadow-ui-{sm,md,lg}`。
- **`px` / `rpx` 边界**：核心组件尺寸与规范 Token 采用 `px`（满足跨端 44px 触控标准与 Web/App 一致性）；仅极小号辅助字号 `2xs(20rpx)` / `3xs(18rpx)` 保留兼容配置。
- **约束遵守**：未引入 `weapp-tailwindcss`，未修改 Vapor `bytecode` 编译目标。
