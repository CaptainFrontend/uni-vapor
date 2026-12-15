# 工程质量与性能审计报告 (`ENGINEERING_AUDIT.md`)

> **审计对象**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）  
> **只读检查实际运行结果**（2026-12-15 实测）：
> - `pnpm typecheck` (`tsc --noEmit -p tsconfig.typecheck.json`)：通过（退出码 `0`）
> - `pnpm lint` (`eslint .`)：`ESLint: No issues found`（退出码 `0`）
> - `pnpm lint:style`：通过（退出码 `0`）
> - `pnpm test` (`vitest run`)：**20 个测试文件、91 条用例全部通过**，耗时 `5.67s`（退出码 `0`）

---

## 1. 代码规范与测试覆盖审计

- **ESLint & Stylelint**：工程配置完善（ESLint 9 + `@uni-helper/eslint-config` + 自研 `eslint/` 规则；Stylelint 17 + SCSS/Vue 规则），当前仓库 0 error、0 warning。
- **TypeScript 严格校验**：`tsconfig.typecheck.json` 覆盖 `main.ts`、`src/**/*.ts`、`src/**/*.uts`、`src/**/*.uvue`、`uni_modules/wot-ui-x/global.d.ts`，严格模式无报错。
- **Vitest 单元测试分布**（共 20 文件 / 91 用例）：
  - 覆盖较强：Vite 插件（`plugins/` 6 个测试文件）、路由与 TabBar（8 个测试文件）、`AppToast`、`useAppRoot`、`ui-adapter`、`navbar-utils`。
  - **覆盖薄弱点**：`src/http/`（Token 刷新单飞锁、错误码解包）、`src/store/` 持久化、`src/theme/generate.ts` 以及业务页面表单校验均**无单元测试**。

---

## 2. 构建脚本与工程化检查

1. **`scripts/clean-demo-pages.mjs` 存在路径错配缺陷**：
   - 脚本第 36 行默认 `pattern: 'Demo'`，仅扫描 `src/sub/*Demo` 目录；而当前模板真实演示分包目录为 `src/sub/examples/`，导致运行 `pnpm clean:demo` 无法自动清理演示分包。
2. **自定义 Vite 插件数量较多（16 个）**：
   - `vite.config.ts` 串联了 `uni-pages`、`uni-layouts`、`root-plugin`、`tabbar-views`、`alipay-tabbar`、`html-to-uni` 等 16 个自定义插件，大幅提升开发期便利性，但增加了后续升级 `@dcloudio/vite-plugin-uni` 的耦合风险。
3. **规范文档与实际配置存在微小不一致**：
   - `AGENTS.md` 第 37 行、第 69 行提及 `rice-ui` / `uview-ultra` 示例，但仓库实际仅安装 `wot-ui-x`。
   - `.agents/rules/base-lines.md` 第 4 节残留“保留 `.uts` 后缀”，与第 2 节“保留 `.ts` / `.uts` 后缀”表述不完全一致。

---

## 3. 依赖、资源与性能审计

1. **依赖重复与冗余风险**：
   - 图标体系同时存在 `uni-icons`（`static/uniicons.ttf`，35.8KB）与 `lime-icon`（`static/iconfont/iconfont.ttf`，55.9KB），两套字体文件并存。
   - Toast 存在 `AppToast`（`useToast`）与 `src/ui/adapter.ts`（`showUiFeedback`）两套实现。
2. **Tailwind 扫描范围缺口**：
   - `tailwind.config.js` 的 `content` 与 `main.css` 的 `@source` 均只包含 `src/pages`、`src/sub`、`src/components` 下的 `.uts`/`.uvue`，未包含 `src/layouts/`。
3. **静态资源与分包情况**：
   - `static/tabbar/*.png` 全部经过压缩（347B ~ 1,906B），图片体积控制优秀。
   - `pages.config.json` 已开启分包，将 `auth`、`examples`、`privacy`、`webview` 拆出主包，但主包内 `src/pages/index/` 挂载了 11 个私有组件（1,500+ 行），首屏组件节点较多。
4. **页面性能风险**：
   - `src/pages/index/index.uvue` 单页承载 10 个展示区块；`src/pages/ai/ai.uvue` 长对话流目前使用基础 `<scroll-view>`，大量消息时需注意虚拟列表/滚动性能。
