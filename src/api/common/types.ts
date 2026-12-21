/**
 * 通用能力模块（搜索、帮助中心）契约类型（零依赖叶子类型）
 * 遵循规范：一律使用 type，严禁 interface
 */

export type SearchResultItem = {
  id: string;
  title: string;
  desc: string;
  category: string;
  path: string;
};

export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};
