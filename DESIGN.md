---
version: alpha
name: uni-app-vapor Design System
description: 面向 uni-app X (Vapor Only) 全端移动应用（H5 / 微信小程序 / Android / iOS / HarmonyOS）的统一设计规范，基于 Wot UI X、Tailwind CSS v4 与语义化主题 Token 体系构建。
---

# uni-app-vapor Design System (`DESIGN.md`)

> 本规范基于 `uni-app-vapor` 现有架构提炼，以 `src/ui/tokens.ts`、`theme.json`、`src/theme/index.ts`、`tailwind.config.js` 及 `uni_modules/wot-ui-x` 为唯一事实来源。所有 AI Agent（Antigravity、Codex、Claude Code）在执行 UI 设计与编码前均须阅读并遵循本规范。

## Design Philosophy

1. **业务任务优先，拒绝默认审美模板**：每个页面只服务于明确的核心业务任务，先明确受众、信息层级与唯一主操作，再组织组件与样式；禁止套用通用「AI 紫蓝渐变 + 发光玻璃卡片」模板。
2. **语义 Token 单源驱动**：颜色、圆角、间距、亮暗模式均从 `src/ui/tokens.ts`、`theme.json` 与 `useThemeStore()` 派生，并同步注入 Wot UI X `<wd-config-provider>`；禁止页面间各自硬编码近似色值。
3. **跨端一致性与原生质感并重**：项目运行于 **uni-app X (Vapor Only)** 跨端引擎（Web/H5、微信小程序、App Android/iOS/HarmonyOS），优先使用各端原生支持良好的 Flex 布局、细边框层级与克制动效，绝不为了 H5 视觉效果牺牲小程序或 App 端渲染稳定性。
4. **组件复用优先（UI-First & Utils-First）**：优先复用 `wot-ui-x`（`<wd-*>`）、项目内公共组件（`NavBar`、`AppText`、`AppToast`、`TabbarMaskModal`、`NestedScroll`）及 `z-paging-x` / `uni-icons` / `lime-icon`，避免重复造轮子。

## Visual Direction

- **整体气质**：清爽、理性、高可读性的现代移动端效率工具风格。
- **色彩情绪**：以清透青绿（`#37c2bc`）作为默认品牌主强调色，浅色模式采用清爽 Slate 灰阶（`#f8fafc` 画布 + `#ffffff` 卡片），深色模式采用原生 App 级纯中性石墨灰（`#111111` 画布 + `#1c1c1e` 卡片 + `#2c2c2e` 次级/分割线），确保长时间阅读与高频操作的视觉舒适度。
- **层级表达**：优先通过 **背景明度差（canvas → card → subtle）+ 1px 细边框（`#e2e8f0` / `#2c2c2e`）** 建立信息层级，克制使用大面积重阴影。
- **换肤能力**：支持 `auto`（跟随系统/宿主）、`light`、`dark` 三种外观模式，以及 5 组预置主色调色盘（`#37c2bc`、`#0957DE`、`#10b981`、`#f43f5e`、`#f97316`），通过 `src/theme/generate.ts` 自动计算暗色主色。

## Color System

核心色板严格对齐 `src/ui/tokens.ts` 与 `theme.json`：

- **品牌强调色**：默认主色 `#37c2bc`（深色模式主色 `#2eb5af`），仅用于主操作按钮、当前选中态、关键进度与焦点标识。
- **语义状态色**：成功 `#10b981`（深色 `#30b583`）、警告 `#f59e0b`（深色 `#e5a93c`）、危险 `#ef4444`（深色 `#e56565`）、信息 `#3b82f6`（深色 `#5b95e8`），全项目语义固定，禁止混用。
- **亮/暗表面色阶**：浅色使用 Slate 中性灰阶，深色使用纯中性石墨灰（`#111111` / `#1c1c1e` / `#2c2c2e`），保证正文文字对比度达到 WCAG AA（`>= 4.5:1`）。
- **编码约束**：Tailwind 与 SCSS 中一律使用十六进制色值或 CSS 变量（`var(--theme-color)`、`var(--ui-bg-card)` 等），禁止使用 `red`、`gray` 等 CSS 命名颜色。

```yaml
colors:
  primary: "#37c2bc"
  primary-dark: "#2eb5af"
  success: "#10b981"
  warning: "#f59e0b"
  danger: "#ef4444"
  info: "#3b82f6"
  light:
    bg-page: "#f8fafc"
    bg-card: "#ffffff"
    bg-subtle: "#f1f5f9"
    text-primary: "#0f172a"
    text-secondary: "#475569"
    text-muted: "#94a3b8"
    border: "#e2e8f0"
  dark:
    bg-page: "#111111"
    bg-card: "#1c1c1e"
    bg-subtle: "#2c2c2e"
    text-primary: "#f2f2f7"
    text-secondary: "#a1a1aa"
    text-muted: "#6e6e73"
    border: "#2c2c2e"
```

## Typography

- **字体策略**：
  - 正文与功能界面默认使用系统无衬线字体（`SYSTEM_FONT_ID = 'system'`），保证 Android / iOS / HarmonyOS / 微信客户端零额外加载耗时与原生清晰度。
  - 品牌标题或特殊运营展示场景可按需启用项目已注册的 `AlimamaDaoLiTiTTF`（`src/config/font/font.ts`，App/H5 走本地分包，小程序走 `loadFontFace` 网络字体）。
- **动态字号缩放**：所有可缩放业务文案优先使用 `AppText` 组件，遵守全局 `fontScale`（范围 `0.85` – `1.35`，默认 `1.0`）。
- **层级克制**：单页字号层级控制在 3–5 级，字重不超过 2 种主要组合（Regular `400` + Semibold `600`），避免无序放大或加粗。

```yaml
typography:
  headline-lg:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  headline-md:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
  title-sm:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  body-md:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.45
  label-xs:
    fontFamily: "system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.35
```

## Spacing

采用 **4px 基准网格**（与 `DEFAULT_UI_SCALE` 和 Tailwind 默认 4px 步进完全一致）：

- `xs`（`4px`）：图标与标签间距、紧凑内联元素间隔。
- `sm`（`8px`）：表单标签与输入框、列表项内部次级元素间距。
- `md`（`16px`）：页面左右标准安全边距、卡片标准内边距、模块间常规间距。
- `lg`（`24px`）：页面主要功能分区之间的垂直留白。
- `xl`（`32px`）：大区块分隔、空状态上下留白。

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
```

## Layout

- **核心引擎**：uni-app X 原生默认 Flex 纵向布局（`flex-direction: column`），禁止依赖 CSS Grid 或仅 Web 支持的复杂多列网格特性，优先使用 Flex + Tailwind 快捷类（`flex-center`、`flex-col-center`）。
- **页面骨架**：统一使用 `definePage` 声明页面布局（`navbar` / `default` / `empty`）与 `navigationStyle: 'custom'`，顶部导航栏与状态栏高度统一由 `NavBar` 布局和 `@/src/utils/systemInfo` 动态计算，禁止硬编码状态栏像素值。
- **安全区适配**：底部悬浮操作栏、TabBar 与全屏弹窗必须使用 `tailwind.config.js` 注册的 `p-safe` / `pt-safe` / `pb-safe` 或 `env(safe-area-inset-*)` 适配全面屏刘海与底部指示条。
- **滚动容器**：长列表与下拉刷新优先采用 `z-paging-x` 或 `navbar` 布局内置 `scroll-view`，复杂吸顶联动使用 `NestedScroll`，避免多层嵌套滚动冲突。

## Border Radius

严格对齐 `src/ui/tokens.ts` 中的 `DEFAULT_UI_SCALE`，同一视图内禁止混用尖锐直角与超大圆角：

- `sm`（`4px`）：徽标、小型标签、紧凑输入项。
- `md`（`8px`）：标准按钮、输入框、列表行内块。
- `lg`（`12px`）：常规业务卡片、弹窗容器、分组面板。
- `xl`（`16px`）：底部抽屉顶部圆角、重点视觉卡片。
- `full`（`9999px`）：胶囊按钮、胶囊 TabBar、圆形头像。

```yaml
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Shadow

- **克制原则**：在移动端与 uni-app X 跨端渲染中，大半径模糊阴影在 Android/小程序端易产生性能与裁切差异。默认采用 **背景对比 + 1px 细边框（`var(--ui-border-color)`）** 划分卡片层级。
- **允许场景**：仅在悬浮操作按钮（FAB）、底部吸底操作条、胶囊 TabBar 或弹出层（Popup/Dialog/Toast）上使用轻微阴影：
  - 浅色模式悬浮层：`0 4px 12px rgba(15, 23, 42, 0.08)`
  - 深色模式悬浮层：优先使用 `1px solid #334155` 高亮描边替代重黑阴影。

## Component Guidelines

所有组件优先来自 `uni_modules/wot-ui-x`（`<wd-*>`）与 `src/components/`，统一包裹在 `<wd-config-provider>` 下以自动响应主题色与暗黑模式。

### Button
- 优先使用 `<wd-button>`；主操作使用 `type="primary"`（自动读取 `primary6` 即 `--theme-color`），次操作使用 `plain` 或默认灰底描边按钮，危险操作使用 `type="error"`。
- 单屏仅保留 **1 个主按钮**；按钮最小点击高度不低于 `44px`（次级紧凑按钮不低于 `36px`），禁用态必须提供清晰视觉区分并阻止重复触发。

### Form
- 优先使用 `<wd-form>`、`<wd-input>`、`<wd-cell-group>` 与对应选择器组件；所有表单项必须包含清晰标签、占位说明、错误提示与加载提交态。
- 校验失败提示使用 `danger`（`#ef4444`），字段聚焦态使用 `primary`（`#37c2bc`）；移动端表单提交按钮需避开软键盘遮挡并做好底部安全区留白。

### Card
- 卡片容器背景使用 `var(--ui-bg-card)`，圆角统一 `12px`（`rounded.lg`），内边距 `16px`（`spacing.md`），辅以 `1px solid var(--ui-border-color)` 细边框。
- 卡片内部信息层级不超过 3 层（标题 / 核心数据或正文 / 辅助元信息），避免「卡片套卡片」造成视觉拥挤。

### Dialog & Feedback
- 轻提示统一调用项目封装的 `useToast()`（`src/components/AppToast`），禁止散落调用风格不一致的原生提示。
- 确认弹窗与底部弹层优先使用 Wot UI X `<wd-message-box>` / `<wd-popup>`；涉及 TabBar 遮罩联动时使用 `TabbarMaskModal`。所有弹窗必须提供明确的关闭/取消出口。

### Navigation
- 顶部导航统一由 `src/layouts/navbar` 与 `src/components/NavBar/NavBar.uvue` 承载，标题支持 i18n，返回逻辑与安全区由布局自动托管。
- 底部导航统一走 `src/tabbar`（支持 `default` 与 `capsule` 两种皮肤，自动读取 `useTabbarTheme` 与 `theme.json`），严禁在业务页面内手写独立底部导航栏。

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.light.text-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 44px
  button-primary-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.light.text-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 44px
  card-default:
    backgroundColor: "{colors.light.bg-card}"
    textColor: "{colors.light.text-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  card-dark:
    backgroundColor: "{colors.dark.bg-card}"
    textColor: "{colors.dark.text-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  input-default:
    backgroundColor: "{colors.light.bg-subtle}"
    textColor: "{colors.light.text-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: 44px
  input-dark:
    backgroundColor: "{colors.dark.bg-subtle}"
    textColor: "{colors.dark.text-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: 44px
```

## Responsive Design

- **基准视口**：以移动端 `375px` 逻辑宽度为设计基准，兼顾 `320px` 小屏与 `430px+` 大屏手机，以及 H5 桌面端窄幅居中预览。
- **弹性布局**：避免写死大段固定像素宽度（如 `w-[350px]`），优先使用 `flex-1`、`w-full`、百分比与合理内边距，确保内容在不同屏幕宽度下自适应。
- **极端文本防护**：标题、用户名、金额、长数字必须显式设置单行/多行截断（`line-clamp-*`、`overflow-hidden`）或弹性换行，确保开启 `fontScale = 1.35` 大字号模式时布局不溢出、按钮文字不被裁切。

## Accessibility

- **色彩对比度**：正文与背景对比度 `>= 4.5:1`，大字号标题（`>= 18px` bold）与关键图标对比度 `>= 3:1`；亮/暗两种模式均须达标。
- **触控热区**：所有可点击图标、返回按钮、开关与列表操作项热区不小于 `44px × 44px`。
- **状态不只靠颜色区分**：成功、警告、错误、选中等状态必须同时搭配文字标签或明确图标（`uni-icons` / `lime-icon`），不依赖单一色差传达关键信息。
- **大字号兼容**：关键阅读文本接入 `AppText` 以支持全局 `0.85–1.35` 字号缩放。

## Animation

- **物理克制**：动效仅用于反馈状态切换（点击反馈、弹层进出、Tab 切换、骨架屏过渡），禁止无目的的常驻循环动画或干扰阅读的装饰动效。
- **跨端性能**：优先仅对 `transform` 与 `opacity` 做过渡，避免触发布局重排（`width` / `height` / `top` / `left`）。

```yaml
motion:
  press-feedback:
    duration: 120ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-exit:
    duration: 180ms
    timingFunction: ease-in
```

## Platform Compatibility

本项目目标运行平台为 **uni-app X (Vapor Only)** 全端：**H5 / Web、微信小程序、支付宝/抖音等小程序、App Android、App iOS、App HarmonyOS**。

| 能力类别 | 跨端支持策略 | Modern Web Guidance 使用边界 |
| :--- | :--- | :--- |
| **布局引擎** | 全端统一使用 Flex 布局与 Tailwind v4（经 `weapp-tailwindcss` 编译） | CSS Grid、Subgrid、Container Queries（`@container`）、CSS Anchor Positioning **不可默认跨端使用**，仅限 `#ifdef H5` 且需提供非 H5 端实现 |
| **交互原语** | 全端统一使用 `wot-ui-x` `<wd-popup>` / `<wd-message-box>` 与 `TabbarMaskModal` | HTML Popover API、`<dialog>`、`commandfor` / `interestfor` **仅限 H5 渐进增强**，严禁直接用于 App/小程序通用组件 |
| **动效与过渡** | 全端统一使用基础 CSS `transition`（`transform`/`opacity`）与 uni-app X 原生页面切换 | View Transitions API、Scroll-driven Animations（`animation-timeline`）**不可作为跨端默认方案**，使用前必须加 `#ifdef H5` 与降级保护 |
| **主题与安全区** | 统一使用 `useThemeStore()`、`theme.json`、`p-safe` / `pt-safe` / `pb-safe` | `light-dark()`、`color-mix()` 等新 CSS 函数在 App-Android/iOS/小程序端支持不全，颜色计算统一由 `src/theme/generate.ts` 与 `src/ui/tokens.ts` 完成 |
| **条件编译变体** | 使用 `main.css` 已注册的 Tailwind 平台变体（`wx:`、`h5:`、`app:`、`harmony:`、`ios:`、`android:`）及 `#ifdef` 条件编译 | 任何 Web 专属 API 调用必须包裹在 `#ifdef H5` 并做特性检测 |

## Do's and Don'ts

- **Do**：编码前先读本 `DESIGN.md`、`src/ui/tokens.ts` 与 `.agents/skills/uni-app-vapor-skill/SKILL.md`，优先复用 `wot-ui-x` 与 `src/components/` 已有组件。
- **Do**：始终同时验证浅色与深色模式、空状态/加载态/错误态，以及 `fontScale` 缩放下的文本截断表现。
- **Do**：类型定义一律使用 `type`，严禁使用 `interface`（遵循 uni-app X / UTS 规范）。
- **Don't**：禁止随意更换 UI 组件库、擅自引入新的样式框架或第三方动画库。
- **Don't**：禁止在跨端 `.uvue` 页面中未经 `#ifdef H5` 保护直接使用现代 Web 专属 CSS/DOM API（如 Popover API、Container Queries、View Transitions）。
- **Don't**：禁止在同一项目中让不同页面采用割裂的配色、圆角体系或硬编码业务假数据（`ref([...])`）。
