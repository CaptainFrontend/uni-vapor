import { getUseMock } from '@/src/config/env/env.ts';
import { http } from '@/src/http/instances/default.ts';
import type { HttpRequestConfig } from '@/uni_modules/request-bestX/index.uts';
import type {
  AccountSecurityInfo,
  AuthUserInfo,
  BindPhoneQuery,
  DeleteAccountQuery,
  LoginDeviceItem,
  LoginQuery,
  LoginResult,
  RefreshTokenQuery,
  RefreshTokenResult,
  RegisterQuery,
  ResetPasswordQuery,
  SendCodeQuery,
  ThirdPartyAccountItem
} from './types.ts';

// 导出零依赖契约类型（保持 100% 向后兼容）
export * from './types.ts';
// ==========================================
// 2. 本地模拟数据集
// ==========================================

const MOCK_USER_INFO: AuthUserInfo = {
  userId: 1001,
  username: 'UNIX',
  nickname: 'UNIX 开发者',
  avatar: '/static/logo.png',
  permissions: ['report:read', 'report:edit']
};

const MOCK_LOGIN_RESULT: LoginResult = {
  token: 'mock-token-UNIX-123456',
  expiresIn: 7200,
  refreshToken: 'mock-refresh-UNIX-654321',
  refreshExpiresIn: 604800,
  userInfo: MOCK_USER_INFO
};

// ==========================================
// 3. API 接口函数
// ==========================================

/**
 * 用户登录接口
 * - 显式开启 Mock 模式（VITE_USE_MOCK=true）时：发起网络请求并由根目录 mock/ 拦截，离线时平滑回退本地 Mock 数据；
 * - 正常生产/联调模式下（VITE_USE_MOCK!=true）：严格透传后端响应与错误，禁止静默假登录成功。
 * @param params 登录表单（username / password，两者都不可为空）；
 *               该请求带 `extra.ignoreAuth`，**不注入 token、401 也不会触发刷新**
 */
export function loginApi(params: LoginQuery): Promise<LoginResult> {
  return http.post<UTSJSONObject>('/auth/login', params, {
    extra: {
      ignoreAuth: true
    } as UTSJSONObject
  } as HttpRequestConfig).then((data: UTSJSONObject): LoginResult => {
    const rawUser = data.get('userInfo') as UTSJSONObject | null;
    // ⚠️ 必须写 `getArray<string>(...)`：UTS 无法从默认值反推元素类型，省略泛型实参会被
    // Kotlin 编译拒绝（`推断类型是 UTSArray<*>`，预期 `UTSArray<String>?`，实测于 app-android）。
    // 代价：TS 侧 UTSJSONObject 是纯索引签名声明（见 src/types/uni.d.ts），其 getArray 为 any，
    // 对 any 传类型实参报 TS2347 —— 故用 @ts-expect-error 抑制；UTS 编译不受影响。
    // @ts-expect-error UTS 编译要求显式泛型实参；TS 侧 getArray 为 any 会报 TS2347
    const rawPermissions = rawUser?.getArray<string>('permissions', [] as Array<string>) ?? ([] as Array<string>);
    const token = data.getString('token') ?? '';
    const refreshToken = data.getString('refreshToken') ?? '';

    if (!getUseMock() && token == '') {
      throw new Error('登录响应缺少有效 token');
    }

    return {
      token: token != '' ? token : `mock-token-${Date.now()}`,
      expiresIn: data.getNumber('expiresIn') ?? 7200,
      refreshToken: refreshToken != '' ? refreshToken : (getUseMock() ? `mock-refresh-${Date.now()}` : ''),
      refreshExpiresIn: data.getNumber('refreshExpiresIn') ?? 604800,
      userInfo: {
        userId: rawUser?.getNumber('userId') ?? 1001,
        username: rawUser?.getString('username') ?? params.username,
        nickname: rawUser?.getString('nickname') ?? params.username,
        avatar: rawUser?.getString('avatar') ?? '/static/logo.png',
        permissions: rawPermissions.length > 0 ? rawPermissions : (getUseMock() ? MOCK_USER_INFO.permissions : ([] as Array<string>))
      } as AuthUserInfo
    } as LoginResult;
  }, (err: any): Promise<LoginResult> => {
    if (!getUseMock()) {
      return Promise.reject(err);
    }
    const fallback: LoginResult = {
      token: MOCK_LOGIN_RESULT.token,
      expiresIn: MOCK_LOGIN_RESULT.expiresIn,
      refreshToken: MOCK_LOGIN_RESULT.refreshToken,
      refreshExpiresIn: MOCK_LOGIN_RESULT.refreshExpiresIn,
      userInfo: {
        userId: MOCK_USER_INFO.userId,
        username: params.username.length > 0 ? params.username : MOCK_USER_INFO.username,
        nickname: params.username == 'admin' ? '超级管理员' : MOCK_USER_INFO.nickname,
        avatar: MOCK_USER_INFO.avatar,
        permissions: MOCK_USER_INFO.permissions
      } as AuthUserInfo
    };
    return Promise.resolve(fallback);
  });
}

/**
 * 获取当前登录用户信息
 *
 * 该接口用于登录后 / 启动时的静默刷新：失败返回 null，调用方保留本地缓存，
 * 绝不能用本地 Mock 权限覆盖用户已缓存的真实权限；接口未返回 permissions 时按空权限处理。
 */
export function fetchUserInfoApi(): Promise<AuthUserInfo | null> {
  return http.get<UTSJSONObject>('/userInfo', {
    extra: {
      toast: false
    } as UTSJSONObject
  } as HttpRequestConfig).then((data: UTSJSONObject): AuthUserInfo => {
    // ⚠️ 同上：必须写 `getArray<string>(...)`（UTS 要求显式泛型实参，TS 侧靠 @ts-expect-error 抑制 TS2347）
    // @ts-expect-error UTS 编译要求显式泛型实参；TS 侧 getArray 为 any 会报 TS2347
    const rawPermissions = data.getArray<string>('permissions', [] as Array<string>) ?? ([] as Array<string>);
    return {
      userId: data.getNumber('userId') ?? 1001,
      username: data.getString('username') ?? 'admin',
      nickname: data.getString('nickname') ?? 'UNIX 极客开发者',
      avatar: data.getString('avatar') ?? '/static/logo.png',
      permissions: rawPermissions
    } as AuthUserInfo;
  }, (_err: any): AuthUserInfo | null => {
    return null;
  });
}

/**
 * 刷新 accessToken
 *
 * ⚠️ extra.skipRefresh 必须保留：该标记让 request.uts 的拦截器在本次请求 401 时
 * 直接失败、不再触发刷新，否则刷新接口自身 401 会形成无限递归。
 * @param params 刷新凭证，只需 `refreshToken`（一般取自 tokenStore 里持久化的那一份）
 */
export function refreshAccessTokenApi(params: RefreshTokenQuery): Promise<RefreshTokenResult> {
  return http.post<UTSJSONObject>('/auth/refresh', params, {
    extra: {
      skipRefresh: true,
      ignoreAuth: true,
      toast: false
    } as UTSJSONObject
  } as HttpRequestConfig).then((data: UTSJSONObject): RefreshTokenResult => {
    return {
      accessToken: data.getString('accessToken') ?? data.getString('token') ?? '',
      accessExpiresIn: data.getNumber('accessExpiresIn') ?? 7200,
      refreshToken: data.getString('refreshToken') ?? params.refreshToken,
      refreshExpiresIn: data.getNumber('refreshExpiresIn') ?? 604800
    } as RefreshTokenResult;
  }, (err: any): Promise<RefreshTokenResult> => {
    if (!getUseMock()) {
      return Promise.reject(err);
    }
    const fallback: RefreshTokenResult = {
      accessToken: `mock-token-refreshed-${Date.now()}`,
      accessExpiresIn: 7200,
      refreshToken: params.refreshToken,
      refreshExpiresIn: 604800
    };
    return Promise.resolve(fallback);
  });
}

/**
 * 退出登录接口
 */
export function logoutApi(): Promise<boolean> {
  return http.post<any>('/auth/logout').then((_data: any): boolean => {
    return true;
  }, (_err: any): boolean => {
    return true;
  });
}

/**
 * 发送短信验证码
 * 后端就绪时替换为 http.post('/auth/sms/send', params)，签名冻结
 */
export function sendSmsCodeApi(params: SendCodeQuery): Promise<boolean> {
  if (params.phone.trim().length != 11) {
    return Promise.reject(new Error('请输入 11 位有效手机号'));
  }
  return Promise.resolve(true);
}

/**
 * 手机号注册接口
 */
export function registerApi(params: RegisterQuery): Promise<boolean> {
  if (params.phone.trim().length != 11) {
    return Promise.reject(new Error('请输入 11 位有效手机号'));
  }
  if (params.code.trim().length < 4) {
    return Promise.reject(new Error('请输入有效验证码'));
  }
  if (params.password.trim().length < 6) {
    return Promise.reject(new Error('密码长度不能少于 6 位'));
  }
  return Promise.resolve(true);
}

/**
 * 找回 / 重置密码接口
 */
export function resetPasswordApi(params: ResetPasswordQuery): Promise<boolean> {
  if (params.phone.trim().length != 11) {
    return Promise.reject(new Error('请输入 11 位有效手机号'));
  }
  if (params.code.trim().length < 4) {
    return Promise.reject(new Error('请输入有效验证码'));
  }
  if (params.newPassword.trim().length < 6) {
    return Promise.reject(new Error('新密码长度不能少于 6 位'));
  }
  return Promise.resolve(true);
}

/**
 * 绑定 / 换绑手机号接口
 */
export function bindPhoneApi(params: BindPhoneQuery): Promise<boolean> {
  if (params.phone.trim().length != 11) {
    return Promise.reject(new Error('请输入 11 位有效手机号'));
  }
  if (params.code.trim().length < 4) {
    return Promise.reject(new Error('请输入有效验证码'));
  }
  return Promise.resolve(true);
}

/**
 * 获取账号安全状态
 */
export function fetchSecurityInfoApi(): Promise<AccountSecurityInfo> {
  return Promise.resolve({
    boundPhone: '138****0000',
    hasPassword: true,
    wechatBound: true,
    appleBound: false,
    activeDeviceCount: 1
  } as AccountSecurityInfo);
}

/**
 * 注销账号接口
 */
export function deleteAccountApi(params: DeleteAccountQuery): Promise<boolean> {
  if (!params.confirmed) {
    return Promise.reject(new Error('请先确认注销风险告知'));
  }
  return Promise.resolve(true);
}

/**
 * 获取登录设备列表
 * 后端就绪时替换为 http.get('/auth/devices')，签名冻结
 */
export function fetchLoginDevicesApi(): Promise<Array<LoginDeviceItem>> {
  const list: Array<LoginDeviceItem> = [
    {
      id: 'dev-current',
      deviceName: '当前使用设备',
      platform: 'App / H5 / 小程序',
      lastActiveAt: '刚刚活跃',
      location: '本地会话',
      isCurrent: true
    },
    {
      id: 'dev-other-1',
      deviceName: '办公电脑浏览器',
      platform: 'Web Chrome',
      lastActiveAt: '昨天 19:20',
      location: '常用地点',
      isCurrent: false
    }
  ];
  return Promise.resolve(list);
}

/**
 * 下线指定登录设备
 */
export function revokeDeviceApi(_deviceId: string): Promise<boolean> {
  return Promise.resolve(true);
}

/**
 * 获取第三方账号绑定状态
 */
export function fetchThirdPartyAccountsApi(): Promise<Array<ThirdPartyAccountItem>> {
  const list: Array<ThirdPartyAccountItem> = [
    {
      provider: 'wechat',
      label: '微信账号',
      bound: true,
      accountMask: '微信用户***'
    },
    {
      provider: 'apple',
      label: 'Apple 账号',
      bound: false,
      accountMask: ''
    }
  ];
  return Promise.resolve(list);
}

/**
 * 切换第三方账号绑定状态
 */
export function toggleThirdPartyBindApi(_provider: 'wechat' | 'apple', nextBound: boolean): Promise<boolean> {
  return Promise.resolve(nextBound);
}
