# uni-app X 项目开发规约（AI / Agent 用）

本项目只保留一个技能 **`uni-app-vapor-skill`**（uni-app X / UTS 规范知识库），配合以下分级门槛规则使用，避免“小问题过度思考、流程冗长耗时”。

## 核心规则：任务复杂度分级与门槛控制

在执行任何操作前，首先评估任务复杂度，严格按层级匹配流程，**严禁小题大做**：

1. **第 1 级：微型任务（单行修改、CSS 样式、文案、简单配置、简单组件调用）**
   - **绝对禁止**派生子代理、写单测、建 worktree、起草设计文档。
   - **执行方式**：主代理直接读写修改目标文件 + 快速轻量验证，一气呵成迅速交付。

2. **第 2 级：小型功能 / 局部调整（单文件开发、独立 UI 页面、常规 Bug 修复）**
   - **禁止**派生子代理（subagent），**默认主代理直接完成**。
   - 仅做轻量思路整理或针对性修复；Bug 成因不明确时先定位根因再改，修复后做基本验证即可。

3. **第 3 级：复杂系统 / 跨多文件架构重构 / 核心业务系统升级**
   - 需求高度模糊且影响广泛时，先澄清需求再动手；跨模块强依赖时，先写计划文档再实现。
   - 默认仍由主代理直接推进，非必要不分派并行子代理。

**一条不因任务大小豁免的底线**：**声称完成 / 已修复 / 测试通过之前，必须实际运行验证命令并确认输出**，用证据支撑断言，严禁虚假进度。下方「项目规则与专属 Skills」中的必读铁律同样不豁免。

## 技能按需启用策略

Skills 位于 `.agents/skills/` 目录，目前**只保留 `uni-app-vapor-skill` 一个**。按需查阅，不强制调用：

- **日常开发 / 快速迭代**：直接编写代码，遵循 UTS 强类型规范，必要时查阅 `uni-app-vapor-skill` 的分册；
- **排查复杂 Bug**：先定位根因（复现 → 缩小范围 → 定位）再动手修改，修复后用可运行的验证命令确认。

## 项目规则与专属 Skills

- **AI / Agent 必读铁律**：所有参与本项目开发的 AI、Agent 在进行任何编码、重构、修 bug 或新增页面任务前，**必须首先完整阅读并严格遵循 `uni-app-vapor-skill`**（`.agents/skills/uni-app-vapor-skill/SKILL.md`）。该 Skill 为**「1 个入口 + 11 个分册」**结构：入口 `SKILL.md` 常驻「任务目标 + 输出与表达规范 + 操作步骤 + 标准交互流程（触发条件与处理逻辑）+ 可选分支 + 资源索引（分册导航）+ 注意事项 + 使用示例 + A.1 对照表 + A.2 红线清单」，正文细节在 `references/` 下的 11 个分册（`1-uts-syntax` / `2-styling` / `3-runtime` / `4-page-component` / `5-page-structure` / `6-api-spec` / `7-utils-spec` / `8-router-spec` / `9-tabbar-spec` / `10-http-spec` / `11-frontend-design`）；命中入口导航或速查表条目时**必须继续 Read 对应分册**核对完整正反例。
- **核心工具库优先（Utils-First）**：获取系统尺寸与高度优先使用 `@/src/utils/systemInfo`，环境变量与接口域名优先使用 `@/src/config/env`，开发中所需的基础通用方法优先使用 `@/src/utils/...`（详见分册 7）。
- **UI 组件库优先（UI-First，以 `uni_modules/` 实际存在为准）**：当当前工程的 `uni_modules/` 中**存在组件库**（如在 `uniX-rice-ui` 分支集成了 `rice-ui`、或在 `uniX-uview-ultra` 分支集成了 `uview-ultra`，或项目中装了对应 UI 库时），若页面所需组件功能与该 UI 库或生态插件（如 `z-paging-x`、`uni-icons` 等）相似，**必须优先使用 UI 库现有组件，严禁无故重复手写造轮子**；在选型或确定具体组件时，**必须主动向开发者询问确认**。若当前工程未引入该 UI 库，则不凭空臆造引入，按基础规范实现。
- **新增页面必须同步接入接口层**：接口按**业务模块**归入 `src/api/<module>/`，模块首次出现时建接口文件，多个页面共用接口时不重复建目录；类型被两个以上文件共用时才拆 `src/api/<module>/types.ts`（只含 `type` 的契约类型）。**页面目录下严禁出现 `mock.ts`/`mock.uts`，页面与组件里严禁 `ref([...])` 硬编码假数据**；后端就绪时只换函数体、签名冻结。完整规范见 `uni-app-vapor-skill` 分册 6（`references/6-api-spec.md`），页面与 API 目录结构见分册 5（`references/5-page-structure.md`）。
- **必须遵守 `.agents/rules/` 下的项目规则**（按触发方式分层加载）：`base-lines.md`（Always On，最高底线）、`api-standard.md` / `page-standard.md` / `router-standard.md`（Glob，写对应文件时自动加载）、`naming-standard.md` / `commit-rule.md`（Model Decision，按需加载）。规则文件只写「对错判定」，**用法、类型、模板与正反例一律查 `uni-app-vapor-skill` 分册**，命中场景必须加载对应分册。
- **一律禁止使用 `interface`**：在本项目中定义任何对象结构、状态、参数或返回值类型时，**一律禁止使用 `interface`**，**必须全部统一使用 `type`（类型别名）**，避免触发 UTS 底层对对象字面量赋值的 `UTS110111163` 编译错误。
- **定时器句柄必须双层强转（TS2322）**：当定时器变量有显式 `number` 类型标注时，`setTimeout` / `setInterval` 赋值必须就地双层强转 `(setTimeout(...) as any) as number` / `(setInterval(...) as any) as number`，根除 VSCode / Volar 因 Node.js `@types/node` 全局类型污染导致的「不能将类型“Timeout”分配给类型“number”」红线（详见 Skill 分册 1.26）。
- **AI 代码零新增 warning**：仓库存量 ESLint / Stylelint warning 默认忽略；AI 新建或修改的代码**不得新增任何 warning，也不得扩大原文件的 warning 数量**。交付前必须运行作用于改动文件的 ESLint / Stylelint 校验；禁止用大范围 `eslint-disable` / `stylelint-disable` 掩盖问题，确属框架误报时只能在命中行或单文件做精确豁免并注明原因。

## Token 极致控制与文件读取铁律（Vibe Coding 防膨胀）

- **`uni_modules/` 按需查阅规范**：
  - **文档优先（极省 Token）**：用到组件库（如 `rice-ui`、`uview-ultra`）或特定插件时，**优先按精确路径读取其根目录或子组件目录下的 `readme.md`**（如 `uni_modules/rice-ui/readme.md`），文档通常包含规范参数、事件与示例，比读复杂源码更轻量、更省 Token；
  - **源码精准单读**：若文档未写明细节或确需确认内部实现，只按精确路径读取单个目标文件（例如 `uni_modules/rice-ui/components/...` 或 `uni_modules/uview-ultra/components/up-calendar/up-calendar.uvue`）；
  - **严禁全量扫描**：严禁对 `uni_modules/` 整个目录做 `rg`、`grep`、`find` 或批量展开。
- **严禁全量 Dump 超过 200 行的大文件（强制精准切片）**：对 `pages.json`、`navbar.uvue`、`eslint-plugin-uts.mjs` 等大文件，**一律禁止不传行号全量读取**！必须使用 `StartLine` 与 `EndLine` 参数切片查看目标代码块（单次切片建议 50~100 行），节约 80% 单次 Token 消耗。
- **定位即收敛**：通过 `grep_search` 得到命中行号后，仅切片读取目标行上下 30 行，禁止顺手将整个千行文件全盘塞进上下文。
- **契约类型下沉为「零依赖叶子文件（Leaf Types）」**：跨两个以上文件共用的业务数据结构与接口契约，一律下沉到只包含 `type` 的独立 `types.ts` 文件中；AI 查阅类型时**仅读取该纯类型文件**（通常仅 20~50 行），严禁顺带读取包含数百行复杂模板与业务实现的宿主组件。
- 搜索一律用 `rg`（会遵守根目录 `.ignore`），禁止 `grep -r` 直扫仓库根目录。

## 多工具独立开发模式与统一工程规范（Agent-Agnostic）

本项目采用**个人开发者多工具独立工作模式**。**Antigravity、Codex、Claude Code** 三个 AI 编程工具彼此平等、可随时互替，**不存在主从关系、固定分工或强制协作关系**；可根据额度、模型可用性、任务类型、开发效率与工具稳定性自由切换。

### 1. 独立全链路能力要求
任一工具接管任务时，均须具备独立完成完整软件开发链路的能力：项目分析 → 需求理解 → 技术方案设计 → UI/UX 设计 → 前端开发 → 后端/接口联调 → 数据结构设计 → Bug 排查与修复 → 自动化测试 → 代码重构 → 性能优化 → 文档维护 → 项目交付。不依赖其他 Agent 在线或历史聊天记录。

### 2. 统一上下文读取顺序
开始开发前，仅通过项目文件建立上下文，按需优先读取：
1. [AGENTS.md](./AGENTS.md)（全工具通用工程规范，Claude Code 通过 [CLAUDE.md](./CLAUDE.md) 入口自动引用）
2. [DESIGN.md](./DESIGN.md) 与 [design_tokens.json](./design_tokens.json)（项目独立 UI/UX 设计体系与 Token）
3. [README.md](./README.md) 与 [CHANGELOG.md](./CHANGELOG.md)（项目概览与近期变更）
4. 架构与开发文档：[docs/guide/architecture.md](./docs/guide/architecture.md)、[docs/development-guide.md](./docs/development-guide.md)、[docs/guide/request.md](./docs/guide/request.md)（若仓库存在 `docs/development/architecture.md`、`database.md`、`api.md` 亦同级优先）
5. 按需结合全局 Skill：`gemini-frontend-design`（UI/UX 设计）与 `modern-web-guidance`（现代 Web 规范，须遵守下方跨端边界）。

### 3. 通用工程约束（补全）
- **技术栈锁定**：uni-app X (Vapor Only) + Vue 3.5 + TypeScript 5.8 + Pinia 3 + Tailwind CSS v4 (`weapp-tailwindcss`) + Wot UI X (`uni_modules/wot-ui-x`)；禁止擅自更换 UI 库或无理由新增依赖。
- **安全规范**：严禁在代码、日志或文档中硬编码密钥/Token/敏感凭证；用户输入与富文本渲染须做好转义与校验；权限与登录拦截统一走路由守卫与接口层。
- **测试与验证要求**：交付前必须按改动范围执行对应验证命令（`pnpm typecheck`、`pnpm lint:all`、`pnpm test` 或针对改动文件的 ESLint/Stylelint 校验），以真实命令输出作为完成依据。
- **Git 提交规范**：遵循 Conventional Commits 简体中文规范；仅在人工验证确认后按精确文件路径提交本次任务相关变更，严禁擅自直接提交或全量 `git add .`。

### 4. 统一 UI 开发流程与跨端兼容红线
1. **标准流程**：读 `DESIGN.md` 与 `src/ui/tokens.ts` → 分析现有页面、布局与组件 → 明确页面唯一任务与信息架构 → 确定 Flex 布局与交互状态 → 设计亮/暗主题视觉层级 → 编写强类型 TS/UTS（禁用 `interface`）→ 复用 `wot-ui-x` 与 `src/components/` → 检查响应式与安全区（`p-safe`/`pt-safe`/`pb-safe`）→ 检查加载/空/错/禁用态 → 检查无障碍（对比度、`>= 44px` 热区、`AppText` 缩放）→ 检查多端兼容 → 视觉验收 → 输出说明与验证结果。
2. **跨端兼容红线（uni-app X / 微信小程序 / App / HarmonyOS）**：`modern-web-guidance` 中的现代 Web API（Container Queries、View Transitions、Scroll-driven Animations、Popover API、`<dialog>`、`color-mix()` 等）**严禁默认用于跨端 `.uvue` 页面**；仅可在 `#ifdef H5` 条件编译内做渐进增强，并保证 App 与小程序端拥有完整的跨端实现。

### 5. 开发连续性与项目交付要求
严禁依赖单个 Agent 的聊天历史保存项目状态。每次完成重要开发任务后，必须通过项目文件保持上下文连续：
1. 更新受影响的项目文档与设计规范（如涉及结构或 Token 变更）。
2. 按需更新 [CHANGELOG.md](./CHANGELOG.md)。
3. 在交付说明或项目文档中明确记录未完成任务（TODO）与已知问题。
4. 附上实际执行的测试/校验命令与结果。
5. 保持清晰、可追溯的 Git 变更记录，确保任意其他 Agent 下次打开仓库即可零成本接管继续开发。

