# `uni-app-vapor` 开发者使用指南 (`DEVELOPER_GUIDE.md`)

> **适用版本**：`uni-app-vapor`（`vapor-ts` 分支）  
> **运行环境**：Node.js `>=22.22.2`、pnpm `>=10.0.0`

---

## 1. 快速启动与常用命令
```bash
pnpm install
pnpm dev              # H5 开发预览（自动同步 HBuilderX 配置）
pnpm dev:mp-weixin    # 微信小程序开发
pnpm build:h5         # H5 生产构建
pnpm typecheck        # TypeScript 严格类型校验
pnpm lint             # ESLint 9 代码校验
pnpm lint:style       # Stylelint 17 样式校验
pnpm test             # Vitest 单元测试
```

## 2. 关键目录与规范
- **Design Tokens 唯一源文件**：`src/ui/tokens/design_tokens.json`（修改后执行 `node scripts/generate-tokens.mjs` 更新 `src/ui/tokens/generated/`）。
- **公共组件与统一反馈**：从 `@/src/components/index.ts` 导入 `showToast` / `hideToast` / `useToast`；页面布局优先组合 `AppSection`、`AppCard`、`AppText`、`AppIcon`、`AppBadge`、`AppEmptyState`、`AppLoading`、`AppErrorState` 与 `wot-ui-x` (`<wd-*>`)。
- **路由与状态**：页面位于 `src/pages/`（TabBar）与 `src/sub/`（分包），通过 `definePage()` 自动生成 `pages.json`；状态管理位于 `src/store/modules/`；HTTP 封装位于 `src/http/`。
- **规范展厅页面**（内置于 `src/sub/examples/`）：
  - `/src/sub/examples/design-system`：Design System 规范展厅
  - `/src/sub/examples/components`：公共组件库展厅
  - `/src/sub/examples/capabilities`：能力与组件实验室
