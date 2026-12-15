# TASK-006 实施与验证报告 (`TASK_UI_006_IMPLEMENTATION.md`)

---

## 1. 实际修改页面与原因

| 页面 | 问题根因 | 实施改造 |
| :--- | :--- | :--- |
| `src/pages/ai/ai.uvue` | 发送按钮 `38px < 44px`、未用 `AppIcon`/空态、两个 `setTimeout` 缺卸载清理、`placeholderStyle` 硬编码 | 热区提升至 `44px`，接入 `AppIcon` 与 `AppEmptyState`，`placeholderStyle` 改为读取 `DARK/LIGHT_SURFACE_CONFIG.textMuted`，增加 `onUnmounted` 定时器清理 |
| `src/pages/me/me.uvue` | 兜底头像 `/static/logo.png` 不存在，缺主题切换快捷入口与公共卡片封装 | 头像缺失时改用 `AppIcon` 兜底容器，接入 `AppCard`/`AppSection`/`AppBadge`，新增外观切换卡片，JSON 预览改用 `NEUTRAL_TOKENS` |
| `src/sub/webview/webview.uvue` | 未传 `url` 参数时渲染空白 `<web-view>` | `targetUrl == ''` 时展示 `AppEmptyState` 提示并返回上一页 |

---

## 2. 质检与 H5 构建验证

- `pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm lint:style` 与 `pnpm build:h5` 实测结果见最终任务输出确认。
- 多端（微信小程序、支付宝小程序、Android/iOS/HarmonyOS）真机运行仍待专项实机验收。
