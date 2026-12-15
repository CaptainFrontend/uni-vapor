import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { hideToast, showToast, toastState, useToast } from '@/src/components/index.ts';
import { useThemeStore } from '@/src/store/index.ts';

const rootDir = path.resolve(import.meta.dirname, '../../..');

function readComponent(relPath: string): string {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
}

describe('统一反馈与公共组件体系', () => {
  it('showToast 支持 { type, message, duration } 并防抖重复提示', () => {
    hideToast(true);
    showToast({ type: 'warning', message: '请检查输入', duration: 1500 });
    expect(toastState.visible).toBe(true);
    expect(toastState.type).toBe('warning');
    expect(toastState.title).toBe('请检查输入');

    // 短时间内重复相同消息不重置或闪烁
    showToast({ type: 'warning', message: '请检查输入', duration: 1500 });
    expect(toastState.visible).toBe(true);

    hideToast(true);
    expect(toastState.visible).toBe(false);
  });

  it('useToast 支持 loading 与 info 等多种类型', () => {
    const toast = useToast();
    hideToast(true);
    toast.loading('处理中...');
    expect(toastState.visible).toBe(true);
    expect(toastState.type).toBe('loading');
    expect(toastState.mask).toBe(true);

    toast.info('已完成');
    expect(toastState.type).toBe('info');
    expect(toastState.title).toBe('已完成');
    hideToast(true);
  });

  it('新增公共组件均遵循 Vapor TS、无 interface 与无原生 HTML 标签规范', () => {
    const files = [
      'src/components/base/AppIcon.uvue',
      'src/components/base/AppDivider.uvue',
      'src/components/base/AppBadge.uvue',
      'src/components/feedback/AppEmptyState.uvue',
      'src/components/feedback/AppLoading.uvue',
      'src/components/feedback/AppErrorState.uvue',
      'src/components/display/AppCard.uvue',
      'src/components/display/AppSection.uvue',
      'src/components/AppText/AppText.uvue'
    ];

    for (const file of files) {
      const src = readComponent(file);
      expect(src).toContain('<script setup lang="ts">');
      expect(src).not.toMatch(/\binterface\s+\w+/);
      expect(src).not.toMatch(/<(?:div|span|em|[bip])\b/);
    }
  });

  it('反馈与展示组件具备必要的事件、预设与禁用保护契约', () => {
    const emptySrc = readComponent('src/components/feedback/AppEmptyState.uvue');
    expect(emptySrc).toContain('action:');
    expect(emptySrc).toContain('\'search\'');

    const errorSrc = readComponent('src/components/feedback/AppErrorState.uvue');
    expect(errorSrc).toContain('retry:');
    expect(errorSrc).toContain('\'network\'');

    const loadingSrc = readComponent('src/components/feedback/AppLoading.uvue');
    expect(loadingSrc).toContain('<wd-loading');

    const cardSrc = readComponent('src/components/display/AppCard.uvue');
    expect(cardSrc).toContain('!isInteractive.value');
    expect(cardSrc).toContain('disabled');
  });

  it('themeStore 支持 Light / Dark 动态切换', () => {
    const uniAny = uni as unknown as Record<string, unknown>;
    const prevSetAppTheme = uniAny.setAppTheme;
    uniAny.setAppTheme = (): void => {};
    try {
      const themeStore = useThemeStore();
      themeStore.setThemeMode('dark');
      expect(themeStore.state.isDark).toBe(true);
      themeStore.setThemeMode('light');
      expect(themeStore.state.isDark).toBe(false);
    }
    finally {
      uniAny.setAppTheme = prevSetAppTheme;
    }
  });
});
