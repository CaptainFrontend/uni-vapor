# 技术栈对比与兼容性矩阵 (`TECH_STACK_MATRIX.md`)

> **基准工程**：`uni-app-vapor`（`vapor-ts` 分支）  
> **对照工程**：`exam-admin`、`hello-uni-app-x`、`hxxt-exam-x`（`uniBestX` V1）、`exam-mobile`（V2）

---

## 1. 全项目技术栈横向对比表

| 维度 | `exam-admin` | `hello-uni-app-x` | `hxxt-exam-x` (`uniBestX`) | `exam-mobile` (V2 现状) | `uni-app-vapor` (`vapor-ts` 模板) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **定位** | 后端 API + 管理后台 | 官方框架示例工程 | V1 线上测评移动端 | V2 测评重构移动端 | 候选 Vapor TS 基础模板 |
| **后端/运行时** | PHP `>=5.4` + ThinkPHP `~5.0` | HBuilderX `^3.99` | Node + Vite `5.2.8` | Node `>=22.22.2` + pnpm `10.6.1` | Node `>=22.22.2` + pnpm `10.6.1` |
| **uni-app 版本** | N/A | HBuilderX 内置 Alpha | `3.0.0-5020420260813002` | `3.0.0-5030920261208003` | `3.0.0-5030920261208003` |
| **Vue 版本** | Vue 2（局部插件） | Vue 3 | Vue `^3.5.13` | Vue `^3.5.13` | Vue `^3.5.13` |
| **Vapor 模式** | N/A | 已开启 (`vapor: true`) | **未开启** | **已开启** (`vapor: true`, `bytecode`) | **已开启** (`vapor: true`, `bytecode`) |
| **业务脚本语言** | PHP + jQuery ES5 | TS (`main.ts`) + UTS | **UTS 为主** (`main.uts`) | **TS 为主** (`main.ts`) | **TS 为主** (`main.ts`) |
| **UI 组件库** | Bootstrap / H+ / Layui / iView | `uni-ui-x` 示例组件 | `rice-ui` + `uni-ui-x` | `wot-ui-x 2.5.0` | `wot-ui-x 2.5.0` |
| **CSS 方案** | 原生 CSS + Layui CSS | 原生 CSS / `uni.scss` | Tailwind v4 + `weapp-tailwindcss` | Tailwind v4 + SCSS | Tailwind v4 + SCSS |
| **状态管理** | PHP Session + 页面状态 | `reactive` 简单对象 | Pinia `^3.0.4` + `x-pinia-s` | Pinia `^3.0.4` + 持久化 | Pinia `^3.0.4` + 持久化 |
| **路由方案** | ThinkPHP MVC 路由 | `pages.json` + 原生跳转 | `uni-pages` + `unix-router-guard` | `uni-pages` + `route-bestX` | `uni-pages` + `route-bestX` |
| **HTTP 请求** | ThinkPHP 服务端 / Axios(局部) | `uni.request` 裸调 | `lime-request` | `request-bestX` | `request-bestX` |
| **代码质量工具** | 无统一 Lint | `check-commit.cjs` | ESLint 9 | ESLint 9 + Stylelint 17 + Vitest + tsc | ESLint 9 + Stylelint 17 + Vitest + tsc |

---

## 2. 与 `vapor-ts` 模板的兼容性分析

### 2.1 `exam-admin` vs `vapor-ts`
- **兼容性判定**：**完全不兼容（架构维度不同）**。
- **原因**：`exam-admin` 是 PHP ThinkPHP 5.0 服务端渲染（MPA）系统，直接操作服务端视图变量（`{$Auth_site_name}`、`{:Url(...)}`）和 Layui/jQuery DOM；`vapor-ts` 是纯前端跨端移动端工程。
- **结论**：**禁止迁移至 `vapor-ts`**，两者通过 REST API（`/api/*`）解耦协作；若未来改造管理后台 UI，应独立评估 PC Web 中后台方案（如 Vue 3 + Element Plus / Ant Design Vue）或局部升级主题样式。

### 2.2 `hello-uni-app-x` vs `vapor-ts`
- **兼容性判定**：**同属 Vapor TS 语法层，但工程定位不兼容**。
- **原因**：`hello-uni-app-x` 虽开启了 `vapor: true` 与 `vapor-default-script-lang: ts`，但它缺少 Vite 工程化体系、Pinia、统一路由守卫、请求层、Tailwind CSS 及组件库，且包含 5,400+ 行官方测试路由（`pages.json`）。
- **结论**：**不迁移**，仅作为 DCloud 原生组件与 API 行为的参考对照库。

### 2.3 `hxxt-exam-x` (`uniBestX`) vs `vapor-ts`
- **兼容性判定**：**同属 uni-app X 生态，但存在核心运行时与组件库代差（中-高迁移成本）**。
- **关键差异点**：
  1. **语言与编译模式差异**：`hxxt-exam-x` 为非 Vapor 模式（`main.uts` + `<script setup lang="uts">`），而 `vapor-ts` 为 Vapor Only + TypeScript（`main.ts` + `<script setup lang="ts">`）。
  2. **UI 组件库替换**：`hxxt-exam-x` 深度使用 `rice-ui`（如 `<rice-icon>` 等）与 `e-chart`、`lime-request`、`unix-router-guard`；`vapor-ts` 使用 `wot-ui-x`、`request-bestX`、`route-bestX`。
  3. **样式构建差异**：`hxxt-exam-x` 依赖 `weapp-tailwindcss 5.5.11`；`vapor-ts` 直接使用 `@tailwindcss/postcss` v4，未引入 `weapp-tailwindcss`。
  4. **API 契约完全兼容**：`hxxt-exam-x/src/api/*.uts` 对接的 `exam-admin` 接口可平滑迁入 `vapor-ts` 的 `src/api/`（改为 `.ts`）。
- **结论**：适合**以 `vapor-ts`（即现有 `exam-mobile`）为目标底座逐步重构迁移**，不可直接覆盖。

### 2.4 `exam-mobile` vs `vapor-ts`
- **兼容性判定**：**100% 同源兼容**。
- **原因**：`exam-mobile` 本身即基于 `uni-app-vapor` (`vapor-ts`) 同版本底座创建（`@dcloudio/uni-app: 3.0.0-5030920261208003`、`wot-ui-x: 2.5.0`、`pinia: ^3.0.4`），且已落地 `useExamEngine`、`QuestionRenderer` 等核心测评能力。
- **结论**：**无需新建重复底座**，直接以 `exam-mobile` 作为 V2 主阵地，同步 `vapor-ts` 后续基础设施升级并清理模板 Demo 页面即可。
