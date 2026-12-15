# 图标体系与使用边界规范 (`ICON_GUIDELINES.md`)

---

## 1. 现状梳理与选型结论

工程当前存在 `uni-icons`、`lime-icon` 与 `wot-ui-x`（`wd-icon`）图标能力；**严禁引入第三套独立图标库**。

| 图标能力 | 适用范围 | 统一封装入口 |
| :--- | :--- | :--- |
| **`uni-icons`**（默认） | 通用业务矢量图标、状态图标、列表与导航图标 | `<AppIcon name="..." size="sm|md|lg" tone="..." />`（默认 `source="uni"`） |
| **`wot-ui-x` (`wd-icon`)** | 与 `wd-button` / `wd-cell` / `wd-input` 等 `wot-ui-x` 组件内部联动时使用 | `<AppIcon source="wot" name="..." />` 或组件内置 `icon` 属性 |
| **`lime-icon`** | 保留兼容存量模块，新业务页面不再优先引入 | 仅存量兼容使用 |

## 2. 尺寸与颜色标准
- **尺寸**：`sm (16px)`、`md (20px，默认)`、`lg (24px)`，或 `customSize` 精确覆盖。
- **颜色**：统一通过 `tone`（`default`、`secondary`、`muted`、`primary`、`success`、`warning`、`danger`、`info`）映射至 Design Tokens。
