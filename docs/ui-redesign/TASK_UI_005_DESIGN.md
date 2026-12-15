# TASK-005 示例页面改造方案 (`TASK_UI_005_DESIGN.md`)

> **设计原则**：沿用 TASK-002 智慧青绿（`#37c2bc`）设计体系与 Light / Dark 双主题，全面复用 TASK-003 公共组件与 `wot-ui-x 2.5`，不虚构后端能力，不修改已有路由契约。

---

## 1. 分页改造方案

### 1.1 `src/sub/examples/form.uvue`（表单页）
- **结构**：使用 `AppSection` + `AppCard` 分组承载「基本信息（必填）」与「补充信息（选填）」。
- **组件**：接入 `wd-input`、`wd-textarea`（或规范输入框容器）、`wd-button`（主提交 `44px` + 次级重置 `plain` 按钮）、`AppText`、`AppBadge`。
- **交互增强**：保留 `title`/`contact`/`remark` 校验与 `submitExampleForm()`；增加 `isSubmitting` 防重复提交与 `isUnmounted` 卸载保护；增加「重置表单」按钮；校验失败同时通过边框/错误文案与 `toast.warning` 反馈。

### 1.2 `src/sub/examples/list.uvue`（列表页）
- **结构**：`AppSection` 标题区 + `AppCard` 列表项（使用 `title`、`AppBadge` 分类徽标、`summary`、`updatedAt`、`AppIcon` 右箭头，保持 `min-h-[44px]`）。
- **状态完备性**：基于已有 `fetchExampleList()` 与 `LOCAL_EXAMPLE_ITEMS` 提供真实可验证的「加载态（`AppLoading`）」、「空状态（`AppEmptyState`）」、「错误态（`AppErrorState` + `@retry`）」与「刷新」入口；不虚构后端分页或搜索接口。

### 1.3 `src/sub/examples/detail.uvue`（详情页）
- **结构**：顶部 `AppCard` 展示 `displayTitle`、`displayCategory`（`AppBadge`）、`displaySummary` 与 `updatedAt`；中部 `AppSection` + `AppCard` 展示 `onLoad` 接收的路由参数（`id`、`title`、`category`）；底部 `wd-button`（`size="large"`）返回上一页。

### 1.4 `src/sub/auth/login.uvue`（登录页）
- **结构**：居中 `AppCard` 承载品牌标识（`AppIcon` + `AppText` + `AppBadge`）、本地模拟账号说明与 `wd-button`（主色 `#37c2bc`，`size="large"`，`loading` 状态）。
- **逻辑保留**：完整保留 `definePage(async)`、`getRedirectTarget()`、`navigateToTarget()`、`onLoginSuccess()`、`doLogin()`；增加 `onUnmounted` 清理延迟跳转定时器，防止页面销毁后回调。

### 1.5 `src/sub/privacy/privacy.uvue`（隐私协议页）
- **结构**：保留内部 `scroll-view` + 底部固定操作区；摘要与协议链接列表纳入 `AppCard` 分组，协议条目使用 `AppIcon` + `AppText` + 右箭头（`min-h-[44px]`），底部沿用 `wd-button`（`agreeText` / `rejectText`）。
- **约束**：不修改任何协议正文与法律含义，仅增加 `isUnmounted` 异步回调保护。
