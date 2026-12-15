/* ============================================================================ */
/* AUTO-GENERATED FILE — DO NOT EDIT MANUALLY                                   */
/* Source: src/ui/tokens/design_tokens.json                                     */
/* Script: scripts/generate-tokens.mjs                                          */
/* ============================================================================ */

export type BrandScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
};

export type SemanticTone = {
  base: string;
  light: string;
  dark: string;
  border: string;
};

export type SurfaceThemeTokens = {
  bgPage: string;
  bgCard: string;
  bgElevated: string;
  bgSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  border: string;
  borderStrong: string;
  overlay: string;
};

export type ShadowScaleTokens = {
  none: string;
  sm: string;
  md: string;
  lg: string;
  overlay: string;
};

export const DESIGN_TOKENS = {
  $schema: 'https://design-tokens.github.io/community-group/format/',
  meta: {
    name: 'uni-app-vapor Design Tokens',
    version: '2.0.0',
    activeBrandScheme: 'smart-teal',
    sourceOfTruth: 'src/ui/tokens/design_tokens.json'
  },
  colors: {
    brand: {
      primary: '#37c2bc',
      primaryDark: '#2ba8a2',
      scale: {
        50: '#effcfb',
        100: '#d7f7f5',
        200: '#b3eeea',
        300: '#7fe0da',
        400: '#48cbc4',
        500: '#37c2bc',
        600: '#2ba8a2',
        700: '#238682',
        800: '#1f6a68',
        900: '#1d5755'
      },
      presets: {
        teal: '#37c2bc',
        techBlue: '#0957DE',
        emerald: '#10b981',
        rose: '#f43f5e',
        orange: '#f97316'
      }
    },
    neutral: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
      950: '#020617'
    },
    semantic: {
      success: {
        base: '#10b981',
        light: '#ecfdf5',
        dark: '#34d399',
        border: '#a7f3d0'
      },
      warning: {
        base: '#f59e0b',
        light: '#fffbeb',
        dark: '#fbbf24',
        border: '#fde68a'
      },
      danger: {
        base: '#ef4444',
        light: '#fef2f2',
        dark: '#f87171',
        border: '#fecaca'
      },
      info: {
        base: '#3b82f6',
        light: '#eff6ff',
        dark: '#60a5fa',
        border: '#bfdbfe'
      }
    },
    light: {
      bgPage: '#f8fafc',
      bgCard: '#ffffff',
      bgElevated: '#ffffff',
      bgSubtle: '#f1f5f9',
      textPrimary: '#0f172a',
      textSecondary: '#475569',
      textMuted: '#94a3b8',
      textInverse: '#ffffff',
      border: '#e2e8f0',
      borderStrong: '#cbd5e1',
      overlay: 'rgba(15, 23, 42, 0.45)'
    },
    dark: {
      bgPage: '#0f172a',
      bgCard: '#1e293b',
      bgElevated: '#263449',
      bgSubtle: '#334155',
      textPrimary: '#f8fafc',
      textSecondary: '#cbd5e1',
      textMuted: '#94a3b8',
      textInverse: '#0f172a',
      border: '#334155',
      borderStrong: '#475569',
      overlay: 'rgba(2, 6, 23, 0.72)'
    }
  },
  typography: {
    fontFamily: {
      system: 'system-ui, -apple-system, PingFang SC, Helvetica Neue, sans-serif',
      mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      display: 'AlimamaDaoLiTiTTF'
    },
    fontSize: {
      'xs': '11px',
      'sm': '12px',
      'md': '14px',
      'lg': '16px',
      'xl': '18px',
      '2xl': '22px',
      '3xl': '26px'
    },
    fontWeight: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    },
    lineHeight: {
      tight: '1.25',
      snug: '1.35',
      normal: '1.5',
      relaxed: '1.65'
    },
    letterSpacing: {
      tight: '-0.2px',
      normal: '0px',
      wide: '0.4px'
    }
  },
  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px'
  },
  radius: {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  },
  shadow: {
    light: {
      none: 'none',
      sm: '0 1px 2px rgba(15, 23, 42, 0.05)',
      md: '0 4px 12px rgba(15, 23, 42, 0.08)',
      lg: '0 10px 24px rgba(15, 23, 42, 0.12)',
      overlay: '0 16px 36px rgba(15, 23, 42, 0.18)'
    },
    dark: {
      none: 'none',
      sm: '0 1px 2px rgba(2, 6, 23, 0.35)',
      md: '0 4px 14px rgba(2, 6, 23, 0.45)',
      lg: '0 10px 28px rgba(2, 6, 23, 0.55)',
      overlay: '0 16px 40px rgba(2, 6, 23, 0.7)'
    }
  },
  motion: {
    duration: {
      fast: '120ms',
      normal: '220ms',
      slow: '320ms'
    },
    easing: {
      standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)'
    },
    pressFeedback: {
      duration: '120ms',
      easing: 'ease-out',
      scale: '0.98'
    },
    pageTransition: {
      duration: '220ms',
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
    }
  },
  zIndex: {
    base: 1,
    dropdown: 100,
    sticky: 200,
    header: 300,
    overlay: 900,
    modal: 1000,
    toast: 2000
  },
  componentSize: {
    button: {
      sm: '32px',
      md: '44px',
      lg: '48px'
    },
    input: {
      height: '44px'
    },
    icon: {
      sm: '16px',
      md: '20px',
      lg: '24px'
    },
    checkbox: {
      size: '20px'
    },
    radio: {
      size: '20px'
    },
    switch: {
      width: '44px',
      height: '24px'
    },
    card: {
      padding: '16px',
      radius: '12px'
    },
    navigation: {
      height: '44px'
    },
    tabbar: {
      height: '50px'
    }
  }
} as const;

export const BRAND_TOKENS = DESIGN_TOKENS.colors.brand;
export const NEUTRAL_TOKENS = DESIGN_TOKENS.colors.neutral;
export const SEMANTIC_TOKENS = DESIGN_TOKENS.colors.semantic;
export const LIGHT_SURFACE_CONFIG: SurfaceThemeTokens = DESIGN_TOKENS.colors.light;
export const DARK_SURFACE_CONFIG: SurfaceThemeTokens = DESIGN_TOKENS.colors.dark;
export const TYPOGRAPHY_TOKENS = DESIGN_TOKENS.typography;
export const SPACING_TOKENS = DESIGN_TOKENS.spacing;
export const RADIUS_TOKENS = DESIGN_TOKENS.radius;
export const SHADOW_TOKENS = DESIGN_TOKENS.shadow;
export const MOTION_TOKENS = DESIGN_TOKENS.motion;
export const Z_INDEX_TOKENS = DESIGN_TOKENS.zIndex;
export const COMPONENT_SIZE_TOKENS = DESIGN_TOKENS.componentSize;
