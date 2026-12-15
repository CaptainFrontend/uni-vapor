# 公共组件架构与目录分层 (`COMPONENT_ARCHITECTURE.md`)

> **工程基线**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）

---

## 1. 组件目录结构与分层职责

采用「**保留既有入口零破坏 + 新增组件按能力分层**」架构：

```text
src/components/
├── index.ts                 # 统一导出公共反馈 API（showToast / hideToast / useToast）
├── AppText/AppText.uvue     # [既有保留并增强] 全局缩放排版文本
├── AppToast/                # [既有保留并增强] 全局轻提示服务与浮层组件
├── NavBar/NavBar.uvue       # [既有保留] 自定义导航栏
├── NestedScroll/            # [既有保留] 嵌套吸顶滚动容器
├── TabbarMaskModal/         # [既有保留] 自定义 TabBar 遮罩层
├── base/                    # 基础原子组件
│   ├── AppIcon.uvue         # 统一图标封装（uni-icons / wd-icon 边界）
│   ├── AppDivider.uvue      # 1px 语义分割线
│   └── AppBadge.uvue        # 语义状态徽标
├── feedback/                # 状态与反馈组件
│   ├── AppEmptyState.uvue   # 通用空状态（4 种预设 + 操作回调）
│   ├── AppLoading.uvue      # 通用加载态（复用 wd-loading，支持 page/inline/list）
│   └── AppErrorState.uvue   # 通用错误态（4 种预设 + retry 重试事件）
└── display/                 # 展示与容器组件
    ├── AppCard.uvue         # 统一标准容器卡片（支持点击/禁用/插槽）
    └── AppSection.uvue      # 统一页面区块头（标题/描述/更多操作）
```

## 2. 与 `wot-ui-x` 的职责边界

- **基础表单与复杂交互控件**：优先直接使用 `wot-ui-x`（`wd-button`、`wd-input`、`wd-switch`、`wd-popup`、`wd-loading` 等），不重复造轮子。
- **跨业务语义状态与布局规范**：由 `src/components/` 承载（如 `AppCard`、`AppSection`、`AppEmptyState`、`AppErrorState`、`AppText`、`AppToast`），直接消费 TASK-002 的 `--ui-*` CSS Variables 与 `SEMANTIC_TOKENS`。
