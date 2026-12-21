/**
 * 用户资料与消息中心契约类型（零依赖叶子类型）
 * 遵循规范：一律使用 type，严禁 interface
 */

export type UserProfileForm = {
  nickname: string;
  gender: 'unknown' | 'male' | 'female';
  bio: string;
  avatar: string;
};

export type AppMessageItem = {
  id: string;
  category: 'system' | 'business';
  title: string;
  summary: string;
  createdAt: string;
  read: boolean;
};

export type FavoriteItem = {
  id: string;
  type: 'favorite' | 'history';
  title: string;
  desc: string;
  updatedAt: string;
  path: string;
};
