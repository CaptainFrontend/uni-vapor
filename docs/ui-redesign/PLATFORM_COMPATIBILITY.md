# 多端平台兼容性审计报告 (`PLATFORM_COMPATIBILITY.md`)

> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）  
> **状态分级**：`已验证支持` / `代码层面初步支持` / `尚未验证` / `已知不兼容` / `需要实机验证`

---

## 1. 六端平台支持矩阵

| 目标平台 | 配置与代码现状依据 | 兼容性评级 | 待确认事项 |
| :--- | :--- | :--- | :--- |
| **H5 / Web** | `manifest.config.ts` 配置 `hash` 路由与 `darkmode: true`；`vite.config.ts` 完整支持开发/构建与代理 | **代码层面初步支持** | 需执行 `build:h5` 并验证浏览器端视觉与交互 |
| **微信小程序** | `manifest.config.ts` 配置 `subpackages`、`lazyCodeLoading`、`darkmode: true`；`wot-ui-x` 声明支持 `weixin: "√"` | **代码层面初步支持 / 需要实机验证** | 未集成 `weapp-tailwindcss`，Tailwind v4 任意值类名（如 `p-[16px]`）在微信 WXSS 的转译稳定性需实机验证 |
| **支付宝小程序** | `main.ts` 针对 `MP-ALIPAY` 补丁了 `onBackPress` 返回守卫；`plugins/vite-plugin-alipay-tabbar.ts` 提供自定义 TabBar；`pages.config.json` 配置了 `transparentTitle` | **尚未验证 / 存在高风险** | `uni_modules/wot-ui-x/package.json` 平台清单**未勾选 `alipay`**；`vapor-render-target: 'bytecode'` 在支付宝端兼容性需实机验证 |
| **App Android** | `manifest.config.ts` 配置了 `uni-oauth` 微信、图标、启动屏；`wot-ui-x` 声明支持 `android: "√"` | **代码层面初步支持 / 需要实机验证** | `vapor-render-target: 'bytecode'` 与 `mp-html`、`z-paging-x` 在 Android 真机的渲染稳定性需实机验证 |
| **App iOS** | `manifest.config.ts` 配置了 1024px 图标；`wot-ui-x` 声明支持 `ios: "√"` | **代码层面初步支持 / 需要实机验证** | 安全区 `env(safe-area-inset-*)` 与 `NestedScroll` 在 iOS 真机表现需验证 |
| **HarmonyOS** | `manifest.config.ts` 配置了 `bundleName` 与环境变量签名；`wot-ui-x` 声明支持 `harmony: "√"` | **代码层面初步支持 / 需要实机验证** | ArkTS 严格模板约束（禁止 `v-if` 复合逻辑、禁止模板裸写 prop）需真机编译确认 |

---

## 2. 十项关键技术维度分析

1. **Vapor 编译限制**：`manifest.config.ts` 强制开启 `vapor: true` 与 `vapor-render-target: 'bytecode'`。Vapor 不支持 `app.mixin`（因此 `AppRoot.uvue` 在 `#ifdef VUE3-VAPOR` 中改用页面级 `onBackPress`，仅支付宝端在 `main.ts` 保留 `app.mixin` 兜底 —— 该 `app.mixin` 在 Vapor 下的实际生效情况 **需要实机验证**）。
2. **TypeScript 与 UTS 边界**：业务层全量 TS（`strict: true`），原生插件边界保留 `.uts`（`request-bestX`、`route-bestX`、`crypto-bestX`、`rxjs-bestX`）。`AGENTS.md` 与 `base-lines.md` 已明确禁用 `interface`、强制定时器 `(setTimeout(...) as any) as number` 双层强转，且 `pnpm typecheck` 已验证通过。
3. **CSS 与 SCSS 兼容性**：`main.css` 使用 `@custom-variant` 为 `wx`/`h5`/`app`/`android`/`ios`/`harmony`/`ali`/`tt` 注入条件编译块；样式块禁止使用 `||`/`&&` 逻辑组合。
4. **Tailwind CSS 类名生成**：`tailwind.config.js` `content` 仅扫描 `./src/{pages,sub,components}/**/*.{uts,uvue}`，**不包含 `.ts` 文件与 `src/layouts/`**。若在 `src/layouts/*.uvue` 或 `.ts` 中编写 Tailwind 工具类，可能无法生成对应 CSS（`main.css` `@source` 同样未包含 `src/layouts`）。
5. **UI 组件平台支持**：`wot-ui-x 2.5.0` 官方声明支持 Web、Android、iOS、HarmonyOS、微信小程序，**未声明支付宝小程序**。
6. **路由差异**：`route-bestX` 统一拦截，针对原生返回键/手势差异在 `AppRoot.uvue` 与 `main.ts` 做了平台分支补丁。
7. **原生 API 使用情况**：通过 `src/utils/systemInfo`、`src/config/env/platform.ts` 与条件编译隔离，未发现裸调 `window`/`document`/`localStorage` 的违规代码。
8. **条件编译**：模板与 `main.css` 均遵循无斜杠前缀与单宏条件规范。
9. **文件上传与下载**：`request-bestX` 底层已导出 `DownloadResult`，但 `src/http/` 业务层尚未封装具体上传/下载用例，跨端多文件行为 **尚未验证**。
10. **WebView 与原生交互**：`static/webview/index.html` + `uni.webview.1.5.5.js` + `src/sub/webview/webview.uvue` 已就位，真机双向通信 **需要实机验证**。
