# `wot-ui-x` 2.5.0 主题变量映射说明 (`WOT_UI_THEME_MAPPING.md`)

---

## 1. 映射架构

- **映射模块**：`src/theme/wot-ui.ts`
- **注入点**：`src/AppRoot.uvue` 第 275-276 行：
  ```ts
  const wotTheme = computed(() => resolveWotTheme(themeStore.state.isDark));
  const wotThemeVars = computed(() => buildWotThemeVars(themeStore.state.activeTheme, themeStore.state.isDark));
  ```
- **官方机制**：通过 `<wd-config-provider :theme="wotTheme" :theme-vars="wotThemeVars">` 注入，**未修改 `uni_modules/wot-ui-x` 任何源码**。

---

## 2. 已建立的 Token → `ConfigProviderThemeVars` 映射表

| Design Token | `wot-ui-x` `themeVars` Key | Light 取值 | Dark 取值 |
| :--- | :--- | :--- | :--- |
| `activeTheme` | `primary6`, `buttonPrimaryBg`, `buttonPrimaryBgActive` | 动态主色（默认 `#37c2bc`） | 暗色校准主色（默认 `#2ba8a2`） |
| `componentSize.button.{sm,md,lg}` | `buttonHeightSmall/Medium/Large` | `32px` / `44px` / `48px` | 同左 |
| `surface.bgCard` | `cardBg`, `cellBg`, `inputBg` | `#ffffff` | `#1e293b` |
| `surface.bgElevated` | `popupBg` | `#ffffff` | `#263449` |
| `surface.overlay` | `overlayBg` | `rgba(15, 23, 42, 0.45)` | `rgba(2, 6, 23, 0.72)` |
| `surface.{textPrimary,textMuted}` | `inputInnerColor`, `inputInnerPlaceholderColor` | `#0f172a` / `#94a3b8` | `#f8fafc` / `#94a3b8` |
| `componentSize.input.height` | `inputInnerHeight` | `44px` | `44px` |
| `componentSize.card.radius` / `radius.sm` | `cardRadius`, `tagRadius` | `12px` / `4px` | 同左 |

---

## 3. 差异与后续处理说明

- `wot-ui-x` 中部分复杂弹窗与自定义容器（如 `AppToast`、`NavBar`、`Tabbar`）不完全受 `wd-config-provider` 控制，已通过 `buildThemeCssVars()` 注入 `--ui-*` 变量实现同步联动。
- 支付宝小程序端 `wot-ui-x` 兼容性仍标记为「待实机验证」（将在 TASK-007 闭环）。
