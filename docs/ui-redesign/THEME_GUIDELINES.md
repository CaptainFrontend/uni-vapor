# Light / Dark 双主题与切换规范 (`THEME_GUIDELINES.md`)

---

## 1. 双主题设计原则

- **Light 模式**：采用 `#f8fafc` 画布与 `#ffffff` 卡片，配合 `#e2e8f0` 1px 细边框，主文本 `#0f172a` 达到高对比度阅读体验。
- **Dark 模式**：**禁止简单反色**。采用 `#0f172a` → `#1e293b` → `#263449` 三级深蓝灰阶梯，加深阴影透明度（`0.35 ~ 0.70`）并用 `#334155` 边框保持卡片边界清晰。

---

## 2. 主题切换与全端同步链路

1. **状态源与持久化**：`src/store/modules/theme.ts`（`useThemeStore()`）管理 `theme`、`themeMode`（`auto` / `light` / `dark`）、`isDark`、`activeTheme`，由 `pinia-plugin-persistedstate` 自动持久化并在 `App.uvue` `onLaunch` 时恢复。
2. **根容器 CSS 变量同步**：`src/AppRoot.uvue` 调用 `buildThemeCssVars(themeStore.state.activeTheme, themeStore.state.isDark)` 注入根容器 `:style` 并动态挂载 `.dark` 类名。
3. **`wot-ui-x` 同步**：`src/AppRoot.uvue` 第 275-276 行通过 `resolveWotTheme()` 与 `buildWotThemeVars(themeStore.state.activeTheme, themeStore.state.isDark)` 实时同步 `<wd-config-provider :theme="wotTheme" :theme-vars="wotThemeVars">`，确保业务主题与第三方组件库始终一致。
