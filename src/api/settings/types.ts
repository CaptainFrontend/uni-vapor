/**
 * 设置与上架合规模块契约类型（零依赖叶子类型）
 * 遵循规范：一律使用 type，严禁 interface
 */

export type AppPermissionItem = {
  id: string;
  name: string;
  usage: string;
  statusText: string;
  granted: boolean;
};

export type DataCollectionItem = {
  id: string;
  field: string;
  purpose: string;
  scene: string;
  required: boolean;
};

export type ThirdPartySdkItem = {
  id: string;
  name: string;
  company: string;
  purpose: string;
  collectedData: string;
  policyUrl: string;
};

export type AboutAppInfo = {
  appName: string;
  version: string;
  buildNumber: string;
  companyName: string;
  icpNumber: string;
  supportEmail: string;
  supportPhone: string;
};

export type PrivacySettingsState = {
  personalizedRecommend: boolean;
  diagnosticUpload: boolean;
};

export type AppVersionInfo = {
  latestVersion: string;
  minSupportedVersion: string;
  forceUpdate: boolean;
  changelog: string;
  downloadUrl: string;
};

export type NotificationSettingsState = {
  systemEnabled: boolean;
  businessEnabled: boolean;
  marketingEnabled: boolean;
  quietModeEnabled: boolean;
};
