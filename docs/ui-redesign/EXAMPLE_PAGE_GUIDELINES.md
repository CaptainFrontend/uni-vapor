# 示例页面开发规范 (`EXAMPLE_PAGE_GUIDELINES.md`)

> **适用范围**：`src/sub/examples/`、`src/sub/auth/`、`src/sub/privacy/` 及后续新增模板示例页面。

---

## 1. 视觉与组件规范
1. **容器与分组**：页面模块统一使用 `AppSection` + `AppCard`，禁止手写 `bg-slate-*` / `bg-teal-*` / `#3b82f6` 等硬编码色值。
2. **输入与按钮**：表单输入优先使用 `wd-input` / `wd-textarea`，操作按钮使用 `wd-button`（主交互高度 `>= 44px`）。
3. **文字与图标**：文本统一使用 `AppText`（支持全局 `fontScale`），图标统一使用 `AppIcon`（禁用 Emoji 替代功能图标）。
4. **状态完整**：数据列表页必须覆盖 `AppLoading`（加载）、`AppEmptyState`（空态）与 `AppErrorState`（错误重试），且不得虚构未实现的后端能力。

## 2. 异步与生命周期安全
- 所有异步请求（`fetchExampleList`、`submitExampleForm`、`fetchPrivacyContentApi`）及延迟定时器（`setTimeout`）必须配合 `onUnmounted` 清理或检查 `isUnmounted`，严禁在页面销毁后回写响应式状态。
- 所有交互按钮在提交/请求中必须绑定 `:disabled` 与 `:loading`，防止重复提交。
