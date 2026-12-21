/**
 * 认证与用户信息数据契约（零依赖叶子类型）
 * 遵循规范：一律使用 type，严禁 interface
 */

export type LoginQuery = {
  username: string;
  password: string;
};

export type AuthUserInfo = {
  userId: number;
  username: string;
  nickname: string;
  avatar: string;
  permissions: Array<string>;
};

export type LoginResult = {
  token: string;
  expiresIn: number;
  /** 双 token 模式：用于 401 时静默换取新 accessToken */
  refreshToken: string;
  refreshExpiresIn: number;
  userInfo: AuthUserInfo;
};

export type RefreshTokenQuery = {
  refreshToken: string;
};

export type RefreshTokenResult = {
  accessToken: string;
  accessExpiresIn: number;
  refreshToken: string;
  refreshExpiresIn: number;
};

export type SendCodeQuery = {
  phone: string;
  scene: 'register' | 'reset' | 'bind' | 'delete';
};

export type RegisterQuery = {
  phone: string;
  code: string;
  password: string;
};

export type ResetPasswordQuery = {
  phone: string;
  code: string;
  newPassword: string;
};

export type BindPhoneQuery = {
  phone: string;
  code: string;
};

export type AccountSecurityInfo = {
  boundPhone: string;
  hasPassword: boolean;
  wechatBound: boolean;
  appleBound: boolean;
  activeDeviceCount: number;
};

export type DeleteAccountQuery = {
  reason: string;
  confirmed: boolean;
};

export type LoginDeviceItem = {
  id: string;
  deviceName: string;
  platform: string;
  lastActiveAt: string;
  location: string;
  isCurrent: boolean;
};

export type ThirdPartyAccountItem = {
  provider: 'wechat' | 'apple';
  label: string;
  bound: boolean;
  accountMask: string;
};
