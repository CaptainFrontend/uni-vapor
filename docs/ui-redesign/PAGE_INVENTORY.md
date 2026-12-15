# 全量页面与 Demo 价值评估清单 (`PAGE_INVENTORY.md`)

> **审计范围**：`F:\project\hxxt-templates\uni-app-vapor` 真实路由（`pages.config.json`）与源码页面（`src/pages/`、`src/sub/`），共 **12 个页面**。

---

## 1. 完整页面清单

| # | 页面名称 | 页面路径 | 页面类型 | 页面用途 | 关联组件 | 样式方案 | 复杂度 | UI 完成度 | 保留建议 | 重新设计建议 |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **模板首页** | `src/pages/index/index` | TabBar 主页 | 展示模板特性、工程化工具链、路由/Toast 演示入口 | 11 个私有组件（`IndexHeader`、`RouterDemoSection`、`ToastDemoSection` 等）、`wd-tag`、`wd-button` | Tailwind v4 + CSS 变量 | 中 | 高（文档卡片风） | **是**（A/B） | **是**：重构为更克制的组件库/能力导航首页 |
| 2 | **基础能力页** | `src/pages/basic/basic` | TabBar 主页 | 接收路由 `query` 参数并展示 `useRoute()`、`switchTab` 演示 | `AppText`、`wd-tag`、`wd-button` | Tailwind v4 + CSS 变量 | 中 | 中 | **合并**（C） | **是**：与 `function` 页合并或精简为能力实验室 |
| 3 | **功能入口页** | `src/pages/function/function` | TabBar 主页 | 导航至 `sub/examples/*` 演示分包页 | `AppText`、`wd-tag`、`wd-button` | Tailwind v4 + CSS 变量 | 低 | 中 | **合并**（C） | **是**：合并多余 Tab 入口 |
| 4 | **AI 智能助手** | `src/pages/ai/ai` | TabBar 主页 | Mock 对话流界面，演示底部安全区与键盘/输入交互 | `AppText`、原生 `<input>` / `<scroll-view>` | Tailwind v4 + 内联动态样式 | 中 | 中 | **优化**（A） | **是**：引入 `StreamTask` 真实流式演示并统一气泡样式 |
| 5 | **个人中心** | `src/pages/me/me` | TabBar 主页 | 登录态展示、主题模式/主色/字号/语言切换入口 | `AppText`、原生 `<view>` 列表 | Tailwind v4 + CSS 变量 | 中 | 中 | **是**（A） | **是**：用 `wot-ui-x` 列表/开关组件升级交互 |
| 6 | **登录页** | `src/sub/auth/login` | 业务分包页 | 演示 `definePage(async)`、登录鉴权与 `redirect` 回跳 | 原生表单、Toast | Tailwind v4 + SCSS | 低 | 基础 | **是**（A） | **是**：升级为 `wot-ui-x` 表单校验标准登录页 |
| 7 | **工程能力示例** | `src/sub/examples/capabilities` | Demo 分包页 | 演示环境变量、系统信息、权限与工具库 | `AppText` | Tailwind v4 | 低 | 基础 | **合并**（C） | **是**：统一纳入组件/能力演示规范 |
| 8 | **详情页示例** | `src/sub/examples/detail` | Demo 分包页 | 演示路由参数传参详情渲染 | `AppText` | Tailwind v4 | 低 | 基础 | **是**（A） | **是**：补充加载态/空态/错误态完整骨架 |
| 9 | **表单页示例** | `src/sub/examples/form` | Demo 分包页 | 演示表单提交、本地校验与无后端兜底提示 | 原生 `<input>`、`showUiFeedback` | Tailwind v4 | 低 | 简陋 | **是**（A） | **是**：**高优先级**替换为 `wd-form` / `wd-input` 等 `wot-ui-x` 组件 |
| 10 | **列表页示例** | `src/sub/examples/list` | Demo 分包页 | 演示列表数据请求与渲染 | 原生列表 | Tailwind v4 | 低 | 简陋 | **是**（A） | **是**：结合 `z-paging-x` 或 `wd-loadmore` 完善分页与空状态 |
| 11 | **隐私协议页** | `src/sub/privacy/privacy` | 业务分包页 | 展示隐私政策内容与同意/撤回交互 | `AppText`、按钮 | Tailwind v4 | 低 | 完整 | **是**（A） | 否（微调样式对齐新 Token 即可） |
| 12 | **通用 WebView** | `src/sub/webview/webview` | 业务分包页 | 承载外部 H5 URL 与通信桥接 | `<web-view>` | 基础容器 | 低 | 完整 | **是**（A） | 否（保持简洁，仅补加载兜底） |

---

## 2. Demo 价值分类结论（A ~ E）

| 分类 | 归属页面 | 判断依据 |
| :--- | :--- | :--- |
| **A. 保留并优化** | `src/sub/auth/login`、`src/sub/privacy/privacy`、`src/sub/webview/webview`、`src/pages/me/me`、`src/pages/ai/ai`、`src/sub/examples/{form,list,detail}` | 属于通用业务基础设施页面（登录/隐私/WebView/我的）或核心表单/列表/AI 交互样板，需升级为 `wot-ui-x` + 完整态规范。 |
| **B. 重新设计** | `src/pages/index/index`（及 `src/pages/index/components/*`） | 当前首页堆砌 10 个超长卡片区块（总计 1,500+ 行组件代码），视觉信息过载，需重构为清晰的模板概览与组件展厅入口。 |
| **C. 合并重复功能** | `src/pages/basic/basic`、`src/pages/function/function`、`src/sub/examples/capabilities` | 三者均承担“功能清单 + 参数展示 + 跳转入口”职责，存在功能重叠，建议合并为单一「组件与能力实验室」入口。 |
| **D. 删除无价值 Demo** | 首页 `IdeSection.uvue`、`DevWorkflowGuide.uvue` 等纯静态文档说明区块（待裁剪时清理） | 纯文本介绍适合放在 `docs/` VitePress 文档站，放在 App 首页徒增包体积与滚动长度。 |
| **E. 仅供开发调试** | `pages.config.json` 中 `debug: true` 沙盒机制（`vite-plugin-uni-pages-sandbox`） | 用于单页隔离调试，不作为正式页面发布。 |
