# TASK-005 示例页面代码审计报告 (`TASK_UI_005_AUDIT.md`)

> **审计工程**：`F:\project\hxxt-templates\uni-app-vapor`（分支：`vapor-ts`）  
> **基准日期**：2026-12-15

---

## 1. 执行前 Git 状态与目录核查

- **当前分支**：`vapor-ts`（工作区含 TASK-002 ~ TASK-004 未提交改造，全部保留未覆盖）。
- **目录核查结果**：`src/pages/examples/`、`src/pages/auth/`、`src/pages/privacy/` 均不存在；真实目标页面全部位于 `src/sub/` 分包目录：
  1. `src/sub/examples/form.uvue`（`exampleForm`）
  2. `src/sub/examples/list.uvue`（`exampleList`）
  3. `src/sub/examples/detail.uvue`（`exampleDetail`）
  4. `src/sub/auth/login.uvue`（`login`）
  5. `src/sub/privacy/privacy.uvue`（`privacy`）

---

## 2. 逐页现状、功能与问题审计

| 页面 | 真实数据 / API | 现有交互与参数 | 视觉与工程问题 |
| :--- | :--- | :--- | :--- |
| **`form.uvue`** | `submitExampleForm()` (`src/api/examples/index.ts`)，字段 `title`、`contact`、`remark` | 本地校验（标题 >=2、联系方式 >=3）→ 异步提交 → 成功 Toast 或无后端兜底提示 | 1）使用原生 `<input>`/`<textarea>` 与手写 `<view>` 按钮；2）硬编码 `bg-teal-600`、`text-red-500`、`bg-slate-*`；3）缺重置按钮、提交中禁用防连击及卸载态守卫 |
| **`list.uvue`** | `LOCAL_EXAMPLE_ITEMS`（及 `src/api/examples/index.ts` 已有的 `fetchExampleList()`） | `list-view` 渲染，点击携带 `id`、`title`、`category` 跳转 `detail` | 1）硬编码 `text-teal-600`、`bg-slate-*`；2）未复用 `AppCard`/`AppBadge`/`AppText`/`AppEmptyState`/`AppLoading`/`AppErrorState`；3）无刷新/空态演示 |
| **`detail.uvue`** | `LOCAL_EXAMPLE_ITEMS` 匹配 + `onLoad` 接收 `id`、`title`、`category` | 展示标题、分类、摘要、路由 ID 与返回按钮 | 1）硬编码 `bg-teal-600`、`text-teal-600`、`bg-slate-*`；2）未使用 `AppCard`/`AppSection`/`AppBadge`/`wd-button`；3）未展示 `matchedItem.updatedAt` |
| **`login.uvue`** | 本地模拟 `LoginResult`（`doLogin`），写入 `useTokenStore()` 与 `useUserStore()` | 读取 `route.query.get('redirect')` 登录后延迟 800ms 回跳，已登录自动跳过 | 1）**硬编码 `#3b82f6` 蓝色按钮与 `#1e293b` 文本**，未适配 Dark 模式与品牌青绿；2）无 `AppCard`/`AppText`/`wd-button`；3）800ms 定时器缺卸载清理 |
| **`privacy.uvue`** | `fetchPrivacyContentApi()` + `FALLBACK_CONTENT` + `privacyConfig` | 支持首启闸门与 `?mode=reconfirm` 再确认；点击协议跳 `webview`；同意写状态回首页 | 1）协议列表与摘要缺少 `AppCard` 分组与 `AppIcon` 引导；2）协议链接使用裸 `<text>`；3）异步文案请求缺少组件卸载态保护 |
