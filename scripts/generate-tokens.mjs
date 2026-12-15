#!/usr/bin/env node
/**
 * Design Tokens 单一数据源生成脚本
 *
 * 读取唯一源文件 `src/ui/tokens/design_tokens.json`，
 * 稳定生成 `src/ui/tokens/generated/` 下的：
 * - `tokens.ts`（TypeScript 强类型 Token 常量与类型，遵循禁用 interface 规范）
 * - `tokens.css`（Light/Dark CSS Custom Properties）
 * - `tokens.scss`（SCSS 变量映射）
 *
 * 用法：node scripts/generate-tokens.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.join(rootDir, 'src', 'ui', 'tokens', 'design_tokens.json');
const outDir = path.join(rootDir, 'src', 'ui', 'tokens', 'generated');

const raw = fs.readFileSync(sourcePath, 'utf-8');
const tokens = JSON.parse(raw);

fs.mkdirSync(outDir, { recursive: true });

const banner = [
  '/* ============================================================================ */',
  '/* AUTO-GENERATED FILE — DO NOT EDIT MANUALLY                                   */',
  '/* Source: src/ui/tokens/design_tokens.json                                     */',
  '/* Script: scripts/generate-tokens.mjs                                          */',
  '/* ============================================================================ */'
].join('\n');

function toKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function toTsLiteral(val, indentLevel = 0) {
  const pad = '  '.repeat(indentLevel);
  const innerPad = '  '.repeat(indentLevel + 1);
  if (typeof val === 'string') {
    return `'${val.replace(/\\/g, '\\\\').replace(/'/g, '\\\'')}'`;
  }
  if (typeof val === 'number' || typeof val === 'boolean') {
    return String(val);
  }
  if (Array.isArray(val)) {
    const items = val.map(item => `${innerPad}${toTsLiteral(item, indentLevel + 1)}`);
    return `[\n${items.join(',\n')}\n${pad}]`;
  }
  const keys = Object.keys(val);
  const needsQuotes = keys.some(k => !/^(?:[a-z_$][\w$]*|\d+)$/i.test(k));
  const entries = Object.entries(val).map(([k, v]) => {
    const safeKey = needsQuotes ? `'${k}'` : k;
    return `${innerPad}${safeKey}: ${toTsLiteral(v, indentLevel + 1)}`;
  });
  return `{\n${entries.join(',\n')}\n${pad}}`;
}

// 1. 生成 tokens.ts
const tsContent = `${banner}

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

export const DESIGN_TOKENS = ${toTsLiteral(tokens, 0)} as const;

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
`;

fs.writeFileSync(path.join(outDir, 'tokens.ts'), `${tsContent.trimEnd()}\n`, 'utf-8');

// 2. 生成 tokens.css
const rootVars = [
  `  --theme-color: ${tokens.colors.brand.primary};`,
  `  --ui-brand-primary: ${tokens.colors.brand.primary};`,
  `  --ui-brand-primary-dark: ${tokens.colors.brand.primaryDark};`,
  `  --ui-success: ${tokens.colors.semantic.success.base};`,
  `  --ui-success-soft: ${tokens.colors.semantic.success.light};`,
  `  --ui-warning: ${tokens.colors.semantic.warning.base};`,
  `  --ui-warning-soft: ${tokens.colors.semantic.warning.light};`,
  `  --ui-danger: ${tokens.colors.semantic.danger.base};`,
  `  --ui-danger-soft: ${tokens.colors.semantic.danger.light};`,
  `  --ui-info: ${tokens.colors.semantic.info.base};`,
  `  --ui-info-soft: ${tokens.colors.semantic.info.light};`
];

for (const [key, value] of Object.entries(tokens.colors.light)) {
  const kebab = toKebab(key);
  rootVars.push(`  --ui-${kebab}: ${value};`);
}
rootVars.push(`  --ui-border-color: ${tokens.colors.light.border};`);

for (const [key, value] of Object.entries(tokens.spacing)) {
  rootVars.push(`  --ui-space-${key}: ${value};`);
}
for (const [key, value] of Object.entries(tokens.radius)) {
  rootVars.push(`  --ui-radius-${key}: ${value};`);
}
for (const [key, value] of Object.entries(tokens.shadow.light)) {
  rootVars.push(`  --ui-shadow-${key}: ${value};`);
}
for (const [key, value] of Object.entries(tokens.motion.duration)) {
  rootVars.push(`  --ui-duration-${key}: ${value};`);
}
for (const [key, value] of Object.entries(tokens.zIndex)) {
  rootVars.push(`  --ui-z-${toKebab(key)}: ${value};`);
}

const darkVars = [
  `  --theme-color: ${tokens.colors.brand.primaryDark};`
];
for (const [key, value] of Object.entries(tokens.colors.dark)) {
  const kebab = toKebab(key);
  darkVars.push(`  --ui-${kebab}: ${value};`);
}
darkVars.push(`  --ui-border-color: ${tokens.colors.dark.border};`);
for (const [key, value] of Object.entries(tokens.shadow.dark)) {
  darkVars.push(`  --ui-shadow-${key}: ${value};`);
}

const cssContent = `${banner}

page,
:root {
${rootVars.join('\n')}
}

.dark {
${darkVars.join('\n')}
}
`;

fs.writeFileSync(path.join(outDir, 'tokens.css'), cssContent, 'utf-8');

// 3. 生成 tokens.scss
const scssLines = [
  banner,
  '',
  `$ui-brand-primary: var(--theme-color, ${tokens.colors.brand.primary});`,
  `$ui-bg-page: var(--ui-bg-page, ${tokens.colors.light.bgPage});`,
  `$ui-bg-card: var(--ui-bg-card, ${tokens.colors.light.bgCard});`,
  `$ui-bg-elevated: var(--ui-bg-elevated, ${tokens.colors.light.bgElevated});`,
  `$ui-bg-subtle: var(--ui-bg-subtle, ${tokens.colors.light.bgSubtle});`,
  `$ui-text-primary: var(--ui-text-primary, ${tokens.colors.light.textPrimary});`,
  `$ui-text-secondary: var(--ui-text-secondary, ${tokens.colors.light.textSecondary});`,
  `$ui-text-muted: var(--ui-text-muted, ${tokens.colors.light.textMuted});`,
  `$ui-border-color: var(--ui-border-color, ${tokens.colors.light.border});`,
  `$ui-radius-sm: ${tokens.radius.sm};`,
  `$ui-radius-md: ${tokens.radius.md};`,
  `$ui-radius-lg: ${tokens.radius.lg};`,
  `$ui-radius-xl: ${tokens.radius.xl};`,
  `$ui-space-sm: ${tokens.spacing['2']};`,
  `$ui-space-md: ${tokens.spacing['4']};`,
  `$ui-space-lg: ${tokens.spacing['6']};`,
  ''
];

fs.writeFileSync(path.join(outDir, 'tokens.scss'), scssLines.join('\n'), 'utf-8');
console.log('[generate-tokens] Generated tokens.ts, tokens.css, tokens.scss from src/ui/tokens/design_tokens.json');
