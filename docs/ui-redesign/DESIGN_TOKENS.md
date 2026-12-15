# Design Tokens 架构与使用规范 (`DESIGN_TOKENS.md`)

> **唯一数据源（Single Source of Truth）**：`src/ui/tokens/design_tokens.json`  
> **生成脚本**：`scripts/generate-tokens.mjs`  
> **生成产物目录**：`src/ui/tokens/generated/`（严禁手动编辑）

---

## 1. 单源生成流程

```text
src/ui/tokens/design_tokens.json  (唯一可手改源文件)
        │
        ▼  node scripts/generate-tokens.mjs
src/ui/tokens/generated/
  ├── tokens.ts     → 供 src/ui/tokens.ts、src/theme/wot-ui.ts、页面逻辑导入
  ├── tokens.css    → 在 main.css 顶层引入，注入 :root 与 .dark CSS 变量
  └── tokens.scss   → 供 SCSS 样式块按需 @use / @import
```

---

## 2. Token 分类与命名清单

| 类别 | 导出常量（`tokens.ts`） | CSS 变量前缀（`tokens.css`） | 覆盖范围 |
| :--- | :--- | :--- | :--- |
| **Brand** | `BRAND_TOKENS` | `--theme-color`, `--ui-brand-primary` | `primary`, `primaryDark`, `scale['50'..'900']`, `presets` |
| **Neutral** | `NEUTRAL_TOKENS` | — | Slate `50` ~ `950` |
| **Semantic** | `SEMANTIC_TOKENS` | `--ui-{success,warning,danger,info}` | `base`, `light`, `dark`, `border` |
| **Surface (L/D)** | `LIGHT_SURFACE_CONFIG` / `DARK_SURFACE_CONFIG` | `--ui-bg-{page,card,elevated,subtle}`, `--ui-text-*`, `--ui-border-*`, `--ui-overlay` | 完整亮/暗双套表面与文本色 |
| **Typography** | `TYPOGRAPHY_TOKENS` | — | `fontFamily`, `fontSize(xs~3xl)`, `fontWeight`, `lineHeight`, `letterSpacing` |
| **Spacing** | `SPACING_TOKENS` | `--ui-space-{1,2,3,4,5,6,8,10,12}` | `4px` ~ `48px`（4pt 网格） |
| **Radius** | `RADIUS_TOKENS` | `--ui-radius-{none,sm,md,lg,xl,full}` | `0px` ~ `9999px` |
| **Shadow** | `SHADOW_TOKENS` (`light` / `dark`) | `--ui-shadow-{none,sm,md,lg,overlay}` | 亮/暗独立阴影阶梯 |
| **Motion** | `MOTION_TOKENS` | `--ui-duration-{fast,normal,slow}` | `120ms`/`220ms`/`320ms`、缓动函数、按压反馈 |
| **Z-Index** | `Z_INDEX_TOKENS` | `--ui-z-{base,dropdown,sticky,header,overlay,modal,toast}` | `1` ~ `2000` |
| **Component Size** | `COMPONENT_SIZE_TOKENS` | — | `button`, `input`, `icon`, `checkbox`, `radio`, `switch`, `card`, `navigation`, `tabbar` |
