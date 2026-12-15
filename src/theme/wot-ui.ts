/**
 * Wot UI X 主题映射模块
 *
 * 将单源生成的 Design Tokens（Brand / Surface / ComponentSize / Radius）
 * 映射为 Wot UI X `<wd-config-provider>` 官方支持的 `theme` 与 `themeVars`。
 */
import type { ConfigProviderThemeVars, Theme } from '@/uni_modules/wot-ui-x/index.ts';
import {
  COMPONENT_SIZE_TOKENS,
  DARK_SURFACE_CONFIG,
  LIGHT_SURFACE_CONFIG,
  RADIUS_TOKENS
} from '@/src/ui/tokens/generated/tokens.ts';

/**
 * 将模板暗黑模式布尔值映射为 Wot UI X ConfigProvider 的 `theme` 属性
 */
export function resolveWotTheme(isDark: boolean): Theme {
  return isDark ? 'dark' : 'light';
}

/**
 * 将当前激活主色与亮/暗模式映射为 Wot UI X `ConfigProviderThemeVars`
 */
export function buildWotThemeVars(primaryColor: string, isDark: boolean = false): ConfigProviderThemeVars {
  const surface = isDark ? DARK_SURFACE_CONFIG : LIGHT_SURFACE_CONFIG;

  return {
    primary6: primaryColor,
    buttonPrimaryBg: primaryColor,
    buttonPrimaryBgActive: primaryColor,
    buttonHeightSmall: COMPONENT_SIZE_TOKENS.button.sm,
    buttonHeightMedium: COMPONENT_SIZE_TOKENS.button.md,
    buttonHeightLarge: COMPONENT_SIZE_TOKENS.button.lg,
    inputBg: surface.bgCard,
    inputInnerColor: surface.textPrimary,
    inputInnerPlaceholderColor: surface.textMuted,
    inputInnerHeight: COMPONENT_SIZE_TOKENS.input.height,
    cardBg: surface.bgCard,
    cardRadius: COMPONENT_SIZE_TOKENS.card.radius,
    cellBg: surface.bgCard,
    popupBg: surface.bgElevated,
    overlayBg: surface.overlay,
    tagRadius: RADIUS_TOKENS.sm
  };
}
