# 设计系统与 Token 审计报告 (`DESIGN_SYSTEM_AUDIT.md`)

> **核查依据**：`DESIGN.md`、`design_tokens.json`、`src/ui/tokens.ts`、`src/theme/index.ts`、`src/theme/generate.ts`、`theme.json`、`tailwind.config.js`、`main.css`。

---

## 1. 当前设计 Token 现状盘点

| Token 维度 | 当前实际定义 | 承载文件 | 同步/联动情况 |
| :--- | :--- | :--- | :--- |
| **品牌主色 & 预置盘** | 默认 `#37c2bc`（暗色 `#2ba8a2`），预置 5 色：`#37c2bc`、`#0957DE`、`#10b981`、`#f43f5e`、`#f97316` | `src/ui/tokens.ts`、`src/theme/index.ts`、`design_tokens.json`、`theme.json` | 注入 `wot-ui-x` `primary6`；**但 `tailwind.config.js` 第 29 行兜底色写死 `#0957DE`**，与默认 `#37c2bc` 不一致 |
| **语义状态色** | `success: #10b981`、`warning: #f59e0b`、`danger: #ef4444`、`info: #3b82f6` | `src/ui/tokens.ts`、`design_tokens.json` | 固定语义，未随亮/暗模式单独微调 |
| **Light 表面色** | `bgPage: #f8fafc`、`bgCard: #ffffff`、`bgSubtle: #f1f5f9`、`textPrimary: #0f172a`、`textSecondary: #475569`、`textMuted: #94a3b8`、`border: #e2e8f0` | `src/ui/tokens.ts`、`theme.json` | 已通过 `buildThemeCssVars` 注入 `--ui-*` 变量 |
| **Dark 表面色** | `bgPage: #0f172a`、`bgCard: #1e293b`、`bgSubtle: #334155`、`textPrimary: #f8fafc`、`textSecondary: #cbd5e1`、`textMuted: #64748b`、`border: #334155` | `src/ui/tokens.ts`、`theme.json` | 已通过 `useThemeStore()` 切换 |
| **字体与字号** | 系统无衬线 + `AlimamaDaoLiTiTTF`；6 级阶梯：`22px`、`18px`、`16px`、`14px`、`12px`、`11px`；`fontScale` 支持 `0.85 ~ 1.35` | `DESIGN.md`、`design_tokens.json`、`tailwind.config.js` (`2xs: 20rpx`, `3xs: 18rpx`) | `DESIGN.md` 用 `px`，`tailwind.config.js` 用 `rpx`，单位体系混用 |
| **间距与圆角** | 间距 `xs(4px)` ~ `xl(32px)`；圆角 `sm(4px)` ~ `xl(16px)`、`full(9999px)` | `src/ui/tokens.ts`、`design_tokens.json` | 定义于 JSON/TS，但未全部映射为 Tailwind 语义 class |
| **阴影 (Shadow)** | **缺失统一 Token**（`DESIGN.md` 仅口头建议克制使用重阴影） | 无正式 Token 定义 | 各组件零散使用或省略 |
| **动效 (Motion)** | `pressFeedback(120ms)`、`surfaceEnter(220ms)`、`surfaceExit(180ms)` | `design_tokens.json` (L86-L90) | 仅存在于 JSON 文档，未导出为可复用 TS/CSS 常量 |
| **`wot-ui-x` 主题变量** | 通过 `resolveWotTheme()` 与 `buildWotThemeVars()` 注入 `<wd-config-provider>` | `src/ui/tokens.ts`、`src/AppRoot.uvue` | 仅映射了基础主题与主色，按钮/表单圆角、高度等组件级变量尚未全面接入 |

---

## 2. 设计系统存在的核心问题

1. **多源漂移风险**：`tailwind.config.js` 默认 `primary` 为 `#0957DE`，而 `tokens.ts` / `theme.json` / `DESIGN.md` 默认 `#37c2bc`；`main.css` 第 100 行 `.template-corpus-apply` 又硬编码了 `#9e58e9`。
2. **文档表述遗留**：`DESIGN.md` 第 9 行仍写有 `"基于 F:\project\hxxt-assessment\apps\uni-app-vapor 现有架构提炼"` 的旧路径引用，与当前模板仓库路径不符。
3. **Token 落地率不均**：颜色 Token 已通过 `--ui-*` 落地，但间距、圆角、阴影、动效 Token 尚未形成 Tailwind 工具类或 SCSS 混入，导致页面中仍存在大量任意值硬编码。
4. **单位体系混用**：`design_tokens.json` 与 `tokens.ts` 全部采用 `px`，而 `tailwind.config.js` 的 `2xs`/`3xs` 采用 `rpx`。

---

## 3. 是否需要重建统一 Design Tokens？

- **结论**：**不需要推翻重来，但必须在 TASK-002 中做「单源收敛与补全」**：
  - 以 `src/ui/tokens.ts` + `design_tokens.json` 为唯一真源，消除 `tailwind.config.js`（`#0957DE`）与 `main.css`（`#9e58e9`）的色值漂移；
  - 补全 `shadow`、`motion`、`z-index` 与 `wot-ui-x` 组件级 `themeVars` 映射；
  - 明确 `px` 与 `rpx` 的跨端使用边界。
