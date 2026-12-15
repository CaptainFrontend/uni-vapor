# 技术风险登记册 (`TECHNICAL_RISK_REGISTER.md`)

> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）

| 风险 ID | 风险描述 | 影响范围 | 严重程度 | 复现 / 触发条件 | 建议解决方案 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **RISK-01** | `wot-ui-x` 平台清单未标注支付宝小程序支持，`main.ts` 的 `app.mixin` 在 Vapor 下行为未实机确认 | 支付宝小程序端 | **高** | 在支付宝小程序编译并运行使用 `wd-*` 组件及原生返回的页面 | 实机编译验证 `mp-alipay` 下的 `wot-ui-x` 渲染与 `onBackPress`，必要时标注限制或调整组件选型 |
| **RISK-02** | 未集成 `weapp-tailwindcss`，Tailwind v4 任意值类名在微信小程序编译兼容性待实机验证 | 微信小程序端样式 | **高** | 页面中使用 `bg-[#...]`、`p-[16px]` 等任意值工具类并编译至 `mp-weixin` | 使用真实微信开发者工具编译验收；若 WXSS 报错则补充 `weapp-tailwindcss` 或收敛为标准 Token 类 |
| **RISK-03** | `tailwind.config.js` 主色兜底（`#0957DE`）与 `tokens.ts`/`theme.json`（`#37c2bc`）及 `main.css`（`#9e58e9`）不一致 | 设计系统与主题换肤 | **中** | 使用 `bg-primary` 或 `.template-corpus-apply` 类名时出现视觉色差 | TASK-002 收敛所有色值至 `src/ui/tokens.ts` 单源导出 |
| **RISK-04** | `scripts/clean-demo-pages.mjs` 默认 `--pattern Demo` 与实际 `src/sub/examples/` 目录不匹配 | 模板实例化与 Demo 裁剪 | **中** | 开发者直接运行 `pnpm clean:demo` 期望清除演示页 | 修复脚本默认匹配规则或支持清除 `src/sub/examples/` 及冗余 Tab 页 |
| **RISK-05** | `tailwind.config.js` 与 `main.css` 未扫描 `src/layouts/*.uvue` | 全局布局样式 | **中** | 在 `src/layouts/{default,empty,navbar}.uvue` 中新增 Tailwind 类名 | 在 `@source` 与 `content` 中补充 `./src/layouts/**/*.{uts,uvue}` |
| **RISK-06** | `AGENTS.md` / `DESIGN.md` / `base-lines.md` 存在少量旧表述（如 `rice-ui` 示例、旧工程路径、`.uts` 后缀） | AI/开发者协同规范 | **低** | AI Agent 按文档执行组件选型或导入规范时产生歧义 | 在工程治理阶段同步修订文档，保持与 `wot-ui-x` + TS 现状一致 |
| **RISK-07** | `src/http/`、`src/store/`、`src/theme/generate.ts` 缺乏单元测试 | 核心基础设施重构 | **中** | 修改 Token 刷新单飞逻辑或暗黑主题计算公式 | 补充 Vitest 单测覆盖 `refresh.ts` 与 `generate.ts` |
| **RISK-08** | 双图标字体（`uniicons.ttf` 35.8KB + `iconfont.ttf` 55.9KB）与双 Toast 入口并存 | 包体积与交互一致性 | **低** | 业务开发混用 `uni-icons`/`lime-icon` 与 `useToast`/`showUiFeedback` | 统一 Toast 入口至 `AppToast`，明确图标主选方案 |
