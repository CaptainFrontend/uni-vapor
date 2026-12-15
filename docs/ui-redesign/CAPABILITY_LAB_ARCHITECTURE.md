# 能力与组件实验室架构 (`CAPABILITY_LAB_ARCHITECTURE.md`)

---

## 1. `basic` / `function` / `capabilities` 合并与职责分工

为确保现有 TabBar 路由（`/src/pages/basic/basic`、`/src/pages/function/function`）与单元测试 100% 兼容，采用「**路由兼容 + 职责收敛**」策略：

| 页面 | 改造前问题 | 改造后职责定位 |
| :--- | :--- | :--- |
| `src/sub/examples/capabilities.uvue` | 仅包含 5 个零散测试块 | **统一「能力与组件实验室」中心**：按基础、UI、网络、平台与工程 5 大真实能力域组织 |
| `src/pages/basic/basic.uvue` | 含重复的「💡 开发指引」横幅与卡片 | **路由快照与基础示例页**：聚焦 `useRoute()` 实时参数透传验证与跳转实验室 |
| `src/pages/function/function.uvue` | 与 `basic` 重复的「💡 开发指引」横幅 | **实验室 Tab 快捷入口页**：聚焦直达实验室、展厅与登录/隐私/WebView 分包 |

---

## 2. 实验室真实能力分类（均对应真实代码）

1. **基础能力**：主题与国际化切换（`useThemeStore` / `useI18nStore`）、路由传参（`switchTabbar` → `basic`）、本地持久化（`uni.setStorageSync`）。
2. **UI 组件**：Design System 展厅、公共组件展厅、表单/列表/详情示例、`TabbarMaskModal` 与 `uni.showModal`。
3. **网络能力**：`fetchExampleList()` GET 请求与统一错误处理、`request-bestX` Token 注入与 401 单飞刷新说明。
4. **平台与工程能力**：剪贴板复制质检命令（`uni.setClipboardData`）、WebView 容器（`/src/sub/webview/webview`）及 4 项质检脚本。
