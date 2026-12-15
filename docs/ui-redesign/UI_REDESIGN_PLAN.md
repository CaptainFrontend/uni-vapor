# `uni-app-vapor` UI 与工程改造路线图 (`UI_REDESIGN_PLAN.md`)

> **适用范围**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts` 基础模板自身演进规划，TASK-002 ~ TASK-007）。  
> **前置约束**：当前为 TASK-001 审计阶段，本计划待人工确认后逐阶段启动。

---

## 阶段规划总览

### TASK-002：统一设计系统与 Design Tokens 收敛（P0）
- **目标**：消除多源色值漂移，建立唯一真源的 Design System。
- **核心任务**：
  1. 对齐 `src/ui/tokens.ts`、`design_tokens.json`、`theme.json`、`tailwind.config.js` 与 `main.css`（消除 `#0957DE`、`#9e58e9` 硬编码冲突）；
  2. 补全 `shadow`、`motion`、`z-index` 与 `px`/`rpx` 跨端尺度规范；
  3. 扩展 `buildWotThemeVars()`，覆盖 `wot-ui-x` 高频组件（按钮、输入框、卡片、弹窗）主题变量；
  4. 修正 `tailwind.config.js` 与 `main.css` 的 `@source` 扫描范围（纳入 `src/layouts/`），同步更新 `DESIGN.md` 路径表述。

### TASK-003：公共组件体系升级与反馈统一（P0）
- **目标**：解决“装而不用”与双入口问题，补齐基础状态组件。
- **核心任务**：
  1. 统一 `showUiFeedback()` 与 `useToast()`（`AppToast`），消除混用；
  2. 新增公共状态组件：`AppEmptyState`（空状态）、`AppLoading`（骨架/加载态）、`AppErrorState`（错误重试）、`AppCard`（标准容器卡）；
  3. 推广 `AppText` 覆盖率，确保全局 `fontScale` 一致生效；
  4. 明确 `uni-icons` 与 `lime-icon` 使用规范，评估精简冗余字体资源。

### TASK-004：模板首页与 TabBar 结构重构（P1）
- **目标**：摆脱“README 说明书式首页”，打造清晰可演示、易裁剪的现代化模板门面。
- **核心任务**：
  1. 重构 `src/pages/index/index.uvue`：精简纯静态文档区块，突出模板核心能力导航与组件展厅入口；
  2. 合并冗余页面：`basic.uvue`、`function.uvue` 与 `sub/examples/capabilities.uvue` 整合为单一「能力与组件实验室」；
  3. 优化 `src/pages/me/me.uvue` 与 `src/pages/ai/ai.uvue`，使 `me` 页采用 `wot-ui-x` 列表/开关交互，`ai` 页接入 `request-bestX` `StreamTask` 流式演示。

### TASK-005：示例分包与 `wot-ui-x` 高频场景样板建设（P1）
- **目标**：让 `src/sub/examples/` 与 `src/sub/auth/` 成为真正的最佳实践样板。
- **核心任务**：
  1. 重写 `src/sub/examples/form.uvue` 与 `src/sub/auth/login.uvue`，全面使用 `wot-ui-x` 表单/输入/校验组件；
  2. 重写 `src/sub/examples/list.uvue` 与 `detail.uvue`，接入 `z-paging-x` 及完整的 Loading/Empty/Error 四态；
  3. 补充 `mp-html` 富文本示例与 `src/http/` 上传/下载高层封装示例。

### TASK-006：工程脚本修复与测试补齐（P1）
- **目标**：提升模板可裁剪性与核心模块可靠性。
- **核心任务**：
  1. 修复 `scripts/clean-demo-pages.mjs` 对 `src/sub/examples/` 及演示 Tab 的一键裁剪能力（提供 `--dry-run` 验证）；
  2. 补充 `src/http/instances/internal/refresh.ts`、`src/theme/generate.ts` 与表单校验的 Vitest 单元测试；
  3. 统一修正 `AGENTS.md` 与 `base-lines.md` 中的历史残留表述。

### TASK-007：全平台实机编译与视觉验收（P0 交付门禁）
- **目标**：消除 `PLATFORM_COMPATIBILITY.md` 中所有「待验证」项。
- **核心任务**：
  1. 在 H5、微信小程序、Android、iOS、HarmonyOS 跑通编译与核心交互走查（重点验证 Tailwind v4 类名、暗黑模式、安全区、>=44px 热区）；
  2. 明确 `mp-alipay` 对 `wot-ui-x` 与 Vapor `bytecode` 的支持边界并更新兼容矩阵。
