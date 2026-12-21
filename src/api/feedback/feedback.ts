import type {
  FeedbackCategory,
  FeedbackSubmitQuery,
  FeedbackSubmitResult
} from './types.ts';

export * from './types.ts';

/**
 * 获取意见反馈问题分类列表
 * 后端就绪时替换为 http.get('/feedback/categories')，签名冻结
 */
export function fetchFeedbackCategoriesApi(): Promise<Array<FeedbackCategory>> {
  const list: Array<FeedbackCategory> = [
    { id: 'bug', label: '功能异常' },
    { id: 'ui', label: '体验建议' },
    { id: 'account', label: '账号问题' },
    { id: 'privacy', label: '隐私与合规' },
    { id: 'other', label: '其他问题' }
  ];
  return Promise.resolve(list);
}

/**
 * 提交意见反馈
 * 后端就绪时替换为 http.post('/feedback/submit', params)，签名冻结
 */
export function submitFeedbackApi(params: FeedbackSubmitQuery): Promise<FeedbackSubmitResult> {
  if (params.content.trim().length < 5) {
    return Promise.reject(new Error('请至少输入 5 个字的问题描述'));
  }
  const now = new Date();
  return Promise.resolve({
    ticketNo: `FB${now.getTime()}`,
    submittedAt: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  } as FeedbackSubmitResult);
}
