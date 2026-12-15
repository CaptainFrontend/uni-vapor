# 公共组件视觉设计规范 (`COMPONENT_DESIGN_GUIDELINES.md`)

---

## 1. 基础组件尺寸与状态规范

| 组件 | 尺寸规范 | 视觉与交互要求 |
| :--- | :--- | :--- |
| **Button** | `sm: 32px`、`md: 44px`（默认）、`lg: 48px` | 主交互按钮默认使用 `md (44px)`；必须支持默认、按压（`120ms scale 0.98`）、禁用与加载中 4 种状态 |
| **Input** | 高度 `44px` | 统一使用 `--ui-bg-card` 底色与 `--ui-text-primary` 输入文本；错误态须附带文字提示 |
| **Card** | 内边距 `16px`、圆角 `12px` (`rounded-ui-lg`) | 1px `--ui-border-color` 边框 + `--ui-bg-card` 背景；克制使用重阴影 |
| **Navigation** | 高度 `44px` + 状态栏安全区 | 统一由 `NavBar` / `layouts/navbar` 托管，标题居中，返回键热区 `>= 44px` |
| **TabBar** | 高度 `50px` + `pb-safe` | 图标 `24px`，选中态使用 `--theme-color` |
| **Feedback** | Toast `z-index: 2000`、Modal `1000`、Overlay `900` | 轻提示统一走 `AppToast` (`useToast()`)；状态反馈须「图标/标签 + 文案」双通道表达 |
