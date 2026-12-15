# 公共组件与逻辑资产清单 (`COMPONENT_INVENTORY.md`)

> **核查范围**：`uni_modules/` 第三方组件、`src/components/` 公共组件、`src/layouts/` 布局、`src/pages/index/components/` 私有组件、`src/hooks/`、`src/theme/` 与 `src/ui/`。

---

## 1. 全量组件与 Hooks 清单

| 组件 / 模块 | 所在路径 | 类型 | 功能 | 核心依赖 | 当前问题 | 处理建议 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`wot-ui-x` (`wd-*`)** | `uni_modules/wot-ui-x/` | 第三方 UI 库 | 提供 102 个 Vapor 模式基础组件（`wd-button`、`wd-tag`、`wd-config-provider` 等） | `uni-app x ^5.31` | 项目中仅使用了 3 个组件，表单/弹窗/列表组件未建示例；未标注支付宝支持 | **保留为主 UI 库**，在 `examples/` 补齐高频组件示范 |
| **`uni-icons`** | `uni_modules/uni-icons/` | 图标组件 | 官方矢量图标库 | `static/uniicons.ttf` | 微信小程序真机需 `loadFontFace` 额外加载 | **保留**，与 `lime-icon` 明确使用边界 |
| **`lime-icon`** | `uni_modules/lime-icon/` | 图标组件 | 通用图标渲染 | `lime-shared`、`lime-style` | 与 `uni-icons` 功能部分重叠 | 统一图标规范，避免混用 |
| **`mp-html`** | `uni_modules/mp-html/` | 富文本组件 | 跨端 HTML 富文本解析 | 原生/小程序节点 | 缺少模板内使用示例与 Vapor 实机压测 | **保留**，补充使用示例 |
| **`z-paging-x`** | `uni_modules/z-paging-x/` | 列表组件 | 下拉刷新与上拉加载分页容器 | `uni-app x` | `examples/list.uvue` 尚未接入演示 | **保留**，接入 `examples/list.uvue` |
| **`AppRoot`** | `src/AppRoot.uvue` | 根容器组件 | 注入全局 `wd-config-provider`、TabBar、`AppToast` 与 `onBackPress` | `wot-ui-x`、`tabbar`、`theme` | 职责偏重（321 行），集成路由/高度/主题/TabBar | **保留并拆分**部分逻辑至 hooks |
| **`AppText`** | `src/components/AppText/AppText.uvue` | 公共基础组件 | 响应全局 `fontScale` 的文本缩放组件 | `store/font.ts` | 部分页面仍直接使用 `<text>`，未全量覆盖 | **保留并推广** |
| **`AppToast`** | `src/components/AppToast/` (`useToast.ts`) | 公共反馈组件 | 全端统一轻提示（支持 success/error/warning/info/loading） | `AppRoot` | 与 `src/ui/adapter.ts` 的 `showUiFeedback`（调用 `uni.showToast`）存在双入口 | **保留 `AppToast`**，统一 `showUiFeedback` 入口 |
| **`NavBar`** | `src/components/NavBar/NavBar.uvue` | 公共导航组件 | 自定义顶部导航栏（状态栏占位、返回键、标题、插槽） | `systemInfo`、`theme` | 需核查多端胶囊按钮右侧安全间距 | **保留** |
| **`NestedScroll`** | `src/components/NestedScroll/NestedScroll.uvue` | 公共容器组件 | 嵌套滚动与吸顶容器 | `uni-app x` | 缺乏交互示例页 | **保留**，补充示例 |
| **`TabbarMaskModal`** | `src/components/TabbarMaskModal/TabbarMaskModal.uvue` | 公共遮罩组件 | 配合自定义 TabBar 弹出半屏/全屏遮罩 | `tabbar` | 仅服务特定 TabBar 模式 | **保留** |
| **`layouts/{default,empty,navbar}`** | `src/layouts/` | 布局组件 | 页面通用壳布局（无导航/空壳/带 NavBar 与下拉刷新） | `NavBar`、`layouts/navbar/utils` | `navbar.uvue` 较复杂，需保证各端下拉刷新一致 | **保留** |
| **首页私有组件 (11 个)** | `src/pages/index/components/` | 页面私有组件 | `IndexHeader`、`RouterDemoSection`、`ToastDemoSection`、`AiSkillSection` 等 | `wd-tag`、`wd-button`、`IndexSectionCard` | 硬编码说明文案过多、部分色值未走 Token、占用首屏体积 | **重构/精简**，纯文档模块迁出 |
| **`useAppRoot` / `useBackPressExit`** | `src/hooks/` | 业务 Hooks | 获取根容器上下文、双按返回退出应用 | `AppRoot`、`toast` | 缺少常见表单/列表/分页通用 composables | **保留并扩展** |
| **样式与主题工具** | `src/ui/`、`src/theme/` | 设计系统模块 | `tokens.ts`、`generate.ts`、`buildWotThemeVars` | `theme.json`、`wot-ui-x` | 缺乏阴影、字重、间距的 Tailwind/CSS 变量导出 | **保留并扩展** |

---

## 2. 关键组件体系问题诊断

1. **Toast 双轨入口**：`useToast()`（`AppToast`）与 `showUiFeedback()`（`uni.showToast`）并存，`examples/form.uvue` 同时混用了两者（第 43 行与第 55 行）。
2. **第三方组件“只装不用”**：`wot-ui-x` 提供了 102 个组件、`z-paging-x` 与 `mp-html` 也已安装，但示例工程几乎未展示表单、弹窗、选择器、分页列表的标准用法。
3. **公共业务组件缺失**：缺少开箱即用的 `EmptyState`（空状态）、`LoadingState`（骨架/加载态）、`ErrorState`（错误重试态）与标准表单项包装组件。
