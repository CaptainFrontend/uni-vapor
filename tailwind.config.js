const darkMode = [
  'variant',
  [
    '&.dark',
    '.dark &'
  ]
];

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{uts,uvue}',
    './src/sub/**/*.{uts,uvue}',
    './src/components/**/*.{uts,uvue}',
    './src/layouts/**/*.{uts,uvue}'
  ],
  darkMode,
  theme: {
    extend: {
      colors: {
        primary: 'var(--theme-color, #37c2bc)',
        success: 'var(--ui-success, #10b981)',
        warning: 'var(--ui-warning, #f59e0b)',
        danger: 'var(--ui-danger, #ef4444)',
        info: 'var(--ui-info, #3b82f6)',
        surface: {
          page: 'var(--ui-bg-page, #f8fafc)',
          card: 'var(--ui-bg-card, #ffffff)',
          elevated: 'var(--ui-bg-elevated, #ffffff)',
          subtle: 'var(--ui-bg-subtle, #f1f5f9)'
        },
        ink: {
          primary: 'var(--ui-text-primary, #0f172a)',
          secondary: 'var(--ui-text-secondary, #475569)',
          muted: 'var(--ui-text-muted, #94a3b8)',
          inverse: 'var(--ui-text-inverse, #ffffff)'
        },
        line: {
          DEFAULT: 'var(--ui-border-color, #e2e8f0)',
          strong: 'var(--ui-border-strong, #cbd5e1)'
        }
      },
      borderRadius: {
        'ui-none': 'var(--ui-radius-none, 0px)',
        'ui-sm': 'var(--ui-radius-sm, 4px)',
        'ui-md': 'var(--ui-radius-md, 8px)',
        'ui-lg': 'var(--ui-radius-lg, 12px)',
        'ui-xl': 'var(--ui-radius-xl, 16px)'
      },
      boxShadow: {
        'ui-sm': 'var(--ui-shadow-sm)',
        'ui-md': 'var(--ui-shadow-md)',
        'ui-lg': 'var(--ui-shadow-lg)'
      },
      fontSize: {
        /** 提供更小号的字体，用法如：text-2xs */
        '2xs': ['20rpx', '28rpx'],
        '3xs': ['18rpx', '26rpx']
      }
    }
  },
  plugins: [
    // 自定义快捷工具类（安全区适配 + 常用 flex 布局简写）
    function ({ addUtilities }) {
      addUtilities({
        '.p-safe': {
          padding:
            'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'
        },
        '.pt-safe': { 'padding-top': 'env(safe-area-inset-top)' },
        '.pb-safe': { 'padding-bottom': 'env(safe-area-inset-bottom)' },
        // flex-center = flex justify-center items-center
        '.flex-center': {
          'display': 'flex',
          'justify-content': 'center',
          'align-items': 'center'
        },
        // flex-col-center = flex justify-center items-center flex-col
        '.flex-col-center': {
          'display': 'flex',
          'flex-direction': 'column',
          'justify-content': 'center',
          'align-items': 'center'
        }
      });
    }
  ],
  corePlugins: {
    preflight: false,
    container: false
  }
};
