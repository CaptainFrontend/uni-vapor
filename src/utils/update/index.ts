/**
 * 跨端应用版本检查与更新工具
 *
 * - 小程序端：使用 uni.getUpdateManager() 检测新版本并引导重启
 * - App / H5 端：调用 fetchAppVersionApi() 对比语义化版本号，支持普通更新与强制更新弹窗
 */
import { fetchAppVersionApi } from '@/src/api/settings/settings.ts';
import type { AppVersionInfo } from '@/src/api/settings/types.ts';
import { useToast } from '@/src/components/index.ts';

export type CheckAppUpdateOptions = {
  /** 当前应用版本号，如 '4.0.0' */
  currentVersion: string;
  /** 静默模式：为 true 时已是最新版本不弹 toast */
  silent?: boolean;
};

/**
 * 语义化版本号对比：
 * 返回 -1 表示 a < b（有新版本），0 表示相等，1 表示 a > b
 */
export function compareSemver(a: string, b: string): number {
  const cleanA = a.trim().replace(/^v/i, '').split('.');
  const cleanB = b.trim().replace(/^v/i, '').split('.');
  const maxLen = Math.max(cleanA.length, cleanB.length);
  for (let i = 0; i < maxLen; i++) {
    const numA = Number(cleanA[i] ?? '0');
    const numB = Number(cleanB[i] ?? '0');
    const safeA = Number.isNaN(numA) ? 0 : numA;
    const safeB = Number.isNaN(numB) ? 0 : numB;
    if (safeA < safeB) {
      return -1;
    }
    if (safeA > safeB) {
      return 1;
    }
  }
  return 0;
}

function showUpdateModal(info: AppVersionInfo): void {
  const isForce = info.forceUpdate;
  uni.showModal({
    title: `发现新版本 v${info.latestVersion}`,
    content: info.changelog != '' ? info.changelog : '优化了体验与稳定性，建议立即更新。',
    showCancel: !isForce,
    cancelText: '稍后再说',
    confirmText: '立即更新',
    success: (res) => {
      if (!res.confirm) {
        return;
      }
      if (info.downloadUrl == '') {
        useToast().info('请在 fetchAppVersionApi 中配置真实下载或商店链接');
        return;
      }
      // #ifdef APP
      plus.runtime.openURL(info.downloadUrl);
      // #endif
      // #ifdef H5
      uni.setClipboardData({
        data: info.downloadUrl,
        success: () => {
          useToast().success('已复制下载链接');
        }
      });
      // #endif
    }
  });
}

/**
 * 执行跨端版本检查
 */
export function checkAppUpdate(options: CheckAppUpdateOptions): Promise<boolean> {
  const silent = options.silent == true;
  const toast = useToast();

  // #ifdef MP
  if (typeof uni.getUpdateManager == 'function') {
    const updateManager = uni.getUpdateManager();
    updateManager.onCheckForUpdate((res) => {
      if (!res.hasUpdate && !silent) {
        toast.info('当前已是最新版本');
      }
    });
    updateManager.onUpdateReady(() => {
      uni.showModal({
        title: '更新提示',
        content: '新版本已准备好，是否立即重启应用？',
        cancelText: '稍后',
        confirmText: '立即重启',
        success: (res) => {
          if (res.confirm) {
            updateManager.applyUpdate();
          }
        }
      });
    });
    updateManager.onUpdateFailed(() => {
      if (!silent) {
        toast.error('新版本下载失败，请稍后重试');
      }
    });
    return Promise.resolve(true);
  }
  // #endif

  return fetchAppVersionApi().then((info: AppVersionInfo): boolean => {
    const hasNew = compareSemver(options.currentVersion, info.latestVersion) < 0;
    const mustUpdate = info.forceUpdate || compareSemver(options.currentVersion, info.minSupportedVersion) < 0;
    if (hasNew || mustUpdate) {
      showUpdateModal({
        latestVersion: info.latestVersion,
        minSupportedVersion: info.minSupportedVersion,
        forceUpdate: mustUpdate,
        changelog: info.changelog,
        downloadUrl: info.downloadUrl
      });
      return true;
    }
    if (!silent) {
      toast.info('当前已是最新版本');
    }
    return false;
  }, (_err: any): boolean => {
    if (!silent) {
      toast.error('检查更新失败，请稍后重试');
    }
    return false;
  });
}
