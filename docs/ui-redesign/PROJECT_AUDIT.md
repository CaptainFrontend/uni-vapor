# `uni-app-vapor` 基础模板工程架构审计报告 (`PROJECT_AUDIT.md`)

> **任务编号**：TASK-001  
> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（Git 分支：`vapor-ts`）  
> **审计基准日期**：2026-12-15

---

## 1. 执行前环境与 Git 状态记录

- **工作目录**：`F:\project\hxxt-templates\uni-app-vapor`
- **当前分支**：`vapor-ts`（与 `origin/vapor-ts` 同步）
- **运行环境**：Node.js `v24.15.0`、pnpm `10.6.1`（`package.json` 要求 `node >=22.22.2`、`pnpm >=10.0.0`）
- **工作区状态**：无已修改的源码文件，无暂存变更；仅存在本轮审计输出目录 `docs/ui-redesign/`（未跟踪）。
- **最近提交**：
  - `59b5d729b feat(tabbar): 在 TabBar 中部启用 AI 智能助手入口`
  - `5fbbde303 chore: 重构工程规范与设计体系并清理作者信息`
  - `6aab7c6b4 feat(template): 完成 Vapor Only + TypeScript 模板重构与 Wot UI X 接入`

---

## 2. 技术栈核查（均附文件依据）

| 技术项 | 实际版本 / 配置 | 核查依据文件 |
| :--- | :--- | :--- |
| **uni-app X** | `3.0.0-5030920261208003` | `package.json` (`@dcloudio/uni-app`, `@dcloudio/vite-plugin-uni` 等) |
| **Vue** | `^3.5.13` | `package.json` (`dependencies.vue`) |
| **TypeScript** | `~5.8.3`（`strict: true`） | `package.json`、`tsconfig.json`、`tsconfig.typecheck.json` |
| **Vapor 模式** | `vapor: true`, `vapor-default-script-lang: ts`, `vapor-render-target: bytecode`, `styleIsolationVersion: 2` | `manifest.config.ts` (L37-L42) |
| **Vite** | `5.2.8` | `package.json`、`vite.config.ts` |
| **Node.js / pnpm** | `>=22.22.2` / `>=10.0.0` (`pnpm@10.6.1`) | `package.json` (`engines`, `packageManager`) |
| **HBuilderX** | 通过 `@dcloudio/hbuilderx-cli ^1.2.0` 与 `scripts/sync-hbuilderx.mjs` 协同 | `package.json`、`scripts/sync-hbuilderx.mjs` |
| **UI 组件库** | `wot-ui-x` (`2.5.0`，`uni_modules` 模式) | `uni_modules/wot-ui-x/package.json`、`src/ui/adapter.ts` |
| **Pinia** | `^3.0.4` + `pinia-plugin-persistedstate ^4.7.1` | `package.json`、`src/store/` |
| **Tailwind CSS** | `^4.3.3` + `@tailwindcss/postcss ^4.3.3` | `package.json`、`tailwind.config.js`、`main.css` |
| **SCSS** | `sass ^1.63.2` + `sass-loader 10.4.1` | `package.json`、`uni.scss`、`src/style/` |
| **路由方案** | `uni-pages` 自动生成 + `uni_modules/route-bestX` | `plugins/vite-plugin-uni-pages.ts`、`src/router/` |
| **国际化** | `src/i18n/` + `uni_modules/lime-i18n`（支持 `zh-CN`、`en-US`） | `src/i18n/index.ts`、`src/i18n/locales/` |
| **构建与质检** | ESLint `^9.39.4`、Stylelint `^17.15.0`、Vitest `2.1.9`、Plop `^4.0.5`、openapi-ts-request | `package.json`、`vitest.config.ts` |

---

## 3. 目录结构与职责分析

| 目录 | 实际内容与职责 | 依赖关系 | 当前状态 / 发现的问题 |
| :--- | :--- | :--- | :--- |
| `src/` | 业务与核心源码根目录（含 `AppRoot.uvue`） | 依赖 `uni_modules/` 与 `static/` | 规范统一使用 `.ts` + `.uvue` |
| `src/pages/` | 5 个 TabBar 主页面（`index`、`basic`、`function`、`ai`、`me`） | 依赖 `src/tabbar/`、`src/components/`、`wot-ui-x` | 全部为模板演示/引导页 |
| `src/sub/` | 4 个分包目录（`auth`、`examples`、`privacy`、`webview`） | 依赖 `src/api/`、`src/router/` | `examples` 为演示页，`clean-demo-pages.mjs` 默认未覆盖 |
| `src/components/` | 5 个公共组件（`AppText`、`AppToast`、`NavBar`、`NestedScroll`、`TabbarMaskModal`） | 依赖 `src/theme/`、`src/store/` | 成熟度高，但缺表单/列表类业务通用封装 |
| `src/composables/` | **不存在**（实际 Hooks 位于 `src/hooks/`：`useAppRoot.ts`、`useBackPressExit.ts`） | 被页面与 `AppRoot.uvue` 引用 | 目录命名与部分文档习惯存在轻微差异 |
| `src/stores/` | **不存在**（实际目录为 `src/store/`：`app`/`font`/`i18n`/`modal`/`theme`/`token`/`user`） | 被 `main.ts` 与各页面引用 | 成熟且模块化清晰 |
| `src/http/` | `index.ts`、`openapi.ts`、`error/`、`instances/`（多实例、Refresh 单飞锁） | 依赖 `uni_modules/request-bestX`、`src/store/` | 成熟，支持 `upload`/`download`/`stream`（底层） |
| `src/router/` | `config.ts`、`index.ts`、登录守卫、维护守卫 | 依赖 `uni_modules/route-bestX` | 成熟，支持黑白名单策略切换 |
| `src/ui/` | `tokens.ts`、`adapter.ts`、`index.ts`（Design Tokens 与 `wot-ui-x` 映射） | 依赖 `uni_modules/wot-ui-x` | 核心 Token 体系已建立，待扩展更多复合语义 |
| `src/theme/` | `index.ts`、`generate.ts`（亮/暗主题与主色派生） | 依赖 `theme.json` | 成熟，支持 5 套预置主色与动态计算暗色 |
| `src/utils/` | `auth/`、`permission/`、`report/`、`systemInfo/`、`toast/` | 依赖 `@/src/config/` | 成熟，遵循 Utils-First |
| `static/` | `tabbar/*.png`、`iconfont.ttf`、`uniicons.ttf`、`webview/` | 被 `pages.config.json` 与组件引用 | 资源轻量（TabBar PNG 仅 347B~1.9KB） |
| `uni_modules/` | `wot-ui-x`、`request-bestX`、`route-bestX`、`crypto-bestX`、`rxjs-bestX`、`lime-*`、`mp-html`、`z-paging-x`、`uni-icons` | 被 `src/` 引用 | 核心能力完整；`wot-ui-x` 支付宝支持未标注 |
| `plugins/` | 16 个自定义 Vite 插件（`uni-pages`、`uni-layouts`、`root-plugin`、`tabbar-views`、`alipay-tabbar`、`html-to-uni` 等） | 被 `vite.config.ts` 调用 | 高度自动化，但插件数量多需注意升级维护 |
| `scripts/` | 21 个工程脚本（构建、环境切换、健康检查、HBuilderX 同步、Demo 清理等） | 被 `package.json` 调用 | `clean-demo-pages.mjs` 默认 `--pattern Demo` 与 `src/sub/examples` 不匹配 |
| `docs/` | VitePress 文档与设计/架构指南（含 `DESIGN.md` 对接说明） | 独立文档站 | 完备 |
| `tests/` | 20 个 Vitest 单元测试文件（91 条用例） | 覆盖路由、TabBar、插件、Toast、UI Adapter | 全部通过，但业务页面与表单组件测试覆盖较少 |

---

## 4. 工程架构成熟度评估

- **已成熟模块**：
  1. **页面自动路由与根容器注入**：`vite-plugin-uni-pages` + `root-plugin` 自动从 `definePage` 提取元数据写入 `pages.json`/`pages.config.json` 并包裹 `AppRoot.uvue`。
  2. **HTTP 与鉴权体系**：`request-bestX` + `src/http/` 实现多实例、H5 代理前缀解析、Token 注入与 `tryRefreshToken` 单飞刷新锁。
  3. **路由守卫与多端 TabBar**：支持黑白名单拦截、维护模式、4 种 TabBar 策略及支付宝原生返回键补丁。
  4. **主题与环境变量**：`.env.*` + `manifest.config.ts` 单源生成 + `theme.json`/`tokens.ts` 联动。
- **需优化模块**：
  1. **`wot-ui-x` 落地深度不足**：虽然装了 102 个组件，但模板页面仅使用了 `wd-button`、`wd-tag`、`wd-config-provider` 3 个组件。
  2. **Demo 清理脚本脱节**：`scripts/clean-demo-pages.mjs` 与实际 `src/sub/examples/` 目录命名不一致。
  3. **上传/下载/流式封装未在 `src/http/` 暴露业务示例**：底层 `request-bestX` 已导出 `StreamTask`、`DownloadResult`，但 `src/http/` 尚未提供高层统一封装方法。
