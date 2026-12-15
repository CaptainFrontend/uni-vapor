/**
 * UI 设计 Token 与主题变量映射规范（由 `src/ui/tokens/design_tokens.json` 单源派生）
 *
 * 说明：
 * 1. 所有基础 Token 常量均从 `src/ui/tokens/generated/tokens.ts` 派生，严禁多处手写重复维护；
 * 2. 提供 `buildThemeCssVars()`，将全局主题状态同步注入根容器 CSS 变量；
 * 3. `resolveWotTheme()` 与 `buildWotThemeVars()` 桥接至 `@/src/theme/wot-ui.ts`。
 */
import {
  BRAND_TOKENS,
  COMPONENT_SIZE_TOKENS,
  DARK_SURFACE_CONFIG,
  DESIGN_TOKENS,
  LIGHT_SURFACE_CONFIG,
  MOTION_TOKENS,
  NEUTRAL_TOKENS,
  RADIUS_TOKENS,
  SEMANTIC_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
  Z_INDEX_TOKENS
} from './tokens/generated/tokens.ts';
import { buildWotThemeVars, resolveWotTheme } from '@/src/theme/wot-ui.ts';

export {
  BRAND_TOKENS,
  buildWotThemeVars,
  COMPONENT_SIZE_TOKENS,
  DARK_SURFACE_CONFIG,
  DESIGN_TOKENS,
  LIGHT_SURFACE_CONFIG,
  MOTION_TOKENS,
  NEUTRAL_TOKENS,
  RADIUS_TOKENS,
  resolveWotTheme,
  SEMANTIC_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
  Z_INDEX_TOKENS
};

export type UiThemePalette = {
  /** 主品牌色 */
  primary: string;
  /** 深色模式主品牌色 */
  primaryDark: string;
  /** 成功态 */
  success: string;
  /** 警告态 */
  warning: string;
  /** 危险/错误态 */
  danger: string;
  /** 信息态 */
  info: string;
};

export type UiSurfaceTokens = {
  /** 页面底色 */
  bgPage: string;
  /** 卡片/容器底色 */
  bgCard: string;
  /** 次级容器底色 */
  bgSubtle: string;
  /** 主文本色 */
  textPrimary: string;
  /** 次级文本色 */
  textSecondary: string;
  /** 弱化/占位文本色 */
  textMuted: string;
  /** 细边框色 */
  borderColor: string;
};

export type UiScaleTokens = {
  /** 标准圆角（px） */
  radiusSm: string;
  radiusMd: string;
  radiusLg: string;
  /** 标准间距（px） */
  spaceXs: string;
  spaceSm: string;
  spaceMd: string;
  spaceLg: string;
};

export const DEFAULT_UI_PALETTE: UiThemePalette = {
  primary: BRAND_TOKENS.primary,
  primaryDark: BRAND_TOKENS.primaryDark,
  success: SEMANTIC_TOKENS.success.base,
  warning: SEMANTIC_TOKENS.warning.base,
  danger: SEMANTIC_TOKENS.danger.base,
  info: SEMANTIC_TOKENS.info.base
};

export const LIGHT_SURFACE_TOKENS: UiSurfaceTokens = {
  bgPage: LIGHT_SURFACE_CONFIG.bgPage,
  bgCard: LIGHT_SURFACE_CONFIG.bgCard,
  bgSubtle: LIGHT_SURFACE_CONFIG.bgSubtle,
  textPrimary: LIGHT_SURFACE_CONFIG.textPrimary,
  textSecondary: LIGHT_SURFACE_CONFIG.textSecondary,
  textMuted: LIGHT_SURFACE_CONFIG.textMuted,
  borderColor: LIGHT_SURFACE_CONFIG.border
};

export const DARK_SURFACE_TOKENS: UiSurfaceTokens = {
  bgPage: DARK_SURFACE_CONFIG.bgPage,
  bgCard: DARK_SURFACE_CONFIG.bgCard,
  bgSubtle: DARK_SURFACE_CONFIG.bgSubtle,
  textPrimary: DARK_SURFACE_CONFIG.textPrimary,
  textSecondary: DARK_SURFACE_CONFIG.textSecondary,
  textMuted: DARK_SURFACE_CONFIG.textMuted,
  borderColor: DARK_SURFACE_CONFIG.border
};

export const DEFAULT_UI_SCALE: UiScaleTokens = {
  radiusSm: RADIUS_TOKENS.sm,
  radiusMd: RADIUS_TOKENS.md,
  radiusLg: RADIUS_TOKENS.lg,
  spaceXs: SPACING_TOKENS['1'],
  spaceSm: SPACING_TOKENS['2'],
  spaceMd: SPACING_TOKENS['4'],
  spaceLg: SPACING_TOKENS['6']
};

/**
 * 将当前主题主色与亮/暗模式映射为通用 CSS 变量字典，供根容器 `:style` 或主题适配层消费。
 */
export function buildThemeCssVars(primaryColor: string, isDark: boolean): Record<string, string> {
  const surface = isDark ? DARK_SURFACE_CONFIG : LIGHT_SURFACE_CONFIG;
  const shadow = isDark ? SHADOW_TOKENS.dark : SHADOW_TOKENS.light;
  return {
    '--theme-color': primaryColor,
    '--ui-brand-primary': primaryColor,
    '--ui-bg-page': surface.bgPage,
    '--ui-bg-card': surface.bgCard,
    '--ui-bg-elevated': surface.bgElevated,
    '--ui-bg-subtle': surface.bgSubtle,
    '--ui-text-primary': surface.textPrimary,
    '--ui-text-secondary': surface.textSecondary,
    '--ui-text-muted': surface.textMuted,
    '--ui-text-inverse': surface.textInverse,
    '--ui-border-color': surface.border,
    '--ui-border-strong': surface.borderStrong,
    '--ui-overlay': surface.overlay,
    '--ui-shadow-none': shadow.none,
    '--ui-shadow-sm': shadow.sm,
    '--ui-shadow-md': shadow.md,
    '--ui-shadow-lg': shadow.lg,
    '--ui-shadow-overlay': shadow.overlay
  };
}
