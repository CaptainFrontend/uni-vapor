# uni-app-vapor 设计系统分析与治理报告（DESIGN_SYSTEM_REPORT）

> 试点项目：`F:\project\hxxt-assessment\apps\uni-app-vapor`  
> 核心产出：`DESIGN.md`、`design_tokens.json`

## 1. 试点项目技术栈与视觉现状分析

| 维度 | 项目实际配置 |
| :--- | :--- |
| **应用框架** | uni-app X (Vapor Only) + Vue `3.5.13` + TypeScript `~5.8.3` + Pinia `3.0.4` |
| **UI 组件库** | Wot UI X（`uni_modules/wot-ui-x`，`<wd-*>` + `<wd-config-provider>`），辅以 `z-paging-x`、`uni-icons`、`lime-icon`、`mp-html` |
| **CSS 方案** | Tailwind CSS `v4.3.3` + `weapp-tailwindcss 5.7.4`（`main.css` / `tailwind.config.js`）+ Sass（`src/style/index.scss` / `uni.scss`） |
| **现有 Token 源** | `src/ui/tokens.ts`、`theme.json`、`src/theme/index.ts`、`src/theme/generate.ts`、`src/config/font/font.ts` |
| **品牌与色彩体系** | 默认主色 `#37c2bc`（深色模式 `#2ba8a2`），5 组预置主色；语义色 `success #10b981` / `warning #f59e0b` / `danger #ef4444` / `info #3b82f6`；Slate 亮/暗中性灰阶表面体系 |
| **字体与缩放** | 默认系统字体 + 可选 `AlimamaDaoLiTiTTF` 展示字体；支持全局 `fontScale`（`0.85`–`1.35`）与 `AppText` 组件 |
| **公共布局与组件** | `src/layouts/`（`navbar` / `default` / `empty`）、`src/tabbar/`（`default` / `capsule`）、`NavBar`、`AppText`、`AppToast`、`TabbarMaskModal`、`NestedScroll` |
| **目标运行平台** | H5/Web、微信小程序、支付宝/抖音等小程序、App Android、App iOS、App HarmonyOS |

## 2. `DESIGN.md` 生成与校验说明

- **组织结构**：采用 Google Labs `@google/design.md`（`version: alpha`）官方混合格式——Markdown 人类可读规范 + 嵌入式 YAML 机器可读 Token 树，完整覆盖 Design Philosophy、Visual Direction、Color System、Typography、Spacing、Layout、Border Radius、Shadow、Component Guidelines、Responsive Design、Accessibility、Animation、Platform Compatibility 与 Do's and Don'ts。
- **不照搬示例**：所有色值、圆角、间距、组件选型与跨端边界均直接提炼自 `uni-app-vapor` 源码，未套用 Atmospheric Glass 的深色玻璃拟态风格。
- **官方 Lint 校验**：已运行 `npx -y @google/design.md lint DESIGN.md`，结果为 **`0 errors`**（20 个颜色 Token、6 级排版、5 级圆角、5 级间距、3 组动效、6 组组件规范全部解析通过，无任何语法错误或 WCAG 对比度报错）。

## 3. `design_tokens.json` 结构说明

根目录同步生成了符合 W3C Design Tokens Community Group（DTCG）格式的 `design_tokens.json`，将 `src/ui/tokens.ts`、`theme.json`、`src/theme/index.ts` 与 `src/config/font/font.ts` 中的分散常量收口为结构化 JSON（包含 `color.brand`、`color.semantic`、`color.surface.light/dark`、`spacing`、`radius`、`typography`、`motion`），便于后续与 Figma Variables、Tailwind `@theme` 或自动化脚本同步。

## 4. 后续视觉与工程优化建议

1. **主品牌色 `#37c2bc` 在白字按钮上的 WCAG 对比度风险（重要）**：
   - 在 `@google/design.md lint` 校验过程中发现：纯白文字 `#ffffff` 叠加在默认品牌主色 `#37c2bc` 上时，WCAG 对比度仅为 **`2.19:1`**（低于 WCAG AA 正文 `4.5:1` 标准）。
   - **建议**：在 `DESIGN.md` 中已将 `button-primary` 推荐文字色调整为深色 `#0f172a`（对比度达 `8.95:1`，满足 AAA）；若产品视觉坚持主按钮使用白色文字，建议在 `src/ui/tokens.ts` 中为按钮填充色增加更深的 `primaryButton` Token（如 `#0f766e` 或 `#0d9488`）。
2. **统一 `theme.json`、`tailwind.config.js` 与 `src/ui/tokens.ts` 的默认主色兜底值**：
   - 审计发现 `src/ui/tokens.ts` 与 `src/theme/index.ts` 默认主色为 `#37c2bc`，而 `theme.json` 的 `tabBarSelectedColor` 与 `tailwind.config.js` 的 `primary` 兜底值仍为 `#0957de`。建议后续在业务迭代中统一默认兜底色，消除首屏闪烁或主题不一致风险。
3. **清理历史遗留的 `uni.scss` 静态默认变量混用**：
   - `uni.scss` 仍保留 uni-app 默认的 `$uni-color-primary: #007aff` 等静态变量。建议新页面一律消费 `src/ui/tokens.ts` 导出的 CSS 变量或 Tailwind `primary` 类，不再引用旧 `$uni-*` 颜色变量。
4. **将 `design.md lint` 纳入本地/CI 检查**：
   - 后续修改 `DESIGN.md` 时，可运行 `npx -y @google/design.md lint DESIGN.md` 保证 Token 结构、命名与对比度持续合规。
