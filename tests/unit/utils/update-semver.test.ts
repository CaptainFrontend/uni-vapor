import { describe, expect, it } from 'vitest';
import { compareSemver } from '@/src/utils/update/index.ts';

describe('compareSemver', () => {
  it('正确比较相等与带 v 前缀的版本号', () => {
    expect(compareSemver('4.0.0', '4.0.0')).toBe(0);
    expect(compareSemver('v4.0.0', '4.0.0')).toBe(0);
    expect(compareSemver('V4.1.0', 'v4.1.0')).toBe(0);
  });

  it('正确比较主版本、次版本与修订版本高低', () => {
    expect(compareSemver('3.9.9', '4.0.0')).toBe(-1);
    expect(compareSemver('4.0.0', '4.1.0')).toBe(-1);
    expect(compareSemver('4.0.1', '4.0.2')).toBe(-1);
    expect(compareSemver('4.2.0', '4.1.9')).toBe(1);
    expect(compareSemver('5.0.0', '4.9.9')).toBe(1);
  });

  it('正确处理不等长与包含非法片段的版本号', () => {
    expect(compareSemver('4.0', '4.0.0')).toBe(0);
    expect(compareSemver('4.0', '4.0.1')).toBe(-1);
    expect(compareSemver('4.1', '4.0.9')).toBe(1);
    expect(compareSemver('4.0.abc', '4.0.0')).toBe(0);
  });
});
