# `uni-app-vapor` 模板审计最终结论与建议 (`RECOMMENDATION.md`)

> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）

---

## 1. 最终结论

1. **当前模板是否适合继续作为 Vapor TS 基础工程？**
   - **适合，且基础非常扎实**。`vapor-ts` 分支已完成 Vapor Only + TypeScript 5.8 + Vue 3.5 + Pinia 3 + `wot-ui-x 2.5.0` 的核心切换，且 `pnpm typecheck`、`pnpm lint`、`pnpm lint:style`、`pnpm test`（20 文件 91 用例）全部 0 报错通过。
2. **哪些基础设施必须保留？**
   - `manifest.config.ts` 单源配置与 `plugins/` 自动路由/根容器/TabBar 编译体系；
   - `src/http/` + `request-bestX`（多实例、H5 代理、单飞 Token 刷新锁）；
   - `src/router/` + `route-bestX`（黑白名单守卫与多端返回拦截）；
   - `src/store/`（模块化 Pinia 状态管理）；
   - `src/theme/` + `src/ui/tokens.ts`（亮/暗双色表与 `wot-ui-x` 注入桥接）；
   - `src/components/{AppText,AppToast,NavBar,NestedScroll,TabbarMaskModal}` 与 `src/utils/` 工具体系；
   - ESLint + Stylelint + TypeScript + Vitest 质量门禁。
3. **哪些模块应该优先改造？**
   - **第一优先（TASK-002）**：收敛 Design Tokens 与主题变量（解决 `#37c2bc` / `#0957DE` / `#9e58e9` 漂移、补齐阴影/动效/扫描范围）；
   - **第二优先（TASK-003 ~ TASK-004）**：统一 Toast/图标入口、补齐空/加载/错误状态组件、精简重构首页与合并 `basic`/`function` 冗余演示页；
   - **第三优先（TASK-005 ~ TASK-006）**：用 `wot-ui-x` + `z-paging-x` 重写 `examples/{form,list,detail}` 与 `auth/login`，并修复 `clean-demo-pages.mjs` 裁剪脚本。
4. **是否存在需要先解决的技术阻塞？**
   - **本地工程构建与静态质检无阻塞**；
   - **跨端发布前存在两项待实机验证阻塞点**：
     1. 微信小程序端在未集成 `weapp-tailwindcss` 时，Tailwind v4 任意值类名（`[...]`) 的 WXSS 编译兼容性；
     2. 支付宝小程序端 `wot-ui-x 2.5.0` 的实际组件兼容性与 Vapor `bytecode` 运行表现（`wot-ui-x/package.json` 未勾选 `alipay`）。

---

## 2. 推荐执行顺序

1. **确认 TASK-001 审计结论**（当前停留点，等待人工确认）；
2. **启动 TASK-002**（设计系统与 Token 单源收敛，零业务逻辑风险）；
3. **推进 TASK-003 & TASK-004**（公共状态组件补齐 + 首页/TabBar 瘦身重构）；
4. **推进 TASK-005 & TASK-006**（`wot-ui-x` 样板页升级 + 裁剪脚本修复与单测补齐）；
5. **完成 TASK-007**（多端实机编译验收与兼容矩阵闭环）。
