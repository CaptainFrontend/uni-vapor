import type { FaqItem, SearchResultItem } from './types.ts';

export * from './types.ts';

const SEARCH_HISTORY_KEY = 'app_search_history';

const SEARCH_INDEX: Array<SearchResultItem> = [
  {
    id: 's-1',
    title: '账号与安全',
    desc: '绑定手机号、修改密码、设备管理与注销账号',
    category: '设置',
    path: '/src/sub/auth/security'
  },
  {
    id: 's-2',
    title: '隐私与权限管理',
    desc: '管理系统权限说明、个性化推荐与匿名诊断开关',
    category: '合规',
    path: '/src/sub/settings/privacy-settings'
  },
  {
    id: 's-3',
    title: '个人信息收集与第三方清单',
    desc: '查看应用收集字段及第三方 SDK 共享说明',
    category: '合规',
    path: '/src/sub/settings/data-list'
  },
  {
    id: 's-4',
    title: '通用设置',
    desc: '外观主题、多语言、字号大小及清除本地缓存',
    category: '设置',
    path: '/src/sub/settings/general'
  },
  {
    id: 's-5',
    title: '意见反馈',
    desc: '提交功能异常、体验建议与隐私合规问题',
    category: '服务',
    path: '/src/sub/common/feedback'
  },
  {
    id: 's-6',
    title: '帮助中心',
    desc: '常见问题解答与客服支持入口',
    category: '服务',
    path: '/src/sub/common/help'
  },
  {
    id: 's-7',
    title: '个人资料',
    desc: '编辑昵称、头像、性别与个人简介',
    category: '账号',
    path: '/src/sub/user/profile'
  },
  {
    id: 's-8',
    title: '消息中心',
    desc: '查看系统通知与业务提醒消息',
    category: '账号',
    path: '/src/sub/user/messages'
  }
];

/**
 * 获取热搜关键词
 * 后端就绪时替换为 http.get('/search/hot')，签名冻结
 */
export function fetchHotKeywordsApi(): Promise<Array<string>> {
  return Promise.resolve(['账号安全', '隐私权限', '意见反馈', '主题', '注销', '帮助']);
}

/**
 * 读取本地搜索历史
 */
export function fetchSearchHistoryApi(): Array<string> {
  try {
    const raw = uni.getStorageSync(SEARCH_HISTORY_KEY) as string;
    if (raw != null && raw != '') {
      return JSON.parse(raw) as Array<string>;
    }
  }
  catch {
    // 忽略异常
  }
  return [];
}

/**
 * 保存搜索关键词到本地历史（最多保留 10 条）
 */
export function saveSearchHistoryApi(keyword: string): Array<string> {
  const trimmed = keyword.trim();
  const current = fetchSearchHistoryApi();
  if (trimmed == '') {
    return current;
  }
  const filtered = current.filter((item: string): boolean => item != trimmed);
  const next = [trimmed, ...filtered].slice(0, 10);
  try {
    uni.setStorageSync(SEARCH_HISTORY_KEY, JSON.stringify(next));
  }
  catch {
    // 忽略异常
  }
  return next;
}

/**
 * 清空搜索历史
 */
export function clearSearchHistoryApi(): void {
  try {
    uni.removeStorageSync(SEARCH_HISTORY_KEY);
  }
  catch {
    // 忽略异常
  }
}

/**
 * 执行关键词搜索
 * 后端就绪时替换为 http.get('/search', { keyword })，签名冻结
 */
export function searchGlobalApi(keyword: string): Promise<Array<SearchResultItem>> {
  const q = keyword.trim().toLowerCase();
  if (q == '') {
    return Promise.resolve([]);
  }
  const results = SEARCH_INDEX.filter((item: SearchResultItem): boolean => {
    return item.title.toLowerCase().includes(q)
      || item.desc.toLowerCase().includes(q)
      || item.category.toLowerCase().includes(q);
  });
  return Promise.resolve(results);
}

/**
 * 获取帮助中心 FAQ 列表
 * 后端就绪时替换为 http.get('/help/faq')，签名冻结
 */
export function fetchFaqListApi(): Promise<Array<FaqItem>> {
  const list: Array<FaqItem> = [
    {
      id: 'faq-1',
      category: '账号',
      question: '如何修改或重置登录密码？',
      answer: '前往「我的 - 账号与安全 - 登录密码」即可验证绑定手机号并重置新密码。未登录时也可在登录页点击「忘记密码？」进入。'
    },
    {
      id: 'faq-2',
      category: '账号',
      question: '如何申请注销账号？',
      answer: '前往「我的 - 账号与安全 - 注销账号」，阅读风险提示并勾选确认后即可提交永久注销申请。'
    },
    {
      id: 'faq-3',
      category: '隐私',
      question: '在哪里查看应用收集了哪些个人信息？',
      answer: '前往「系统设置 - 个人信息收集与第三方清单」，可清晰查看核心必需与按需收集的字段说明及第三方 SDK 政策链接。'
    },
    {
      id: 'faq-4',
      category: '使用',
      question: '如何切换深浅色主题或调整字号？',
      answer: '前往「系统设置 - 通用设置」即可切换浅色/深色外观、界面语言以及全局字体缩放比例。'
    },
    {
      id: 'faq-5',
      category: '服务',
      question: '遇到功能异常如何反馈？',
      answer: '点击下方「去意见反馈」填写问题类型与详细描述，提交后会生成对应工单号便于跟踪处理。'
    }
  ];
  return Promise.resolve(list);
}
