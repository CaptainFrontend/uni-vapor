import type { AppMessageItem, FavoriteItem, UserProfileForm } from './types.ts';

export * from './types.ts';

const USER_PROFILE_KEY = 'app_user_profile_extra';
const MESSAGES_READ_KEY = 'app_messages_read_ids';
const FAVORITES_REMOVED_KEY = 'app_favorites_removed_ids';

const BASE_MESSAGES: Array<AppMessageItem> = [
  {
    id: 'msg-1',
    category: 'system',
    title: '欢迎使用 uni-app-vapor 模板',
    summary: '当前已内置 P0 认证安全、设置合规及 P1 体验闭环骨架，上线前请替换为真实业务接口。',
    createdAt: '今天 09:30',
    read: false
  },
  {
    id: 'msg-2',
    category: 'system',
    title: '隐私政策与权限合规提醒',
    summary: '正式提交应用商店审核前，请确认已在「关于我们」中配置主体信息、备案号及协议链接。',
    createdAt: '昨天 18:10',
    read: false
  },
  {
    id: 'msg-3',
    category: 'business',
    title: '安全登录提醒',
    summary: '你的账号近期已在当前设备完成登录，如非本人操作请前往「账号与安全」修改密码。',
    createdAt: '3 天前',
    read: true
  }
];

function getReadIds(): Array<string> {
  try {
    const raw = uni.getStorageSync(MESSAGES_READ_KEY) as string;
    if (raw != null && raw != '') {
      return JSON.parse(raw) as Array<string>;
    }
  }
  catch {
    // 忽略异常
  }
  return [];
}

function saveReadIds(ids: Array<string>): void {
  try {
    uni.setStorageSync(MESSAGES_READ_KEY, JSON.stringify(ids));
  }
  catch {
    // 忽略异常
  }
}

/**
 * 读取用户扩展资料
 * 后端就绪时替换为 http.get('/user/profile')，签名冻结
 */
export function fetchUserProfileApi(): Promise<UserProfileForm> {
  try {
    const raw = uni.getStorageSync(USER_PROFILE_KEY) as string;
    if (raw != null && raw != '') {
      const parsed = JSON.parse(raw) as UserProfileForm;
      return Promise.resolve({
        nickname: parsed.nickname ?? '',
        gender: parsed.gender ?? 'unknown',
        bio: parsed.bio ?? '',
        avatar: parsed.avatar ?? '/static/logo.png'
      } as UserProfileForm);
    }
  }
  catch {
    // 忽略异常
  }
  return Promise.resolve({
    nickname: 'UNIX 开发者',
    gender: 'unknown',
    bio: '',
    avatar: '/static/logo.png'
  } as UserProfileForm);
}

/**
 * 保存用户资料
 * 后端就绪时替换为 http.put('/user/profile', form)，签名冻结
 */
export function updateUserProfileApi(form: UserProfileForm): Promise<UserProfileForm> {
  if (form.nickname.trim().length == 0) {
    return Promise.reject(new Error('昵称不能为空'));
  }
  const normalized: UserProfileForm = {
    nickname: form.nickname.trim(),
    gender: form.gender,
    bio: form.bio.trim(),
    avatar: form.avatar != '' ? form.avatar : '/static/logo.png'
  };
  try {
    uni.setStorageSync(USER_PROFILE_KEY, JSON.stringify(normalized));
  }
  catch {
    // 忽略异常
  }
  return Promise.resolve(normalized);
}

/**
 * 获取消息列表
 * 后端就绪时替换为 http.get('/user/messages')，签名冻结
 */
export function fetchMessagesApi(): Promise<Array<AppMessageItem>> {
  const readIds = getReadIds();
  const list: Array<AppMessageItem> = BASE_MESSAGES.map((item: AppMessageItem): AppMessageItem => {
    const isRead = item.read || readIds.includes(item.id);
    return {
      id: item.id,
      category: item.category,
      title: item.title,
      summary: item.summary,
      createdAt: item.createdAt,
      read: isRead
    } as AppMessageItem;
  });
  return Promise.resolve(list);
}

/**
 * 标记单条消息已读
 */
export function markMessageReadApi(messageId: string): Promise<boolean> {
  const readIds = getReadIds();
  if (!readIds.includes(messageId)) {
    readIds.push(messageId);
    saveReadIds(readIds);
  }
  return Promise.resolve(true);
}

/**
 * 全部消息标记已读
 */
export function markAllMessagesReadApi(): Promise<boolean> {
  const ids = BASE_MESSAGES.map((item: AppMessageItem): string => item.id);
  saveReadIds(ids);
  return Promise.resolve(true);
}

const BASE_FAVORITES: Array<FavoriteItem> = [
  {
    id: 'fav-1',
    type: 'favorite',
    title: '隐私与权限管理',
    desc: '快速管理相机、相册、通知等系统权限说明与偏好开关',
    updatedAt: '今天 10:15',
    path: '/src/sub/settings/privacy-settings'
  },
  {
    id: 'fav-2',
    type: 'favorite',
    title: '帮助中心 / 常见问题',
    desc: '查看账号、隐私与使用说明常见问题解答',
    updatedAt: '昨天 16:40',
    path: '/src/sub/common/help'
  },
  {
    id: 'his-1',
    type: 'history',
    title: '通用设置',
    desc: '深浅色外观、界面语言与字体缩放设置',
    updatedAt: '刚刚',
    path: '/src/sub/settings/general'
  },
  {
    id: 'his-2',
    type: 'history',
    title: '账号与安全',
    desc: '绑定手机号、重置密码与注销账号入口',
    updatedAt: '2 天前',
    path: '/src/sub/auth/security'
  }
];

function getRemovedFavoriteIds(): Array<string> {
  try {
    const raw = uni.getStorageSync(FAVORITES_REMOVED_KEY) as string;
    if (raw != null && raw != '') {
      return JSON.parse(raw) as Array<string>;
    }
  }
  catch {
    // 忽略异常
  }
  return [];
}

function saveRemovedFavoriteIds(ids: Array<string>): void {
  try {
    uni.setStorageSync(FAVORITES_REMOVED_KEY, JSON.stringify(ids));
  }
  catch {
    // 忽略异常
  }
}

/**
 * 获取收藏与浏览历史列表
 */
export function fetchFavoritesApi(): Promise<Array<FavoriteItem>> {
  const removed = getRemovedFavoriteIds();
  const list = BASE_FAVORITES.filter((item: FavoriteItem): boolean => !removed.includes(item.id));
  return Promise.resolve(list);
}

/**
 * 移除单条收藏或历史记录
 */
export function removeFavoriteApi(id: string): Promise<boolean> {
  const removed = getRemovedFavoriteIds();
  if (!removed.includes(id)) {
    removed.push(id);
    saveRemovedFavoriteIds(removed);
  }
  return Promise.resolve(true);
}

/**
 * 清空指定分类的记录
 */
export function clearFavoritesApi(type: 'favorite' | 'history'): Promise<boolean> {
  const removed = getRemovedFavoriteIds();
  BASE_FAVORITES.forEach((item: FavoriteItem): void => {
    if (item.type == type && !removed.includes(item.id)) {
      removed.push(item.id);
    }
  });
  saveRemovedFavoriteIds(removed);
  return Promise.resolve(true);
}
