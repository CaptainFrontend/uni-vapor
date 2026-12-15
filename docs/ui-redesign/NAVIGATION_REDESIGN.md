# 导航与 TabBar 调整说明 (`NAVIGATION_REDESIGN.md`)

---

## 1. TabBar 结构评估与兼容性策略

- **现有 5 个 Tab**：`index`（首页）、`basic`（基础）、`ai`（AI 中间按钮）、`function`（功能）、`me`（我的）。
- **决策**：**保留现有 5 个 TabBar 路由路径不变**，不删除 `basic` 或 `function` 路由节点。
- **理由**：
  1. `tests/unit/tabbar/navigate.test.ts` 与 `tabbar/config.ts` 直接依赖 `/src/pages/basic/basic` 与 `/src/pages/function/function`；
  2. 通过收敛内部页面内容（`basic` 专注路由参数、`function` 专注实验室与通用分包导航），在不破坏任何历史深链和单测的前提下消除内容重复。

---

## 2. 全站有效导航链路核验

- `首页` → `能力与组件实验室` (`/src/sub/examples/capabilities`)
- `首页` → `Design System 规范展厅` (`/src/sub/examples/design-system`)
- `首页` → `公共组件库展厅` (`/src/sub/examples/components`)
- `首页` → `表单/列表/详情示例` (`/src/sub/examples/{form,list,detail}`)
- `首页 / 功能页` → `登录鉴权` (`/src/sub/auth/login`)、`隐私协议` (`/src/sub/privacy/privacy`)、`WebView` (`/src/sub/webview/webview`)
- `首页 / 实验室` → `Basic Tab` (`/src/pages/basic/basic?from=...`)
