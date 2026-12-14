# 项目架构说明（Development Architecture）

> 适用项目：`uni-app-vapor`（uni-app X Vapor Only 全端模板）  
> 详细指南另见：[docs/template-architecture.md](../template-architecture.md) 与 [docs/guide/architecture.md](../guide/architecture.md)

## 1. 技术栈锁定

- **运行时与框架**：uni-app X（Vapor Only）+ Vue 3.5（`<script setup lang="ts">`）+ TypeScript 5.8
- **状态管理**：Pinia 3（`src/store/`）
- **样式体系**：Tailwind CSS v4（经 `weapp-tailwindcss` 跨端编译）+ SCSS
- **UI 组件库**：Wot UI X（`uni_modules/wot-ui-x`，通过 `AppRoot.uvue` 中的 `<wd-config-provider>` 注入主题）
- **路由与请求**：`uni_modules/route-bestX`（`useRouter` / `useRoute`）+ `uni_modules/request-bestX`（`useQuery` / `useMutation` / `useQueryClient`）

## 2. 目录分层

```text
src/
├─ AppRoot.uvue          # 全局根容器：主题 CSS 变量、dark 类、wd-config-provider、Tabbar、AppToast
├─ api/<module>/         # 业务模块接口层（函数 + 契约类型 + Mock）
├─ components/           # 全局公共组件（AppText / AppToast / NavBar / NestedScroll / TabbarMaskModal）
├─ config/               # 环境变量（env/）、平台常量（platform.ts）、字体配置
├─ hooks/                # 全局组合式 Hook（如 useAppRoot）
├─ http/                 # HTTP 多实例与拦截器配置
├─ i18n/                 # 国际化资源
├─ layouts/              # 页面布局模板（navbar / default / empty）
├─ pages/                # TabBar 主包页面
├─ sub/                  # 自动分包业务页面
├─ router/               # 路由门面与全局导航守卫
├─ store/                # Pinia 全局状态（theme / font / user 等）
├─ tabbar/               # 多策略 TabBar 引擎与皮肤
├─ theme/                # 主题模式、暗色主色推导与 theme.json 读取
├─ ui/                   # 设计 Token 单源（tokens.ts）与 Wot UI X 适配层
└─ utils/                # 系统信息（systemInfo）、权限、上报、Toast 等公共工具
```

## 3. 主题与样式单源流向

1. `src/ui/tokens.ts` 定义亮/暗表面色阶（`LIGHT_SURFACE_TOKENS` / `DARK_SURFACE_TOKENS`）、`buildThemeCssVars()` 与 `buildWotThemeVars()`。
2. `src/AppRoot.uvue` 监听 `useThemeStore()`，将 `getRootThemeStyle()` 与 `buildThemeCssVars()` 合并注入根 `<view :style="themeStyle">`，同时把 `activeTheme` 与 `isDark` 同步到 `<wd-config-provider>`。
3. 业务页面与组件统一消费 `var(--ui-*)`、`var(--theme-color)`、`<AppText>` 与 `<wd-*>`，禁止硬编码浅色 hex 或使用未受 `#ifdef H5` 保护的现代 Web 专属 CSS/DOM API。

## 4. 模块依赖约束

- 严禁任何 `.ts` / `.uts` / `.js` 模块形成循环依赖（必须为单向 DAG）。
- 跨 2 个及以上文件复用的类型一律下沉到零依赖叶子 `types.ts`，禁止使用 `interface`（统一使用 `type`）。
