# `uni-app-vapor` (`vapor-ts`) 模板深度审计报告 (`VAPOR_TEMPLATE_AUDIT.md`)

> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（当前分支 `vapor-ts`，对应仓库 `https://github.com/hxxtFrontEnd/uni-app-vapor/tree/vapor-ts`）  
> **验证命令结果**：`pnpm typecheck` (`tsc --noEmit -p tsconfig.typecheck.json`) 执行通过（退出码 `0`）。

---

## 1. 模板核心配置与工程结构

### 1.1 运行环境与版本基线
- **Node.js / pnpm**：`package.json` 强制要求 `node >=22.22.2`、`pnpm >=10.0.0`（`packageManager: pnpm@10.6.1`）。
- **核心框架**：`@dcloudio/uni-app` / `uni-cli-shared` / `uni-components` / `vite-plugin-uni` 均为 `3.0.0-5030920261208003`，`vue: ^3.5.13`，`vite: 5.2.8`，`typescript: ~5.8.3`。
- **Vapor 编译配置**（`manifest.config.ts` 第 37-42 行）：
  ```ts
  'uni-app-x': {
    'styleIsolationVersion': '2',
    'vapor-default-script-lang': 'ts',
    'vapor': true,
    'vapor-render-target': 'bytecode'
  }
  ```
- **TypeScript 配置**（`tsconfig.json` & `tsconfig.typecheck.json`）：开启 `"strict": true`、`"@vue/typescript-plugin"`（支持 `.vue`/`.uvue`/`.uts`）及自研 `./.vscode/uts-volar-plugin/index.cjs`。

### 1.2 核心基础设施盘点

| 模块 | 实际实现路径 | 核心能力与核验结论 |
| :--- | :--- | :--- |
| **路由系统** | `src/router/` + `uni_modules/route-bestX` | 支持黑白名单登录拦截（`config.ts`：`LOGIN_STRATEGY`、黑/白名单配置）、维护模式守卫（`guardMaintenance.ts`）、支付宝原生返回键补丁（`main.ts` `onBackPress` mixin）。 |
| **HTTP 请求层** | `src/http/` + `uni_modules/request-bestX` | 工厂模式多实例（`default.ts`、`secondary.ts`）、Token 自动注入、单飞无感刷新（`refresh.ts`：`tryRefreshToken` / `claimRefreshFailure`）、H5 代理前缀解析（`resolveServiceBaseUrl`）、统一错误码解包。 |
| **Pinia 状态管理** | `src/store/` | 模块化拆分为 `app`、`token`、`user`、`theme`、`font`、`i18n`、`modal`，支持持久化。 |
| **UI 组件体系** | `uni_modules/wot-ui-x` (`2.5.0`) + `src/components/` | `wot-ui-x` 提供 102 个 Vapor 模式组件，官方声明支持 `darkmode`、`i18n`、Android/iOS/Harmony/Web/微信小程序；自研 `AppText`、`AppToast`、`NavBar`、`NestedScroll`、`TabbarMaskModal`。 |
| **主题与 Token** | `src/ui/tokens.ts` + `src/theme/` | 定义 `UiThemePalette`、`UiSurfaceTokens`（亮/暗双色表）、`UiScaleTokens`，并提供 `resolveWotTheme()` / `buildWotThemeVars()` 对接 `<wd-config-provider>`。 |
| **Tailwind CSS** | `tailwind.config.js` + `main.css` | Tailwind CSS v4 + `@tailwindcss/postcss 4.3.3`，自定义 `.p-safe` / `.pt-safe` / `.pb-safe` / `.flex-center` / `.flex-col-center` 与 `2xs`/`3xs` 字号。 |
| **TabBar 体系** | `src/tabbar/` + `plugins/vite-plugin-uni-pages-tabbar` | 支持多模式 TabBar（含单页保活视图容器 `TabViews` / `TabPageHost` / 占位与弹窗遮罩 `TabbarMaskModal`）及支付宝自定义 TabBar 插件。 |
| **分包与配置生成** | `pages.config.json` + `manifest.config.ts` | `manifest.json` 与 `pages.json` 均由 Vite 插件从配置真源自动生成；支持 `subPackages` 分包与虚拟路由表 `virtual:uni-pages-route-table`。 |

---

## 2. 专项核查结论（关键问题与风险）

### 2.1 `AGENTS.md` 与 `.agents/rules/base-lines.md` 规范冲突核查
1. **组件库描述与实际依赖不一致**：`AGENTS.md` 第 37 行、第 69 行提及“如在 `uniX-rice-ui` 集成了 `rice-ui`、或在 `uniX-uview-ultra` 集成了 `uview-ultra`”，但第 96 行又锁定“技术栈锁定：... + Wot UI X (`uni_modules/wot-ui-x`)”。实际 `uni_modules/` 中**仅安装 `wot-ui-x`**，无 `rice-ui` 或 `uview-ultra`。
2. **文件后缀表述微冲突**：`.agents/rules/base-lines.md` 第 2 节要求“模块导入保留 `.ts` / `.uts` 后缀”，但第 4 节仍残留“保留 `.uts` 后缀”的旧表述；且 `tailwind.config.js` 的 `content` 仅匹配 `./src/{pages,sub,components}/**/*.{uts,uvue}`，若将样式类写在 `.ts` 工具/配置文件中将无法被扫描。
3. **强制规范落地情况**：`禁止 interface，全部使用 type` 与 `定时器双层强转 (setTimeout(...) as any) as number` 已在模板自身源码与 `typecheck` 中严格贯彻。

### 2.2 业务 Demo 与核心基础设施耦合度
- **核心层解耦良好**：`src/http/`、`src/router/`、`src/store/`、`src/theme/`、`src/ui/`、`src/components/{AppText,AppToast,NavBar,NestedScroll}` 均不依赖具体业务 Demo。
- **Tab 页面与 Demo 存在强绑定**：`src/pages/index/index.uvue` 内嵌了 10 个模板展示组件（`AiSkillSection`、`DevWorkflowGuide`、`EngineeringSection`、`RouterDemoSection` 等），`src/pages/{basic,function,ai}` 均为模板功能演示页。

### 2.3 是否可以安全裁剪演示页面（重要缺陷发现）
- 模板提供了 `pnpm clean:demo`（`scripts/clean-demo-pages.mjs`），但**默认参数存在路径错配**：
  - 脚本第 8 行与第 36 行默认扫描 `src/sub/*Demo`（`pattern: 'Demo'`），而模板实际的演示分包目录名为 **`src/sub/examples/`**（内含 `capabilities.uvue`、`detail.uvue`、`form.uvue`、`list.uvue`）。
  - 因此直接运行 `pnpm clean:demo` **无法自动清除 `src/sub/examples/`**，需手动清理或传参调整，并在 `pages.config.json` 中同步移除 `src/pages/{basic,function,ai}` 与 `src/sub/examples`。

### 2.4 路由、请求、状态管理能否接入现有 `exam-admin` 后端
- **可以接入，且契合度高**：
  - `src/http/instances/internal/config.ts` 支持多域名与 H5 代理前缀，可直接对接 `exam-admin` 的 `/api/*` 接口。
  - 需注意调整点：`exam-admin` 返回结构与 `ResultEnum`（业务成功码、Token 过期刷新协议）需在 `src/http/instances/internal/factory.ts` 与 `refresh.ts` 中做字段映射适配。
  - `src/router/config.ts` 的 `LOGIN_STRATEGY` 支持切换为白名单或黑名单模式，可直接复用于考试系统的登录拦截与实名/答题守卫。

### 2.5 `wot-ui-x` 是否适合考试系统
- **基础表单与通用交互完全胜任**：按钮、弹窗、Picker、Tabs、Popup、Toast、ConfigProvider 主题切换等 102 个组件可覆盖登录、列表、设置、筛选、答题卡弹窗等通用场景。
- **考试专项能力仍需自研业务组件补齐**：`wot-ui-x` 不包含**公式/LaTeX 渲染 (`MathContent`)、分数/数学键盘 (`MathInput` / `FractionInput`)、心理测评量表 (`LikertScale`)、矩阵图题 (`MatrixImage`)、情景判断 (`SjtScene`)、防切屏监考弹窗 (`ExamGuardModal`)**，必须从 `hxxt-exam-x` 迁移或按 Vapor TS 重写。

### 2.6 Vapor 模式对目标平台的实际运行满足度
- **已验证/声明支持**：Web/H5、Android、iOS、HarmonyOS、微信小程序（`wot-ui-x` 与 `uni-app-x 3.0.0-5030920261208003` 均支持）。
- **需标记为【待真机/编译验证】的风险项**：
  1. `manifest.config.ts` 开启了 `'vapor-render-target': 'bytecode'`，在支付宝小程序及部分非微信小端上的兼容性待实机验证。
  2. `wot-ui-x/package.json` 平台矩阵仅明确勾选了 `weixin: "√"`，**未标注支付宝小程序 (`alipay`) 支持情况**。
  3. 模板未集成 `weapp-tailwindcss`，微信小程序端 Tailwind v4 任意值类名（如 `bg-[#F5F6F8]`、`px-[16px]`）的编译兼容性待实机验证。
