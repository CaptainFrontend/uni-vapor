/**
 * 意见反馈模块契约类型（零依赖叶子类型）
 * 遵循规范：一律使用 type，严禁 interface
 */

export type FeedbackCategory = {
  id: string;
  label: string;
};

export type FeedbackSubmitQuery = {
  categoryId: string;
  content: string;
  contact: string;
};

export type FeedbackSubmitResult = {
  ticketNo: string;
  submittedAt: string;
};
