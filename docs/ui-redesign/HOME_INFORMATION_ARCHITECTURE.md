# 模板首页信息架构 (`HOME_INFORMATION_ARCHITECTURE.md`)

---

## 1. 改造前后对比

| 维度 | 改造前（文档堆叠式） | 改造后（开发者工作台） |
| :--- | :--- | :--- |
| **首屏组件数** | 挂载 10 个私有区块组件（1,500+ 行源码） | 仅挂载 5 个清晰区块（品牌区、核心实验室入口、常用示例、质检信息） |
| **视觉定位** | 长篇 README 说明书风格，含 Emoji 与大段介绍 | 现代开发者工作台，使用 `AppCard`、`AppSection`、`AppText`、`AppIcon`、`AppBadge` |
| **交互热区** | 部分演示按钮仅 `small` 尺寸 | 核心入口卡片均满足 `min-h-[44px]` 触控标准 |
| **主题与暗黑** | 局部色值依赖各自内联样式 | 100% 消费 TASK-002 Design Tokens，右上角支持一键切换 Light / Dark |

---

## 2. 新首页信息层级（`src/pages/index/index.uvue`）

1. **品牌与工程信息区**：模板名称、版本号（`VITE_PKG_VERSION`）、Vapor Only + TypeScript 定位、主题色与运行模式状态、Light/Dark 快速切换。
2. **核心技术栈展示**：`uni-app X`、`Vue 3.5`、`TypeScript 5.8`、`Vapor Only`、`Wot UI X 2.5`、`Tailwind v4` 徽标。
3. **核心能力快捷入口**：直达「能力与组件实验室」、「Design System 规范展厅」、「公共组件库展厅」。
4. **常用开发与示例入口**：带参跳转 `Basic Tab`、统一 Toast 测试、表单/列表/详情示例、登录鉴权、隐私协议、WebView 容器。
5. **工程质量与文档信息**：本地 4 项质检命令与文档站索引。
