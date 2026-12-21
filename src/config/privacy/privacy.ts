/**
 * 隐私合规配置与授权闸门
 *
 * 1. 静态配置：上架前填写 userAgreementUrl / privacyPolicyUrl / companyName。
 * 2. 运行时授权：hasPrivacyAgreed / setPrivacyAgreed / needsPrivacyReconfirm / runPrivacyGate。
 */

import { getCurrentPath, useRouter } from '@/uni_modules/route-bestX/index.uts';

export type PrivacyConfig = {
  /** 《用户协议》链接 */
  userAgreementUrl: string;
  /** 《隐私政策》链接 */
  privacyPolicyUrl: string;
  /** 协议版本号：内容更新时递增，老用户会被要求重新确认 */
  policyVersion: string;
  /**
   * 公司 / 开发者名称，留空则回退用 getAppTitle()（取自 VITE_APP_TITLE）。
   * 应用名不做独立配置项，避免与项目已有的 env 配置重复。
   */
  companyName: string;
  /** ICP 备案号（上线前填写，留空时「关于我们」页提示待配置） */
  icpNumber: string;
  /** 客服邮箱 */
  supportEmail: string;
  /** 客服电话 */
  supportPhone: string;
  /**
   * WebView 域名白名单（如 ['example.com', 'docs.example.com']）。
   * 留空时默认放行合法 http/https 链接；填入后仅允许精确匹配或其子域名访问。
   */
  webviewWhitelist: Array<string>;
};

export const privacyConfig: PrivacyConfig = {
  // TODO: 换成真实地址，留空时点击会 toast 提示
  userAgreementUrl: '',
  privacyPolicyUrl: '',
  // 协议内容有实质变更时递增（如 '1.0.0' -> '1.0.1'），触发老用户再确认
  policyVersion: '1.0.0',
  companyName: '',
  icpNumber: '',
  supportEmail: '',
  supportPhone: '',
  webviewWhitelist: []
};

const KEY_AGREED = 'privacy_agreed';
const KEY_VERSION = 'privacy_agreed_version';
const AGREED_VALUE = '1';

/** 隐私页路径（首启闸门与再确认共用，用 mode 区分场景） */
export const PRIVACY_PAGE = '/src/sub/privacy/privacy';
/** 再确认场景的 query 标记，对应隐私页 onLoad 里读的 mode 参数 */
export const MODE_RECONFIRM = 'reconfirm';

/** 是否已同意隐私政策（不校验版本） */
export function hasPrivacyAgreed(): boolean {
  const v = uni.getStorageSync(KEY_AGREED);
  return v != null && v == AGREED_VALUE;
}

/** 本地记录的用户已同意的协议版本；无记录返回空串 */
export function getAgreedPrivacyVersion(): string {
  const v = uni.getStorageSync(KEY_VERSION);
  if (v == null || v == '') {
    return '';
  }
  return `${v}`;
}

/** 写入同意状态，并记录当前政策版本 */
export function setPrivacyAgreed(): void {
  uni.setStorageSync(KEY_AGREED, AGREED_VALUE);
  uni.setStorageSync(KEY_VERSION, privacyConfig.policyVersion);
}

/** 清除同意状态（调试及「撤回隐私政策同意」共用） */
export function clearPrivacyAgreed(): void {
  uni.removeStorageSync(KEY_AGREED);
  uni.removeStorageSync(KEY_VERSION);
}

/**
 * 校验 WebView 目标地址安全性：
 * 1. 强校验协议：仅允许 http:// 或 https://（拦截 javascript:/data:/file: 等危险协议）
 * 2. 若 privacyConfig.webviewWhitelist 非空，则严格校验域名精确匹配或子域名匹配
 */
export function isWebviewUrlAllowed(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (trimmed == '') {
    return false;
  }
  const lower = trimmed.toLowerCase();
  const isHttp = lower.startsWith('http://') || lower.startsWith('https://');
  if (!isHttp) {
    return false;
  }
  const whitelist = privacyConfig.webviewWhitelist;
  if (whitelist.length == 0) {
    return true;
  }
  const withoutScheme = lower.replace(/^https?:\/\//, '');
  const hostWithPort = withoutScheme.split('/')[0].split('?')[0].split('#')[0];
  const host = hostWithPort.split(':')[0];
  if (host == '') {
    return false;
  }
  for (let i = 0; i < whitelist.length; i++) {
    const allowed = whitelist[i].trim().toLowerCase();
    if (allowed != '' && (host == allowed || host.endsWith(`.${allowed}`))) {
      return true;
    }
  }
  return false;
}

/**
 * 是否需要因协议版本变更而重新确认。
 *
 * - 未首启同意：返回 false（走首启闸门，不走再确认）
 * - 已同意但无版本记录（老数据）：返回 true，补一次确认
 * - 已同意且版本落后：返回 true
 */
export function needsPrivacyReconfirm(): boolean {
  if (!hasPrivacyAgreed()) {
    return false;
  }
  const local = getAgreedPrivacyVersion();
  if (local == '') {
    return true;
  }
  return local != privacyConfig.policyVersion;
}

/**
 * 冷启动隐私闸门：在 App.onLaunch 中调用，负责跳转与拦截。
 *
 * @returns true 表示已放行（可继续执行后续启动逻辑）；false 表示已跳转隐私页，
 *          调用方应立即 return，终止本次启动流程。
 */
export function runPrivacyGate(): boolean {
  // 已经在隐私页上（如热重载、从隐私页再次触发启动）时不再重复跳转，避免死循环
  if (getCurrentPath() == PRIVACY_PAGE) {
    return false;
  }
  const router = useRouter();
  // 隐私页走 reLaunch：不保留启动栈，用户同意后由隐私页自行进入首页
  if (!hasPrivacyAgreed()) {
    router.relaunch(PRIVACY_PAGE);
    return false;
  }
  if (needsPrivacyReconfirm()) {
    router.relaunch(`${PRIVACY_PAGE}?mode=${MODE_RECONFIRM}`);
    return false;
  }
  return true;
}
