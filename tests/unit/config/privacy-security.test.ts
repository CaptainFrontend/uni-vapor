import { afterEach, describe, expect, it } from 'vitest';
import { isWebviewUrlAllowed, privacyConfig } from '@/src/config/privacy/privacy.ts';

describe('isWebviewUrlAllowed', () => {
  const originalWhitelist = [...privacyConfig.webviewWhitelist];

  afterEach(() => {
    privacyConfig.webviewWhitelist = [...originalWhitelist];
  });

  it('拒绝空字符串与危险协议', () => {
    expect(isWebviewUrlAllowed('')).toBe(false);
    expect(isWebviewUrlAllowed('   ')).toBe(false);
    expect(isWebviewUrlAllowed('javascript:alert(1)')).toBe(false);
    expect(isWebviewUrlAllowed('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isWebviewUrlAllowed('file:///etc/passwd')).toBe(false);
    expect(isWebviewUrlAllowed('ftp://example.com/a')).toBe(false);
  });

  it('白名单留空时允许合法 http / https 链接', () => {
    privacyConfig.webviewWhitelist = [];
    expect(isWebviewUrlAllowed('https://example.com')).toBe(true);
    expect(isWebviewUrlAllowed('http://example.com/path?a=1#hash')).toBe(true);
    expect(isWebviewUrlAllowed('HTTPS://EXAMPLE.COM/docs')).toBe(true);
  });

  it('配置白名单后严格校验精确域名与子域名，拒绝伪造前缀域名', () => {
    privacyConfig.webviewWhitelist = ['example.com', 'docs.corp.cn'];

    expect(isWebviewUrlAllowed('https://example.com/privacy')).toBe(true);
    expect(isWebviewUrlAllowed('https://m.example.com:8443/terms?v=1')).toBe(true);
    expect(isWebviewUrlAllowed('https://docs.corp.cn/guide')).toBe(true);

    expect(isWebviewUrlAllowed('https://badexample.com')).toBe(false);
    expect(isWebviewUrlAllowed('https://evil.com/example.com')).toBe(false);
    expect(isWebviewUrlAllowed('https://corp.cn')).toBe(false);
  });
});
