# TASK-006 全量工程与剩余页面审计报告 (`TASK_UI_006_AUDIT.md`)

> **工程路径**：`F:\project\hxxt-templates\uni-app-vapor`（分支：`vapor-ts`）  
> **审计基准日期**：2026-12-15

---

## 1. Git 状态与保护范围确认
- 当前分支 `vapor-ts`，完整保留 TASK-001 ~ TASK-005 全部未提交成果；
- 已完成保护清单内的 9 个页面（`index`、`basic`、`function`、`capabilities`、`form`、`list`、`detail`、`login`、`privacy`）本阶段不做大范围重写。

---

## 2. 剩余页面盘点表

| 页面路径 | 用途 | 路由注册 | 主题适配 | 公共组件复用 | 交互状态 | 兼容风险 | 改造建议 |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| `src/pages/ai/ai.uvue` | AI 体验助理演示页（本地 Mock 回复） | 已注册 (`pages.config.json`) | Light/Dark 已适配，局部色值硬编码 | 使用 `AppText`；图标用原生 `uni-icons` | 含 `isTyping`，缺空态与卸载定时器清理 | 发送按钮 `38px < 44px` | **需微调完善**：热区提升至 `44px`、接入 `AppIcon`/`AppEmptyState`、补充 `onUnmounted` 定时器清理 |
| `src/pages/me/me.uvue` | 个人中心（登录态、用户信息 JSON 展示） | 已注册 (`pages.config.json`) | Light/Dark 已适配，JSON 区硬编码色值 | 仅用 `AppText` 与 `wd-tag`/`wd-button` | 缺主题/字号快捷设置与头像兜底 | **引用不存在的 `/static/logo.png`** | **需完善**：修复无效头像路径（改用 `AppIcon` 兜底）、接入 `AppCard`/`AppBadge`/`AppSection`、补充主题切换入口 |
| `src/sub/webview/webview.uvue` | 通用跨端 WebView 容器 | 已注册 (`pages.config.json`) | 默认容器 | 未使用 | **无 `url` 参数时白屏无提示** | 无 | **需完善**：`targetUrl` 为空时展示 `AppEmptyState` + 返回按钮 |

---

## 3. 工程一致性与问题清单
1. **失效静态资源引用**：`me.uvue` 第 89 行引用 `/static/logo.png`（实际文件不存在，仅 `package/logo/192x192.png` 存在）。
2. **空白兜底缺失**：`webview.uvue` 在未传 `?url=...` 时直接渲染空 `<web-view :src="''">`。
3. **热区与卸载安全**：`ai.uvue` 发送按钮 `38px` 低于 `44px`，且两个 `setTimeout` 未在 `onUnmounted` 清理。
4. **文档一致性**：工程新增的 `src/ui/tokens/`、`scripts/generate-tokens.mjs`、`src/components/{base,feedback,display}/` 及新展厅页面需在 `DEVELOPER_GUIDE.md` 中形成面向开发者的统一指引。
