# 上线级分包与页面蓝图指南

本文档记录 `uni-app-vapor` 作为**通用企业级 App 启动模板**在全端上线合规（iOS / Android / 鸿蒙 + 微信小程序）视角下的分包架构、接口层映射、单一真源配置与上线前自检清单。

---

## 一、主包与分包架构总览

### 1. 主包（`src/pages/`）
- **`src/pages/index/index`（首页 / 工作台）**：集中承接模板演示信息、Light / Dark 主题调试切换、Pinia `userStore` 实时状态快照，以及 P0 / P1 / P2 上线模板分包页面快捷总览入口。
- **`src/pages/me/me`（我的）**：已重构为**标准上线 App 结构**：
  1. 顶部用户信息卡片（已登录跳 `profile`，未登录跳 `login`）
  2. 4 列常用快捷宫格（消息中心、收藏历史、全局搜索、帮助中心）
  3. 账号与服务菜单分组（个人资料、账号与安全、意见反馈）
  4. 系统与合规菜单分组（系统设置、隐私与权限、信息与第三方清单、关于我们）
  5. 底部退出登录按钮（仅已登录态展示）
- 其余演示 Tab：`function`、`ai`、`basic`。

### 2. 业务分包（4 个核心生产分包，共 19 个页面）

#### `src/sub/auth` — 认证与账号安全
| 页面 | 路径 | 阶段 | 接口层 |
| :--- | :--- | :---: | :--- |
| 登录页 | `/src/sub/auth/login` | 已有 | `src/api/auth/auth.ts` |
| 注册页 | `/src/sub/auth/register` | P0 | `sendSmsCodeApi` / `registerApi` |
| 重置密码 | `/src/sub/auth/reset-password` | P0 | `sendSmsCodeApi` / `resetPasswordApi` |
| 绑定/换绑手机 | `/src/sub/auth/bind-phone` | P0 | `sendSmsCodeApi` / `bindPhoneApi` |
| 账号与安全 | `/src/sub/auth/security` | P0 | `fetchSecurityInfoApi` |
| 注销账号 | `/src/sub/auth/delete-account` | P0 | `deleteAccountApi` |

#### `src/sub/settings` — 设置与上架合规
| 页面 | 路径 | 阶段 | 接口层 |
| :--- | :--- | :---: | :--- |
| 设置首页 | `/src/sub/settings/index` | P0 | 联动 store 与路由 |
| 协议与隐私详情 | `/src/sub/settings/privacy` | P0 | 支持 `?type=privacy\|terms\|children` |
| 隐私与权限管理 | `/src/sub/settings/privacy-settings` | P0 | `fetchPermissionListApi` / `fetchPrivacySettingsApi` / `updatePrivacySettingsApi` |
| 信息收集与第三方清单 | `/src/sub/settings/data-list` | P0 | `fetchDataCollectionListApi` / `fetchThirdPartySdkListApi` |
| 关于我们 | `/src/sub/settings/about` | P0 | `fetchAboutInfoApi` + `checkAppUpdate` |
| 通用设置 | `/src/sub/settings/general` | P1 | 联动 `themeStore` / `i18nStore` / `fontStore` |

#### `src/sub/user` — 用户资产与互动
| 页面 | 路径 | 阶段 | 接口层 |
| :--- | :--- | :---: | :--- |
| 个人资料 | `/src/sub/user/profile` | P1 | `fetchUserProfileApi` / `updateUserProfileApi` |
| 消息中心 | `/src/sub/user/messages` | P1 | `fetchMessagesApi` / `markMessageReadApi` / `markAllMessagesReadApi` |
| 收藏与历史 | `/src/sub/user/favorites` | P2 | `fetchFavoritesApi` / `removeFavoriteApi` / `clearFavoritesApi` |

#### `src/sub/common` — 通用工具与服务
| 页面 | 路径 | 阶段 | 接口层 |
| :--- | :--- | :---: | :--- |
| 意见反馈 | `/src/sub/common/feedback` | P0 | `fetchFeedbackCategoriesApi` / `submitFeedbackApi` |
| 全局搜索 | `/src/sub/common/search` | P1 | `fetchHotKeywordsApi` / `fetchSearchHistoryApi` / `searchGlobalApi` |
| 帮助中心 | `/src/sub/common/help` | P1 | `fetchFaqListApi` |
| 通用结果页 | `/src/sub/common/result` | P1 | 参数驱动 `?status=success\|error\|warning` |
| 网络异常页 | `/src/sub/common/network-error` | P2 | 参数驱动 `?mode=network\|maintenance` |

> 保留原有 `src/sub/privacy`、`src/sub/webview`、`src/sub/examples` 不动，保持 100% 向后兼容。

---

## 二、核心配置与安全闭环

### 1. 合规信息单一真源：`src/config/privacy/privacy.ts`
上架前只需在此文件一处填写即可驱动「隐私政策」「关于我们」与「WebView 安全校验」：
- `companyName`：开发者 / 主体名称
- `icpNumber`：ICP 备案号
- `supportEmail` / `supportPhone`：客服联系方式
- `userAgreementUrl` / `privacyPolicyUrl`：线上完整协议链接
- `policyVersion`：协议版本号（变更时递增触发老用户再确认）
- `webviewWhitelist`：可选域名白名单（留空时仅放行合法 `http/https`；填入后严格校验精确域名或子域名匹配）

### 2. WebView 协议与白名单校验
- `src/sub/webview/webview.uvue` 在加载 `?url=` 前调用 `isWebviewUrlAllowed(candidate)`。
- 强拦截 `javascript:` / `data:` / `file:` 等危险协议；校验不通过时拒绝渲染 `<web-view>` 并显示安全拦截空状态。

### 3. 撤回隐私政策同意真联动
- `src/sub/settings/privacy-settings.uvue` 确认撤回后依次执行：`clearPrivacyAgreed()` → `tokenStore.clearToken()` → `userStore.clearUserInfo()` → `router.relaunch(PRIVACY_PAGE)`。

### 4. 跨端版本检查与更新工具：`src/utils/update/index.ts`
- `compareSemver(a, b)`：语义化版本号对比纯函数。
- `checkAppUpdate({ currentVersion, silent })`：
  - 小程序端（`#ifdef MP`）：自动调用 `uni.getUpdateManager()`，引导重启应用。
  - App / H5 端：调用 `fetchAppVersionApi()`，支持普通更新与强制更新弹窗。
- 已接入 `src/sub/settings/about.uvue` 的「检查更新」；如需启动时静默检测，可在 `App.uvue` 按需调用 `checkAppUpdate({ currentVersion: '4.0.0', silent: true })`。

---

## 三、工程配置与分包预加载

- **`preloadRule`**（`pages.config.json`）：进入 `src/pages/me/me` 时静默预下载 `src/sub/settings` 和 `src/sub/user`。
- **`vite.config.ts` 自动扫描规则**：已将 `**/common/**/*.*` 收窄为 `src/pages/**/common/**/*.*` 和 `src/sub/*/common/**/*.*`，避免 `uni-pages` 误排除 `src/sub/common/` 分包（修改后需重启一次 dev 服务生效）。
- **`clean:demo` 边界**：`scripts/clean-demo-pages.mjs` 仅清理 `*Demo` 与 `examples` 目录，`sub/auth`、`sub/user`、`sub/settings`、`sub/common` 作为生产基建永久保留。

---

## 四、正式上架前自检清单

- [ ] 在 `src/config/privacy/privacy.ts` 填写真实主体名称、ICP 备案号、客服方式与线上协议 URL
- [ ] 配置 `webviewWhitelist`（仅允许可信业务域名）
- [ ] 将 `src/api/auth/`、`settings/`、`feedback/`、`user/`、`common/` 中的演示/本地兜底实现替换为真实后端接口
- [ ] 核查登录/注册页协议复选框默认未勾选（已内置）
- [ ] 重启 dev / 执行发行构建后，运行 `pnpm size:check` 复核微信小程序真实发布包体积
- [ ] 执行 `pnpm typecheck && pnpm lint && pnpm lint:style` 确保零错误、零新增警告
