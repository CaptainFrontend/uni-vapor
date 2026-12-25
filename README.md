<h1 align="center">uni-app-vapor</h1>

<p align="center">
  <strong>面向 uni-app X 的 Vapor Only + TypeScript 跨端工程模板</strong><br>
  一套代码编译至 <b>iOS · Android · 鸿蒙 · Web · 微信小程序 · 支付宝小程序</b><br>
  Vue 3 · TypeScript · Vite 5 · Tailwind CSS v4 · Wot UI X · Pinia
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Mode-Vapor%20Only-10b981?style=flat-square" alt="Vapor Only">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D22.22.2-green?style=flat-square" alt="Node.js">
  <img src="https://img.shields.io/badge/pnpm-%3E%3D10.0.0-orange?style=flat-square" alt="pnpm">
  <img src="https://img.shields.io/badge/HBuilderX-%3E%3D5.26-blue?style=flat-square" alt="HBuilderX">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License MIT">
</p>

---

## 核心架构与能力

### 1. 全端原生覆盖（Vapor Only）

统一运行在 `uni-app-x.vapor = true` 模式，告别 VDOM 双轨维护成本，一套 TypeScript 业务代码直通主流终端：

| 平台端 | 编译产物 / 运行时 | 工程化支持 |
| :--- | :--- | :--- |
| **iOS** | Swift 原生编译 | 原生液态玻璃效果、原生页面栈导航 |
| **Android** | Kotlin 原生编译 | 沉浸式状态栏、物理返回键拦截 |
| **HarmonyOS** | ArkTS 原生编译 | 规避 ArkTS 模板解析与 prop 解构限制 |
| **Web / H5** | Vite 5 + Vapor | 浏览器历史同步、Docker + Nginx 部署 |
| **微信小程序** | 小程序原生运行时 | 自动分包编排、包体积预算检查 |
| **支付宝小程序** | 小程序原生运行时 | 宿主页与 TabBar 容器解耦 |

### 2. Vue 全家桶等价开发体验

| 能力域 | 内置实现 | 核心特性 |
| :--- | :--- | :--- |
| **路由** | `route-bestX`（`useRoute` / `useRouter`） | 对标 Vue Router 4，支持责任链守卫、TabBar 拦截与深度返回控制 |
| **状态** | 官方 Pinia Vapor | 全端统一状态管理与持久化存储，TypeScript 强类型约束 |
| **网络** | `request-bestX`（`http` / `useQuery` / `useMutation`） | 多实例、拦截器、Token 自动刷新、请求去重、缓存与 SSE 流式请求 |
| **样式** | Tailwind CSS v4 + Design Tokens | 原子化样式、`theme.json` 亮暗主题与安全区适配 |

### 3. 设计系统与公共组件

- **组件库**：集成 `Wot UI X`（`uni_modules/wot-ui-x`），并通过 [src/theme/wot-ui.ts](src/theme/wot-ui.ts) 对接项目主题变量。
- **Token 流水线**：以 [DESIGN.md](DESIGN.md) 与 [src/ui/tokens/design_tokens.json](src/ui/tokens/design_tokens.json) 为数据源，通过 `node scripts/generate-tokens.mjs` 自动生成 CSS / SCSS / TS Token 产物。
- **公共组件体系**：[src/components/index.ts](src/components/index.ts) 统一导出 `base/`（`AppBadge`、`AppDivider`、`AppIcon`）、`display/`（`AppCard`、`AppSection`）、`feedback/`（`AppEmptyState`、`AppErrorState`、`AppLoading`）及 `AppText`、`AppToast`、`NavBar`。
- **内置演示与 TabBar**：提供 5 种 TabBar 运行模式与 2 种 UI 形态（含中部 AI 智能助手入口 [src/pages/ai/ai.uvue](src/pages/ai/ai.uvue)），以及设计系统/组件示例页。

---

## AI 协作与工程护栏

本项目针对 AI 编程工具（Antigravity、Codex、Claude Code）设计了完整的工程规范与门禁，避免生成不可维护的“一次性代码”：

- **规范入口**：[AGENTS.md](AGENTS.md) 与 [CLAUDE.md](CLAUDE.md) 定义统一的技术栈锁定、复杂度分级与跨端红线。
- **分层规则与知识库**：`.agents/rules/`（Always On 底线 + Glob 按需规则）与 `uni-app-vapor-skill`（**1 个入口 + 11 个专业分册**），覆盖 UTS 类型边界、样式布局、跨端运行时坑点、页面/接口/路由/TabBar 模板。
- **自动化门禁**：内置 `eslint-plugin-uts`、Stylelint、`tsc --strict`、Vitest、Husky 提交钩子与 `pnpm health` 健康自检。

---

## 快速开始

### 环境要求

- **Node.js** `>= 22.22.2` · **pnpm** `>= 10.0.0` · **HBuilderX** `>= 5.26`
- **原生端工具**：Android（JDK 17 + Android SDK）、iOS（macOS + Xcode）、鸿蒙（DevEco Studio）

### 安装与运行

```bash
pnpm install
pnpm dev:web
```

> 运行 App 或小程序前，请先复制 `.env.local.example` 为 `.env.local` 并补充 `VITE_DCLOUD_APPID` 等配置，且确保本机 HBuilderX 已启动。完整步骤见[快速开始](docs/guide/getting-started.md)。

### 新项目启动清单

基于本模板创建新业务项目时，建议依次完成以下步骤：

1. **环境变量**：复制 `.env.local.example` 为 `.env.local`，填写 `VITE_DCLOUD_APPID`、`VITE_WX_APPID` 等标识，并在 `.env.development` / `.env.test` / `.env.production` 中替换真实接口域名 `VITE_SERVER_BASEURL`。
2. **合规配置**：在 [src/config/privacy/privacy.ts](src/config/privacy/privacy.ts) 填写 `userAgreementUrl`、`privacyPolicyUrl`、`companyName`、`icpNumber`、`supportEmail` 与 `webviewWhitelist`。
3. **路由策略**：按需调整 [src/router/config.ts](src/router/config.ts) 中的 `LOGIN_STRATEGY`（默认黑名单模式）及黑白名单页面。
4. **按需清理示例**：运行 `pnpm clean:demo --dry-run` 预览后执行 `pnpm clean:demo` 清理示例分包；不需要 Mock 时执行 `pnpm clean:mock`。
5. **图标与包体积**：当前工程默认共存 `iconfont.ttf`、`wd-icons.ttf`、`uniicons.ttf` 三套字体图标，正式上线前建议按需收敛并在 HBuilderX 发行构建后执行 `pnpm size:check` 复核主包体积。

> **隐私相关页面分工说明**：
> - `src/sub/privacy/privacy.uvue`：首启隐私合规闸门与协议版本变更再确认页（`App.onLaunch` 自动调度）。
> - `src/sub/settings/agreement.uvue`：协议正文查看页（通过 `?type=privacy|terms|children` 区分隐私政策、用户服务协议、儿童保护规则）。
> - `src/sub/settings/privacy-settings.uvue`：应用内隐私与系统权限开关设置页。

---

## 常用命令

| 分类 | 命令 | 说明 |
| :--- | :--- | :--- |
| **运行调试** | `pnpm dev:web` / `pnpm dev:mock` | 启动 H5 开发服务 / 开启 Mock 数据模式 |
| | `pnpm dev:app-android` / `pnpm dev:app-ios` / `pnpm dev:app-harmony` | 运行到 Android / iOS / 鸿蒙 |
| | `pnpm dev:mp-weixin` / `pnpm dev:mp-alipay` | 运行到微信 / 支付宝小程序 |
| **构建脚手架** | `pnpm build:h5` / `pnpm build:test` / `pnpm build:prod` | 构建 H5（默认 / 测试 / 生产环境） |
| | `pnpm api:gen` / `pnpm gen` / `pnpm manifest` | 生成 OpenAPI 接口 / Plop 模板 / 同步 `manifest.json` |
| | `pnpm clean:demo` / `pnpm clean:mock` / `pnpm clean:tests` | 清理模板演示页面 / Mock / 示例单测 |
| **质量与文档** | `pnpm typecheck` / `pnpm lint:all` / `pnpm test` | TS 类型检查 / ESLint + Stylelint / Vitest 单测 |
| | `pnpm health` / `pnpm size:check` | 项目健康自检 / 小程序包体积检查 |
| | `pnpm docs:dev` / `pnpm docs:build` | 启动或构建 VitePress 文档站 |

---

## 项目结构

```text
uni-app-vapor/
├── docs/                     # VitePress 文档
├── plugins/                  # 自研 Vite 插件（路由、分包、布局、TabBar 等）
├── scripts/                  # 工程化脚本（Token 生成、接口生成、自检与发布）
├── src/
│   ├── api/                  # 业务接口层
│   ├── components/           # 公共组件（base / display / feedback / AppText / AppToast / NavBar）
│   ├── config/               # 环境变量、平台常量与隐私配置
│   ├── http/                 # 请求实例、拦截器与错误处理
│   ├── pages/                # 主包 Tab 页面（index / basic / function / ai / me）
│   ├── router/               # 路由与全局守卫
│   ├── store/                # Pinia 状态管理
│   ├── sub/                  # 分包页面（auth / examples / privacy / settings / tools / user / webview）
│   ├── tabbar/               # TabBar 配置与运行时
│   ├── theme/                # 主题状态与 Wot UI X 映射
│   ├── ui/                   # UI 适配层与 Design Tokens
│   └── utils/                # 通用工具
├── tests/                    # Vitest 单元测试
├── uni_modules/              # 跨端插件（含 wot-ui-x、z-paging-x 等）
├── AGENTS.md                 # AI / 工程开发总规约
├── DESIGN.md                 # UI/UX 设计系统规范
├── manifest.config.ts        # manifest.json 配置源
├── pages.config.json         # pages.json 配置源
└── theme.json                # 亮色 / 暗色原生配色源
```

---

## 文档导航

| 文档 | 内容 |
| :--- | :--- |
| [介绍](docs/guide/introduction.md) | 技术栈、内置能力与分支说明 |
| [快速开始](docs/guide/getting-started.md) | 环境准备、项目初始化与多端运行 |
| [架构说明](docs/template-architecture.md) | Vapor Only + TypeScript 分层架构 |
| [设计规范](DESIGN.md) | 色彩、排版、间距与亮暗主题 Token |
| [TabBar 专题](docs/guide/tabbar.md) | 运行模式、UI 形态与配置说明 |
| [路由篇](docs/guide/route.md) | 路由跳转、参数解析与守卫体系 |
| [请求篇](docs/guide/request.md) | 请求实例、缓存、上传下载与 SSE |
| [自动生成接口](docs/guide/api-generator.md) | OpenAPI / Apifox 强类型接口生成 |

完整目录见[文档首页](docs/index.md)。

---

## 开发与提交

提交前请确保通过以下检查，并遵循 [AGENTS.md](AGENTS.md) 与 `uni-app-vapor-skill` 中的编码及 Conventional Commits 简体中文提交规范：

```bash
pnpm health
pnpm typecheck
pnpm lint:all
pnpm test
```

---

## 开源协议与致谢

本项目采用 [MIT License](LICENSE) 开源，欢迎学习、使用与二次开发。

`uni_modules/` 目录下集成的第三方插件均为免费开源 / DCloud 插件市场免费源码版，版权与许可协议归各自原作者所有，特此致谢：

| 插件 / 生态 | 用途 | 来源 / 仓库 |
| :--- | :--- | :--- |
| **Wot UI X** (`wot-ui-x`) | uni-app X Vapor 组件库 | [wot-ui/wot-ui](https://github.com/wot-ui/wot-ui)（MIT） |
| **z-paging-x** (`z-paging-x`) | 下拉刷新与分页列表 | [SmileZXLee/uni-z-paging-x](https://github.com/SmileZXLee/uni-z-paging-x) |
| **uni-ui** (`uni-icons` / `uni-scss`) | 官方基础图标与样式变量 | [dcloudio/uni-ui](https://github.com/dcloudio/uni-ui) |
| **mp-html** (`mp-html`) | 跨端富文本渲染 | [jin-yufeng/mp-html](https://github.com/jin-yufeng/mp-html) |
| **Lime 系列** (`lime-icon` / `lime-i18n` / `lime-color` / `lime-dayuts` / `lime-shared` / `lime-style`) | Iconify 图标、国际化与工具集 | DCloud 插件市场免费源码版 |
| **bestX 系列** (`route-bestX` / `request-bestX` / `crypto-bestX` / `rxjs-bestX`) | 路由、网络请求、加解密与响应式流 | DCloud 插件市场免费源码版 |
