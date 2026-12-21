## [Unreleased] (2026-12-21)

### Features & Compliance

* **上线级分包与页面体系（P0 / P1 / P2 共 19 页）**：
  * `src/sub/auth/`：补齐 `register`、`reset-password`、`bind-phone`、`security`、`delete-account` 5 个页面，并扩展 `src/api/auth/{types,auth}.ts`。
  * `src/sub/settings/`：新建设置与上架合规分包（`index`、`privacy`、`privacy-settings`、`data-list`、`about`、`general`），新建 `src/api/settings/{types,settings}.ts`。
  * `src/sub/user/`：新建用户资产分包（`profile`、`messages`、`favorites`），新建 `src/api/user/{types,user}.ts`。
  * `src/sub/common/`：新建通用服务分包（`feedback`、`search`、`help`、`result`、`network-error`），新建 `src/api/feedback/` 与 `src/api/common/`。
* **合规与安全硬闭环**：
  * 扩展 `src/config/privacy/privacy.ts` 为单一真源配置（新增 `icpNumber`、`supportEmail`、`supportPhone`、`webviewWhitelist` 与 `isWebviewUrlAllowed()`）。
  * `src/sub/webview/webview.uvue` 接入 `isWebviewUrlAllowed()` 强校验协议与可选域名白名单。
  * `src/sub/settings/privacy-settings.uvue` 的「撤回隐私政策同意」联动 `clearPrivacyAgreed()` + 清空登录态 + 重启跳回 `PRIVACY_PAGE`。
* **跨端版本检查与更新工具**：新增 `src/utils/update/index.ts`（`compareSemver` / `checkAppUpdate`，小程序走 `uni.getUpdateManager()`，App/H5 走 `fetchAppVersionApi()`）并接入 `src/sub/settings/about.uvue`。
* **首页与「我的」页结构重构**：`src/pages/me/me.uvue` 重构为标准上线 App 结构；`src/pages/index/index.uvue` 集中承接外观主题调试、Pinia `userStore` 状态快照及 P0–P2 分包快捷入口总览。
* **路由扫描与预加载优化**：`vite.config.ts` 将 `**/common/**/*.*` 收窄为 `src/pages/**/common/**/*.*` 和 `src/sub/*/common/**/*.*`；`pages.config.json` 新增 `preloadRule`（进入 `me` 预下载 `sub/settings` 与 `sub/user`）。
* **文档沉淀**：新增 `docs/guide/page-blueprint.md` 上线级分包与页面蓝图指南。

### Known Issues & TODO

* **TODO**：重启一次 dev 服务以使 `vite.config.ts` 新 `exclude` 规则生效，自动将 `src/sub/common`（5 页）写回 `pages.json` 与 `pages.config.json`。
* **TODO**：正式发布前在 `src/config/privacy/privacy.ts` 填写主体、ICP 备案号、客服方式、协议 URL 与 `webviewWhitelist`。

---

## [Unreleased] (2026-12-14)

### Features & Refactors

* **主题 Token 单源收敛**：在 `src/AppRoot.uvue` 中将 `src/ui/tokens.ts` 的 `buildThemeCssVars()`（`--ui-bg-page`、`--ui-bg-card`、`--ui-bg-subtle`、`--ui-text-primary`、`--ui-text-secondary`、`--ui-text-muted`、`--ui-border-color`、`--theme-color`）与旧版 `getRootThemeStyle()` 合并注入根容器，全面激活 `DESIGN.md` 语义变量。
* **首页亮/暗主题与 uni-app X 跨端组件改造**：
  * 新增首页共享类型 `src/pages/index/components/types.ts` 与两个局部基础原语 `IndexSectionCard.uvue`、`IndexCodeBlock.uvue`。
  * 改造 `src/pages/index/index.uvue` 及全部 10 个子组件（`IndexHeader`、`RouterDemoSection`、`ToastDemoSection`、`AiSkillSection`、`IdeSection`、`FeatureGrid`、`EngineeringSection`、`ToolLibSection`、`DevWorkflowGuide`、`IndexFooter`）：清零 228 处手写 HTML 标签、统一接入 `--ui-*` 变量、`<wd-button>`、`<wd-tag>`、`<AppText>` 与 `useToast()`，消除卡片嵌套与窄屏挤压风险。
* **多工具独立开发规范补全**：精简 `CLAUDE.md` 为薄入口，新增 `docs/development/{architecture,database,api}.md` 规范入口文档。

* **主题单源与工程门禁优化**：
  * 对齐 `theme.json` 默认主色为 `#37c2bc`（暗色 `#2ba8a2`）并提亮暗色 `tabBarColor` 为 `#94a3b8`，清理 `src/pages/index/index.uvue` `definePage` 中硬编码的浅色导航配置。
  * 移除无用 `devDependencies`（`gh-pages` 等），在 `scripts/doctor.mjs` 中为脚手架预留类型/测试依赖补充白名单，并在 `vitest.config.ts` 中启用 `sass` `modern` API 消除 `legacy-js-api` 弃用警告。
* **全 Tab 页与核心分包页亮/暗主题改造**：
  * 改造 `src/pages/basic/basic.uvue`、`src/pages/function/function.uvue`、`src/pages/ai/ai.uvue`、`src/pages/me/me.uvue` 与 `src/sub/privacy/privacy.uvue`、`src/sub/webview/webview.uvue`，统一接入 `--ui-*` / `--theme-color` 变量、`<wd-button>` / `<wd-tag>`、`<AppText>` 与 `useToast()`。

### Verification

* `pnpm typecheck`：通过（0 errors）。
* `pnpm exec eslint src/pages/index/index.uvue src/pages/basic/basic.uvue src/pages/function/function.uvue src/pages/ai/ai.uvue src/pages/me/me.uvue src/sub/privacy/privacy.uvue src/sub/webview/webview.uvue scripts/doctor.mjs vitest.config.ts`：通过（`No issues found`，0 errors / 0 warnings）。
* `pnpm exec stylelint src/pages/index/index.uvue src/pages/basic/basic.uvue src/pages/function/function.uvue src/pages/ai/ai.uvue src/pages/me/me.uvue src/sub/privacy/privacy.uvue src/sub/webview/webview.uvue`：通过（0 errors / 0 warnings）。
* `pnpm test`：通过（20 个测试文件，91 个用例全部通过，无 Sass `legacy-js-api` 弃用警告）。
* `pnpm health:quick`：`dependencies` 与 `devDependencies` 均全部在使用中，8 项通过（仅余 1 项未提交变更提示）。

### TODO & Known Issues

* **TODO**：在 H5、微信小程序及 App（Android / iOS / HarmonyOS）真机上完成全 Tab 页亮/暗模式、5 组主题色与 `fontScale = 1.35` 视觉验收。
* **TODO**：按需在 Codex 与 Claude Code 中各自独立执行一次验证任务，完成多工具独立开发验证。

---

# 4.0.0 (2026-10-28)


### Bug Fixes

* 支付宝小程序模式一，tabbar不显示的问题 (7683ad8)
* 支付宝小程序模式一，tabbar不显示的问题 (29712b8)
## 4.0.1 (2026-10-28)
## 3.0.1 (2026-10-28)


### Bug Fixes

* 修复tabbar (d135ee5)
* 修复tabbar (d38275f)
* 修复tabbar (8c1b5dc)
* 修复微信小程序发布不显示的问题 (3d7ef2b)
* 修复现在我的页面，进入登录页面，登录后，返回我的，在退出，在登录，返回我的页面 onShow多次触发 (bcbba61)
* 去除预热逻辑 (118da19)
* 去除预热逻辑 (ec2ac76)
* 去除预热逻辑 (edb9bfa)
* 去除预热逻辑 (669c230)


### Features

* 字体功能更新 (53f6e4d)
* 字体功能更新 (19007b1)
* 字体功能更新 (f724c7f)
* 字体功能更新 (b78d083)
* 新增html标签转换成uni标签 (e590435)
* 新增html标签转换成uni标签 (d584905)
* 新增html标签转换成uni标签 (564f50f)
* 新增plop生成页面和组件，api，作用尽量减少输出token (e941801)
* 新增plop生成页面和组件，api，作用尽量减少输出token (f80a968)
* 新增plop生成页面和组件，api，作用尽量减少输出token (7ecb836)
* 新增plop生成页面和组件，api，作用尽量减少输出token (8608794)
* 新增plop生成页面和组件，api，作用尽量减少输出token (8cff587)
* 更新 (2dd07a7)
* 更新 (c063059)
* 更新 (03b7227)
* 更新 (355b508)
* 更新 (bd62ebf)
* 更新 (f81b8b4)
* 更新skill (34c0f07)
* 自动分包 (b5613d8)
* 自动分包 (d009882)
* 自动分包 (2d3a001)
* 自动分包 (2c8fc9b)
# 3.0.0 (2026-10-22)
# 2.0.0 (2026-10-20)


### Bug Fixes

* vite-plugin-uni-pages.ts新增物理文件校验机制 (4a30982)


### Features

* add VS Code configurations, tasks, extensions, and test debug script (6530da6)
* http模块升级，改成符合后端微服务模式下的多实例方案 (148bf15)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (c7ff4e2)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (a3911fc)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (1ef721b)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (262cabe)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (5499bd4)
* http模块升级，改成符合后端微服务模式下的多实例方案，对标TanStack-Query hooks，提升请求体验 (62d0d95)
* openapi 多人多服务多客户端 自动生成方案 (eaf0971)
* request-bestX 对标 TanStack-Query 状态机，自动取消请求，管理状态，减少服务器压力等 (ce113a7)
* request-bestX 对标 TanStack-Query 状态机，自动取消请求，管理状态，减少服务器压力等 (619f054)
* request-bestX 对标 TanStack-Query 状态机，自动取消请求，管理状态，减少服务器压力等 (3167798)
* 新增deploy:h5，快速部署github h5脚本 (8b7e7f4)
* 新增hooks文件夹和新增rxjs-bestX (1432566)
* 新增hooks文件夹和新增rxjs-bestX (6b3711e)
* 新增hooks文件夹和新增rxjs-bestX (2759b66)
* 新增一件清除mock数据，一件清除单元测试脚本 (0bc198a)
* 新增一件清除mock数据，一件清除单元测试脚本 (90e9b52)
* 新增一件清除mock数据，一件清除单元测试脚本 (8edf993)
* 新增一件清除mock数据，一件清除单元测试脚本,抽离request-bestX模块，增加vue-query状态机管理，useQuery，useMutation，useQueryClient hooks，多实例对接方案，打通mock和真实环境无缝切换，重构skill，重构rules规则不规范导致token暴涨问题，极大提升开发体验 (c6e92b3)
* 新增一件清除mock数据，一件清除单元测试脚本,抽离request-bestX模块，多实例方案，打通mock和真实环境无缝切换，重构skill，重构rules规则不规范导致token暴涨问题 (b6b4935)
* 新增一件清除mock数据，一件清除单元测试脚本,抽离request-bestX模块，多实例方案，打通mock和真实环境无缝切换，重构skill，重构rules规则不规范导致token暴涨问题 (06b8d17)
* 添加bumpp自动化version版本管理 (295c477)
* 添加bumpp自动化version版本管理 (d1da3ea)
* 添加xtf-charts (71251f4)
* 添加xtf-charts (90550be)
* 添加xtf-charts (a69995a)
* 调试无缝切换mock调试和真实接口 (321ac6d)
* 调试无缝切换mock调试和真实接口 (120a353)
* 调试无缝切换mock调试和真实接口 (f8809ab)
* 调试无缝切换mock调试和真实接口 (2a20e8d)
* 调试无缝切换mock调试和真实接口 (4b83beb)
## 1.1.4 (2026-10-17)


### Features

* 添加bumpp自动化version版本管理 (dc9e9bf)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (507be99)
## 1.1.3 (2026-10-17)


### Features

* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (c3d7f3d)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (6e11732)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (141b84f)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (877df74)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (0b6787d)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (610263e)
* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (b2fdfb0)

## 1.1.2 (2026-10-17)


### Features

* 集成 openapi-ts-request，用于生成 API 客户端和类型定义 (e5f4c0c)

## 1.1.1 (2026-10-17)


### Bug Fixes

* **test:** 修复 uni-pages-golden 回归测试中 pages.json 与 page-meta 生成断言 (cbfcbae)


### Features

* **tabbar:** 支持 pages.json 原生 tabBar.glassEffect 解析与同步 (c72f99d)
* **tabbar:** 新增液态玻璃 (glass-effect-view) 自定义 TabBar UI (f24ee20)
* 抽成vue-router风格插件 (856c034)
* 抽成vue-router风格插件 (d405ffd)
* 抽成vue-router风格插件 (22ef6c2)
* 抽成vue-router风格插件 (a04e93d)
* 新增液态玻璃tabbar ui选项 (ac22354)
* 新增液态玻璃tabbar ui选项 (a76fc06)
* 新增液态玻璃tabbar ui选项 (e8c3d0a)
* 新增液态玻璃tabbar ui选项 (f631b61)
* 新增液态玻璃tabbar ui选项 (af1fdde)

# 1.1.0 (2026-10-16)


### Bug Fixes

* 修复微信重启App.ku.vue报错问题，将App.ku.vue修改成AppRoot.vue (b6be23d)


### Features

* router allow ，block 改成 next ，和vue-router尽量保持统一，减少心智负担 (d4324e7)
* router ctx拦截新参数from (1782ae4)
* router增强新增name跳转 (e8d99ac)
* router增强新增name跳转 (d773652)
* 抽成vue-router风格插件 (3830807)
* 抽成vue-router风格插件 (229f3a5)
* 抽成vue-router风格插件 (93ffc6f)
* 抽成vue-router风格插件 (bf93642)
* 抽成vue-router风格插件 (86127d7)
* 抽成vue-router风格插件 (e56aad1)
* 抽成vue-router风格插件 (7ef4cc3)
* 抽成vue-router风格插件 (21b2f83)
* 抽成vue-router风格插件 (cea8bc4)
* 抽成vue-router风格插件 (37c7fa0)
* 插件改造 (4e8361d)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (bc11621)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (7bf9275)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (aae2e4d)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (82942a5)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (ae4d723)
* 插件解耦，vite-plugin-uni-pages增强，可以使用函数，平台条件编译 (47b4026)
* 整理插件 (4a8abbc)
* 整理插件 (2ea0c95)
* 整理插件 (066192c)
* 整理插件 (36c656d)
* 整理插件 (1279981)
* 新增守卫链列表 (140bf2e)
* 新增守卫链列表 (a39892f)
* 新增守卫链列表 (11dbfc5)
* 新增守卫链列表 (a417ece)
* 新增守卫链列表 (b00750d)
* 添加调试体验提示 (56be92a)
* 添加调试体验提示 (b61d25a)
* 调整d.ts类型文件 (529f55c)
* 调整d.ts类型文件 (2e87edf)

# 1.0.0 (2026-10-15)


### Bug Fixes

*  临时修复webapp-windicss h5打包border-width bug (1830779)
*  临时修复webapp-windicss h5打包border-width bug (a3ac276)
*  临时修复webapp-windicss h5打包border-width bug (74a62d8)
*  优化http请求 (976af97)
*  优化http请求 (41541ef)
*  优化refreshToken (9755c52)
* #105 (87d87c2)
* #105 (355d293)
* #105 (356103a)
* **ai:** 移除 scroll-view 内联 height: 0px 解决 H5 渲染空白问题 (11110a7)
* **ci:** 提交 pnpm-lock.yaml 并改用 --frozen-lockfile 根治 CI 假红 (a6bb597)
* **ci:** 更新 pnpm-lock.yaml 移除过期的 patchedDependencies 修复 GitHub Actions 部署报错 (4159183)
* **ci:** 添加 .nojekyll 解决 GitHub Pages 静态资源 404 并合并部署工作流 (f3b845c)
* CVE-2025-27597 security vulnerability (6f6c4ab)
* **demos:** 优化 up-radio 禁止点击标签切换演示效果 (1f20560)
* **demos:** 修复 up-link 列表图标不支持 link 的问题，更换为 attach (eac3c36)
* **demos:** 修正 nested-scroll 结构规范，头部放置 nested-scroll-header，列表放置 nested-scroll-body (fbb690b)
* **demos:** 移除 up-list 演示页面的 disableScroll 配置，解决安卓原生无法滑动页面查看下方内容的问题 (8604d53)
* deploy.yml 改用 pnpm 10 以匹配 engines 约束 (3600dd9)
* **deploy:** 调整 h5-test 端口映射与 h5-prod 一致 (88ac3d7)
* **deps:** 升级 weapp-tailwindcss 修复微信样式热更新 (2040807)
* **device:** shareWithSystem 条件编译收窄为 APP，修小程序 TypeError (966c16a), closes #ifdef #ifndef #ifdef
* **device:** 修复 chooseFile 回调对象的 ClassCastException，并更新 uni-app-vapor-skill 红线清单 (af62331)
* **device:** 修复 openDocument 参数与键盘监听解绑类型，并回写 uni-app-vapor-skill 规范 (c20982c)
* **docs:** 修正 README 中测试环境端口说明为 8081 (d90d008)
* **h5:** 修复生产打包时组件按需注册失效导致 swiper 和 notice-bar 不显示的问题 (b3e56e3)
* h5加快冷启动 (e2a5468)
* **lint:** 忽略 uni_modules 样式检查避免 git 提交拦截 (f7bb1c8)
* **navbar:** 对齐原生返回图标与标题样式 (fd212b2)
* **tabbar:** fix CustomTabBarItem import path and explicit .uts extensions (1000387)
* **tabbar:** 优化 safeHideNativeTabBar 仅在需要隐藏原生模式下调用并静默处理 not exist 报警 (8f08bcc)
* **types:** 补充 uni 主题类型声明并同步 UTS 类型声明 (cc6e82e)
* **uni-router-guard:** 重定向链计数在超限放弃后归零 (1ef7e3f)
* vdom修复 (6abd382)
* vdom修复 (afdbb14)
* **vite:** 添加 Tailwind CSS v4 uvue HMR 热更新联动补丁插件 (e2d5cf8)
* 为注释剥离加吞行守卫并修正失败诊断信息 (9811e4a)
* 修复#40bug (9859edd), closes #40bug
* 修复#40bug (f01c65d), closes #40bug
* 修复#85 (e31b6cc)
* 修复#85 (b096d06)
* 修复bug (6d764ba)
* 修复bug (34e2091)
* 修复bug (2f93859)
* 修复bug (3c86490)
* 修复bug (5172ca3)
* 修复h5网页title切换显示bug (1c8b76d)
* 修复http，201报错 (9c948d4)
* 修复http，201报错 (cef7a9d)
* 修复tabbar底部间距并对齐配置 (3821139)
* 修复tabbar底部间距并对齐配置 (93d1a97)
* 修复tabbar底部间距并对齐配置 (1dfdeb0)
* 修复unix-crypto，鸿蒙报错 (16d36b2)
* 修复vdom报错 (a384a5c)
* 修复windows 运行dev 报错 (5a68b4d)
* 修复windows 运行dev 报错 (d159947)
* 修复插件bug (aecb04b)
* 修复插件bug (a7e28f7)
* 修复支付宝小程序title切换显示bug (646d5b3)
* 修复支付宝小程序title切换显示bug (e85885d)
* 修复老版本没有alipay条件编译 (d0dd6db)
* 修复警告 (249128c)
* 修改文案 (3f653b8)
* 修改文案 (ebac319)
* 修改文案 (12fc706)
* 兼容hbuilderX5.24 (f530222)
* 兼容hbuilderX5.24 (4cd1f8b)
* 兼容hbuilderX5.24 (4acaf79)
* 兼容hbuilderX5.24 (92dad19)
* 兼容TabbarMaskModal支付宝小程序 (fa93975)
* 兼容支付宝小程序 (036bfb0)
* 兼容支付宝小程序 (981bb6d)
* 兼容支付宝小程序 (3973bd8)
* 兼容支付宝小程序 (b271d21)
* 兼容支付宝小程序 (e20dce0)
* 兼容支付宝小程序 (6cb3214)
* 兼容支付宝小程序 (3cf65db)
* 兼容支付宝小程序 (20c5917)
* 兼容支付宝小程序 (fa1f3d1)
* 兼容新版hbuilderX微信小程序app.ku.vue解析错误 (d5745fc)
* 兼容新版hbuilderX微信小程序app.ku.vue解析错误 (cd48763)
* 加固 tabbar 导出面检查脚本（--expect 校验符号集、未知导出写法报错、lint 合规） (f2d4ccc)
* 升级5.5.12修复h5打包后，border-width与开发不一致的问题 (45077f8)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (4ea753d)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (4cc163b)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (571f656)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (fcc869c)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (f7323e7)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (935d1ad)
* 升级weapp-tailwindcss版本5.5.2,修复border适配问题 (82f6477)
* 合并main (85adac1)
* 增加sync:hbuilderx脚本 (d322268)
* 增加sync:hbuilderx脚本 (c7d4b08)
* 增加sync:hbuilderx脚本 (924b2f6)
* 处理tabbar这档问题 (5d12a45)
* 处理tabbar这档问题 (5190635)
* 处理图片反复压缩的bug (3b632be)
* 处理图片反复压缩的bug (027ae9c)
* 处理图片反复压缩的bug (5c01cd2)
* 导出面检查改为白名单解析并校验参数，消除静默漏计 (6c4b1b8)
* 收窄吞行守卫判据并如实陈述其覆盖范围 (3eafe4d)
* 整改基础和功能页 (d5f4172)
* 整改基础和功能页 (2a1256a)
* 新增router hooks 对照 vue-router (6d9d249)
* 新增router hooks 对照 vue-router (22bddf2)
* 新增router hooks 对照 vue-router (9860006)
* 新增router hooks 对照 vue-router (0970b12)
* 新增router hooks 对表 vue-router (fd0df8f)
* 新增router hooks 对表 vue-router (02b3126)
* 新增router hooks 对表 vue-router (84ec309)
* 新增router hooks 对表 vue-router (29b04ce)
* 新增router hooks 对表 vue-router (d6a56be)
* 新增useRoute，useRouter，两个常用路由hook，对标vue-router (f6eec8e)
* 新增useRoute，useRouter，两个常用路由hook，对标vue-router (5ff4d11)
* 新增useRoute，useRouter，两个常用路由hook，对标vue-router (bd222fc)
* 更新 main 分支特有组件的主题导入路径并补全 vapor store 的 getDefaultLocale 引用 (9f0deb3)
* 添加type类型 (f43ab07)
* 添加下载方法 (7ca1924)
* 添加支付宝component2 (0007551)
* 组件在卸载（或快速切换 Tab / 页面跳转）时，存在未被清理的异步定时器、孤儿状态监听（watch(curIdx)） (e4cbe45)
* 组件在卸载（或快速切换 Tab / 页面跳转）时，存在未被清理的异步定时器、孤儿状态监听（watch(curIdx)） (7584783)
* 调整cli命令启动方式 (9812d3a)
* 调整cli命令启动方式 (3d752b3)


### Features

*  加快h5冷启动速度 (33eb37a)
*  添加vite-plugin-h5-optimize-deps插件，加快h5冷启动速度 (6d25cae)
*  添加vite-plugin-h5-optimize-deps插件，加快h5冷启动速度 (bcbbc99)
*  添加vite-plugin-h5-optimize-deps插件，加快h5冷启动速度 (b70c6b3)
* add mp-html module with markdown, LaTeX, and Mermaid support (97a2b39)
* **demos:** add up-link component demo (4a23b08)
* **demos:** 重构 list Demo 页面为 scroll-view type=nested 组合 nested-scroll-header/body 的标准嵌套滚动结构 (40c6a81)
* **deploy:** package.json 补充 Docker 部署快捷命令 (fb23564)
* **deploy:** 新增 .dockerignore 上下文白名单配置 (30fa156)
* **deploy:** 新增支持 envsubst 的生产级 Nginx 配置模板 (458dd11)
* **deploy:** 新增测试与生产环境 docker-compose 编排配置 (f2e178e)
* **deploy:** 新增轻量级 Nginx Dockerfile (827eada)
* **device:** 扩展拨号、系统分享、打开文档、选文件、震动与键盘高度避让等系统能力 (064b0ad)
* docker整理 (0c633da)
* docker整理 (03aaeb0)
* eslint (4860240)
* http兼容stream (c9cf2b1)
* http新加useRequest hook (e270841)
* **lint:** 同步 stylelint 规则与 uts 鸿蒙修饰符拦截规则 (9dc1a66)
* nvmrc (2669d6b)
* **pages:** integrate single page tabbar container with dynamic navbar in index.uvue (86bdcdb)
* reademe更新 (918da3b)
* readme修改 (aa7d442)
* readme修改 (2ae59bb)
* readme修改 (03db01b)
* router (f0d2f4f)
* **router-guard:** 新增 guard.uts 守卫注册表与同步执行器 (261d18d)
* **router-guard:** 新增 types.uts 类型叶子 (9dbcd45)
* **router-guard:** 新增 url.uts 纯函数与 node 决策矩阵 harness (3a037bb)
* **router-guard:** 补齐 interceptor / router / 门面 / package.json 与文档 (46c6af8)
* **store:** 将 official 目录重命名为 vapor 并实现 Vapor 与 VDOM 双模式自动匹配 (d47f5f4)
* stylelint优化 (b6e45cd)
* **tabbar:** add iOS-style spring scale on press for CustomCapsuleTabbar (4c2dcbb)
* **tabbar:** add smooth sliding indicator animation to CustomCapsuleTabbar (22c2cd3)
* **tabbar:** add TabContent container component for view keep-alive (4d1a473)
* **tabbar:** support SINGLE_PAGE_TABBAR strategy in config and helper (652d239)
* **theme:** add VITE_DEFAULT_THEME_MODE and getDefaultThemeMode support (5ed7ae6)
* **tooling:** 生成器跟随 export * 再导出，补齐 tabbar 门面类型声明 (42b13bb)
* ui库推荐 (4389c6d)
* vapor (4501277)
* vapor (e2cefb4)
* vapor和vdom全面兼容 (4569f33)
* vapor和vdom全面兼容 (7f13f78)
* vapor和vdom全面兼容 (f79c718)
* vapor和vdom全面兼容 (4d6bfa3)
* vapor和vdom全面兼容 (979c1c2)
* vapor和vdom全面兼容 (e3d2a01)
* vapor和vdom全面兼容 (cd9a760)
* vopar (b25b3be)
* vopar (d8bcc86)
* vopar (04053e7)
* 优化utils (bbaf8e4)
* 优化utils (3d46d18)
* 优化开发体验 (6eda17f)
* 优化开发体验 (8698847)
* 优化开发体验 (ee16290)
* 优化开发体验 (897f159)
* 优化开发体验 (b95fe94)
* 优化开发体验 (6a6633b)
* 优化开发体验 (523f0a9)
* 优化开发体验，写标签自动导入组件 (e2099f4)
* 修复vopar (e2915fb)
* 修复vopar (fce6962)
* 修复微信小程序bug (6fe245c)
* 修复微信小程序组件嵌套过深的bug (ba99084)
* 修复微信小程序组件嵌套过深的bug (a2dd460)
* 修复微信小程序组件嵌套过深的bug (5307e6c)
* 修复微信小程序组件嵌套过深的bug (069af40)
* 修改ci (7495a48)
* 压缩图片 (82666c4)
* 去掉card (3b1f898)
* 去掉card (4a4767b)
* 去掉d.ts文件 (2aeac31)
* 去掉d.ts文件 (ff81201)
* 去掉d.ts文件 (0de36d2)
* 去掉d.ts文件 (eb94e79)
* 去掉d.ts文件 (c6453ac)
* 去掉d.ts文件 (d7b2966)
* 去掉打包文件 (76e31ad)
* 去掉签名板演示 (9316295)
* 去掉签名板演示 (f1bd06c)
* 发布1.0.0版本 (0d38d90)
* 发布v1.0.0版本 (a48cacd)
* 发布v1.0.0版本 (d07bff8)
* 发布v1.0.0版本 (0e65244)
* 发布v1.0.0版本 (7c4180f)
* 发布v1.0.0版本 (a9b0af5)
* 发布v1.0.0版本 (0f6d7bf)
* 发布v1.0.0版本 (a37e514)
* 新增platform文件 (cd75ce6)
* 新增platform文件 (ee28ab7)
* 新增tabbarReadme (6ec4646)
* 新增useRoute,useRouter 两个常hooks (1ca9b3c)
* 新增useRoute，useRouter，两个常用路由hook，对标vue-router (925e2b7)
* 更新readme (5538b04)
* 更新readme，添加分析报告脚本，rollup-plugin-visualizer (8d8ba75)
* 更新readme，添加分析报告脚本，rollup-plugin-visualizer (381eb85)
* 更新skill (4b6e2b8)
* 更新skill (8dda557)
* 更新tabContent (0dba5aa)
* 更新z-paging-x (8a93795)
* 更新z-paging-x (fb17b55)
* 添加doctor脚本 (dc0953d)
* 添加errorlens插件 (6dfc78d)
* 添加husk,stylelint,commitlint (7d82a52)
* 添加husk,stylelint,commitlint (9124235)
* 添加husk,stylelint,commitlint (685aa2f)
* 添加mock插件 (4756b85)
* 添加mock插件 (ae4ff5e)
* 添加tabType类型 (45e4d70)
* 添加tabType类型 (11a7f0a)
* 添加tabType类型 (274d80d)
* 添加tabType类型 (d37650a)
* 添加tabType类型 (b89f940)
* 添加tabType类型 (3bca023)
* 添加tabType类型 (4cafd8b)
* 添加tabType类型 (ade34ae)
* 添加tabType类型 (218e3b4)
* 添加type类型 (1c83c57)
* 添加uniPagesPlugin插件和v3和v3c代码快捷方式 (eab20db)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (d51b756)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (5eca246)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (9ed1195)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (1eecebd)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (cdee6ba)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (76ccf1a)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (73979c6)
* 添加unix-Crypto和lodash模块，同时清理过时的构建工件 (921175c)
* 添加vconsole插件 (0409899)
* 添加vite-plugin-build-info，vite-plugin-image-optimizer插件 (48a843c)
* 添加vite-plugin-uni-manifest，适合vscode编写manifest.config.ts (c7bd727)
* 添加vitest测试用例 (282d3d8)
* 添加web-view示例 (be9a88b)
* 添加埋点和错误上报 (fbb95c6)
* 添加埋点和错误上报 (853bc4d)
* 添加埋点和错误上报 (ae9eb0a)
* 添加常用hooks，color，工具集等 (dc34504)
* 添加常用hooks，color，工具集等 (86fc260)
* 添加常用hooks，color，工具集等 (0f813a1)
* 添加常用hooks，color，工具集等 (26eeb17)
* 添加常用hooks，color，工具集等 (550348b)
* 添加常用hooks，color，工具集等 (be2de91)
* 添加常用hooks，color，工具集等 (071f70c)
* 添加常用hooks，color，工具集等 (5e3339e)
* 添加常用hooks，color，工具集等 (8d5488b)
* 添加自动同步main,uniX-rice-ui ,uniX-uview-ultra (7a4dd3a)
* 添加错误捕获 (10a3ee0)
* 添加隐私协议 (8fc4fe4)
* 添加隐私协议 (8480b93)
* 精简代码 (a5d3e33)
* 精简代码 (79b2be5)
* 精简代码 (cfac0c6)
* 精简代码 (32a69f2)
* 统一 2 格缩进： (ddf387b)
* 自动将red，green转16进制 (9d9e399)
* 自动将red，green转16进制 (fac22d8)
* 自定义下拉刷新组件 (6db8a0f)
* 自定义下拉刷新组件 (15d1358)
* 自定义下拉刷新组件 (919dc2e)
* 自定义下拉刷新组件 (f852eee)
* 自定义下拉刷新组件 (dbd2aac)
* 自定义下拉刷新组件 (ff87499)
* 自定义下拉刷新组件 (69f1b4a)
* 自定义下拉刷新组件 (3e6bab4)
* 自定义下拉刷新组件 (b446c53)
* 自定义下拉刷新组件 (9fb9e86)
* 自定义下拉刷新组件 (1b48fa4)
* 自定义下拉刷新组件 (6e563a7)
* 自定义下拉刷新组件 (4aa7333)
* 自定义下拉刷新组件 (f53cbda)
* 自定义下拉刷新组件 (364ce1a)
* 自定义下拉刷新组件 (1758531)
* 自定义下拉刷新组件 (bea6b5f)
* 自定义下拉刷新组件 (1dfdfe5)
* 自定义下拉刷新组件 (0ad9bae)
* 锁死node版本22以上 (c5222c4)


### Performance Improvements

* **tabbar:** 优化悬浮胶囊滑块性能，移除阴影缩放重绘并开启硬件加速 (cb98bbc)
* 优化 H5 启动配置并移除 iconify 依赖 (969d36e)
* 优化 H5 启动配置并移除 iconify 依赖 (aafdab7)
