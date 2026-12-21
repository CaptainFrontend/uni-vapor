import { getAppTitle, privacyConfig } from '@/src/config/index.ts';
import type {
  AboutAppInfo,
  AppPermissionItem,
  AppVersionInfo,
  DataCollectionItem,
  NotificationSettingsState,
  PrivacySettingsState,
  ThirdPartySdkItem
} from './types.ts';

export * from './types.ts';

const PRIVACY_SETTINGS_KEY = 'app_privacy_settings';

/**
 * 获取关于我们展示信息
 * 后端就绪时替换为 http.get('/app/about')，签名冻结
 */
export function fetchAboutInfoApi(): Promise<AboutAppInfo> {
  const company = privacyConfig.companyName != '' ? privacyConfig.companyName : getAppTitle();
  return Promise.resolve({
    appName: getAppTitle(),
    version: '4.0.0',
    buildNumber: '20261221',
    companyName: company,
    icpNumber: privacyConfig.icpNumber != '' ? privacyConfig.icpNumber : '待配置（请在 src/config/privacy/privacy.ts 填写）',
    supportEmail: privacyConfig.supportEmail != '' ? privacyConfig.supportEmail : '待配置',
    supportPhone: privacyConfig.supportPhone != '' ? privacyConfig.supportPhone : '待配置'
  } as AboutAppInfo);
}

/**
 * 获取系统权限清单说明
 */
export function fetchPermissionListApi(): Promise<Array<AppPermissionItem>> {
  const list: Array<AppPermissionItem> = [
    {
      id: 'camera',
      name: '相机权限',
      usage: '用于扫码、头像拍摄与问题反馈截图拍摄',
      statusText: '按需申请',
      granted: false
    },
    {
      id: 'album',
      name: '相册权限',
      usage: '用于上传头像、选择问题反馈图片或保存媒体文件',
      statusText: '按需申请',
      granted: false
    },
    {
      id: 'notification',
      name: '通知权限',
      usage: '用于接收系统公告、账号安全提醒与业务消息',
      statusText: '按需申请',
      granted: false
    },
    {
      id: 'location',
      name: '位置权限',
      usage: '用于提供基于位置的服务推荐（未开启不影响基础功能）',
      statusText: '未开启',
      granted: false
    }
  ];
  return Promise.resolve(list);
}

/**
 * 获取个人信息收集清单
 */
export function fetchDataCollectionListApi(): Promise<Array<DataCollectionItem>> {
  const list: Array<DataCollectionItem> = [
    {
      id: 'phone',
      field: '手机号码',
      purpose: '账号注册、登录认证、安全验证与找回密码',
      scene: '登录 / 注册 / 绑定手机',
      required: true
    },
    {
      id: 'profile',
      field: '昵称与头像',
      purpose: '个人中心展示与基础社交识别',
      scene: '个人资料设置',
      required: false
    },
    {
      id: 'device',
      field: '设备型号与系统版本',
      purpose: '基础兼容性适配与异常崩溃排查',
      scene: '应用启动 / 故障诊断',
      required: true
    },
    {
      id: 'feedback_media',
      field: '反馈描述与截图',
      purpose: '定位并回复用户提交的问题反馈',
      scene: '意见反馈',
      required: false
    }
  ];
  return Promise.resolve(list);
}

/**
 * 获取第三方 SDK 共享清单
 */
export function fetchThirdPartySdkListApi(): Promise<Array<ThirdPartySdkItem>> {
  const list: Array<ThirdPartySdkItem> = [
    {
      id: 'dcloud_runtime',
      name: 'uni-app X 基础运行框架',
      company: '数字天堂（北京）网络技术有限公司',
      purpose: '提供跨端页面渲染与基础设备 API 能力',
      collectedData: '设备型号、操作系统版本、网络状态',
      policyUrl: 'https://dcloud.io/license/uniapp.html'
    },
    {
      id: 'wechat_sdk',
      name: '微信开放平台 SDK（按需启用）',
      company: '深圳市腾讯计算机系统有限公司',
      purpose: '支持微信授权登录、分享与小程序关联能力',
      collectedData: '设备标识、应用包名',
      policyUrl: 'https://weixin.qq.com/cgi-bin/readtemplate?lang=zh_CN&t=weixin_agreement&s=privacy'
    }
  ];
  return Promise.resolve(list);
}

/**
 * 读取本地隐私偏好开关
 */
export function fetchPrivacySettingsApi(): Promise<PrivacySettingsState> {
  try {
    const raw = uni.getStorageSync(PRIVACY_SETTINGS_KEY) as string;
    if (raw != null && raw != '') {
      const parsed = JSON.parse(raw) as PrivacySettingsState;
      return Promise.resolve({
        personalizedRecommend: parsed.personalizedRecommend == true,
        diagnosticUpload: parsed.diagnosticUpload == true
      } as PrivacySettingsState);
    }
  }
  catch {
    // 忽略读取异常并回退默认值
  }
  return Promise.resolve({
    personalizedRecommend: true,
    diagnosticUpload: false
  } as PrivacySettingsState);
}

/**
 * 更新本地隐私偏好开关
 */
export function updatePrivacySettingsApi(next: PrivacySettingsState): Promise<PrivacySettingsState> {
  try {
    uni.setStorageSync(PRIVACY_SETTINGS_KEY, JSON.stringify(next));
  }
  catch {
    // 忽略写入异常
  }
  return Promise.resolve(next);
}

/**
 * 获取应用最新版本信息
 * 后端就绪时替换为 http.get('/app/version')，签名冻结
 */
export function fetchAppVersionApi(): Promise<AppVersionInfo> {
  return Promise.resolve({
    latestVersion: '4.0.0',
    minSupportedVersion: '4.0.0',
    forceUpdate: false,
    changelog: '当前已是最新版本',
    downloadUrl: ''
  } as AppVersionInfo);
}

const NOTIFICATION_SETTINGS_KEY = 'app_notification_settings';

/**
 * 读取消息通知偏好设置
 */
export function fetchNotificationSettingsApi(): Promise<NotificationSettingsState> {
  try {
    const raw = uni.getStorageSync(NOTIFICATION_SETTINGS_KEY) as string;
    if (raw != null && raw != '') {
      const parsed = JSON.parse(raw) as NotificationSettingsState;
      return Promise.resolve({
        systemEnabled: parsed.systemEnabled == true,
        businessEnabled: parsed.businessEnabled == true,
        marketingEnabled: parsed.marketingEnabled == true,
        quietModeEnabled: parsed.quietModeEnabled == true
      } as NotificationSettingsState);
    }
  }
  catch {
    // 忽略异常
  }
  return Promise.resolve({
    systemEnabled: true,
    businessEnabled: true,
    marketingEnabled: false,
    quietModeEnabled: false
  } as NotificationSettingsState);
}

/**
 * 更新消息通知偏好设置
 */
export function updateNotificationSettingsApi(next: NotificationSettingsState): Promise<NotificationSettingsState> {
  try {
    uni.setStorageSync(NOTIFICATION_SETTINGS_KEY, JSON.stringify(next));
  }
  catch {
    // 忽略异常
  }
  return Promise.resolve(next);
}
