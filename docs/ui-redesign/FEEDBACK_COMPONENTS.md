# 反馈组件与统一 Toast 规范 (`FEEDBACK_COMPONENTS.md`)

---

## 1. Toast 统一入口

### 1.1 迁移前后调用关系
- **迁移前**：页面同时存在 `useToast()`（`AppToast`）与 `showUiFeedback()`（`src/ui/adapter.ts` 裸调 `uni.showToast`）双入口，`src/sub/examples/form.uvue` 存在混用。
- **迁移后**：
  - `showToast({ type, message, duration })`、`hideToast()` 与 `useToast()` 成为唯一标准入口（可从 `@/src/components/index.ts` 导入）；
  - `src/ui/adapter.ts` 的 `showUiFeedback()` 已改造为委托调用 `showToast()` 并标记 `@deprecated`，保证历史兼容；
  - `src/sub/examples/form.uvue` 已迁移为统一调用 `toast.warning()` / `toast.info()`；
  - 内置 300ms 相同 `(type, message)` 防抖，避免快速连击导致重复弹出或闪烁。

### 1.2 标准 API
```ts
showToast({ type: 'success', message: '保存成功', duration: 2000 });
showToast({ type: 'loading', message: '提交中...' });
hideToast();
```

---

## 2. 状态反馈组件矩阵

| 组件 | 预设 (`preset` / `mode`) | 核心事件 | 规范约束 |
| :--- | :--- | :--- | :--- |
| **`AppEmptyState`** | `default` \| `search` \| `data` \| `content` | `@action` | 不依赖网络图片；支持自定义 `title`/`description`/`actionText` 与默认插槽 |
| **`AppLoading`** | `inline` \| `page` \| `list` | — | 直接复用 `wot-ui-x` `<wd-loading>`，不自造旋转动画 |
| **`AppErrorState`** | `network` \| `request` \| `load` \| `generic` | `@retry` | 组件内部不直接发请求；不暴露敏感堆栈信息；支持关闭重试按钮 (`showRetry=false`) |
