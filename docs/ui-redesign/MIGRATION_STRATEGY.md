# 子项目迁移策略报告 (`MIGRATION_STRATEGY.md`)

> **原则**：禁止为了统一技术栈而强行统一所有子项目；按每个子项目的实际架构与业务约束独立制定迁移策略。

---

## 1. 策略总览

| 子项目 | 迁移策略分类 | 目标归属 | 核心理由 |
| :--- | :--- | :--- | :--- |
| **`exam-admin`** | **C. 不迁移模板** | 保留 ThinkPHP 5.0 工程，仅统一视觉规范（或后续独立 PC 前端） | 服务端 PHP MPA + jQuery/Layui 架构与移动端 Vapor TS 完全异构，强行迁移成本极高且无跨端收益。 |
| **`hello-uni-app-x`** | **C. 不迁移模板** | 保留只读参考 | DCloud 官方框架示例工程，无任何测评业务代码。 |
| **`hxxt-exam-x`** (`uniBestX` V1) | **B. 以模板为参考，逐步向 V2 迁移业务能力** | 保留 V1 线上稳定运行，不原地覆盖；将业务页面/组件重构迁入 `exam-mobile` (V2) | V1 为非 Vapor UTS + `rice-ui` 架构，且存在 5 份 2,784 行重复 `exam.uvue`；原地硬改 Vapor 风险极高，适合借 V2 架构去重重构。 |
| **`exam-mobile`** (V2) | **A. 直接使用模板（已基于 `vapor-ts` 落地）** | 作为唯一 V2 移动端主工程，继续承接 V1 业务迁移 | 已基于 `uni-app-vapor` (`vapor-ts`) 初始化，技术栈 100% 一致；无需新建第三套 Vapor 工程。 |

---

## 2. 各子项目详细迁移方案

### 2.1 `exam-admin`（策略 C：不迁移模板）
- **保留内容**：ThinkPHP 5.0 全部后端控制器（`application/api/`、`application/admin/`）、数据模型、权限与导出逻辑（`mpdf`、`phpspreadsheet`、`workerman`）。
- **UI 改造方式**：保持现有 `.php` 视图结构，仅通过后台公共 CSS 变量/Layui 主题覆盖（`public/static/css/`）统一品牌主色、字号与表单间距；若后续启动管理端彻底重做，应另立 Vue 3 + Vite PC 中后台工程，**不采用 `uni-app-vapor`**。
- **风险与回滚**：仅改静态 CSS 样式，零后端逻辑风险，回滚仅需还原样式文件。

### 2.2 `hello-uni-app-x`（策略 C：不迁移模板）
- **定位**：保留在 `F:\project\hxxt-templates\hello-uni-app-x`，仅作为原生组件、暗黑模式与 Vapor API 行为的本地对照样本。

### 2.3 `hxxt-exam-x`（策略 B：保留现网 V1，业务能力重构迁入 `exam-mobile`）
- **为什么不直接在原工程覆盖模板**：
  1. `hxxt-exam-x` 承担 V1 线上服务，涉及 `rice-ui`、`lime-request`、`unix-router-guard`、`e-chart`、`alicloud-push`、`ul-wechat-login`，直接覆盖会导致全站编译崩溃。
  2. 原工程 `bigfive/career/emotion/fluid/interest` 五大分包存在 5 份 2,784 行重复代码，必须借重构机会收敛为统一答题引擎（`exam-mobile` 已验证 `useExamEngine` + `session.uvue` 仅 167 行即可替代）。
- **保留与冻结**：保留 `hxxt-exam-x` 作为 V1 只读对照与线上紧急热修分支，不再新增大型功能。
- **可复用/迁出清单**：
  - **API 契约与数据结构**：`src/api/{exam,user,report,pay,index}.uts` 的接口路径与请求参数（转为 `.ts`）。
  - **业务组件逻辑**：`MathContent`、`MathInput`、`MathAnswerInput`、`FractionInput`、`LikertScale`、`MatrixImage`、`SjtScene`、`VocabGroupSelect`、`ExamGuardModal`、`ExamCommitmentModal`、`PayModal`（需去除 `rice-ui` 依赖，改用 `wot-ui-x` + Vapor TS 重写）。
- **可替换清单**：
  - `rice-ui` → `wot-ui-x`
  - `lime-request` → `request-bestX` + `src/http/`
  - `unix-router-guard` → `route-bestX` + `src/router/`
  - 5 套重复答题/详情/结果页面 → 统一 `sub/exam/{detail,session,result,review}.uvue` + 题型/量表策略配置。

### 2.4 `exam-mobile`（策略 A：直接使用 `vapor-ts` 模板基线）
- **是否需要新建独立 Vapor 子项目**：**不需要**。`exam-mobile` 已在 `F:\project\hxxt-assessment\apps\exam-mobile` 就位，版本与 `uni-app-vapor` (`vapor-ts`) 完全对齐。
- **复用内容**：
  - 直接沿用 `vapor-ts` 的 `src/http/`、`src/router/`、`src/store/`、`src/theme/`、`src/ui/tokens.ts`、`AppText`、`AppToast`、`NavBar`、`NestedScroll`。
- **替换/清理内容**：
  - 清理从模板带入的 Demo 页面：`src/pages/{basic,function,ai}`、`src/sub/examples/` 及 `src/pages/index/components/*Section.uvue`。
  - 将 `src/pages/index/index.uvue` 替换为 V2 测评任务包工作台；补齐 `report`（测评报告）、`message`（消息中心）Tab 页。
  - 将 `src/http/instances/internal/factory.ts` 中的错误码与鉴权字段对齐 `exam-admin` 真实接口响应。
- **依赖版本调整评估**：
  - 若需微信小程序端 Tailwind 复杂类名转译稳定性，需评估是否补充 `weapp-tailwindcss`（`uni-app-vapor` 当前未集成）；
  - 若需报告雷达图/折线图，需评估 `e-chart` 在 Vapor TS + 微信小程序端的兼容版本，或采用 Canvas/轻量图表方案。

---

## 3. 迁移风险与回滚方案

| 风险项 | 影响范围 | 缓解与回滚方案 |
| :--- | :--- | :--- |
| **V1 → V2 功能遗漏**（实名认证、账号注销、防切屏、五大量表/智力题型） | 线上测评流程完整性 | 以 `PAGE_INVENTORY.md` 为验收清单，分模块灰度切换；V1 `hxxt-exam-x` 保持可独立构建发布，出现阻断立即回退 V1。 |
| **`wot-ui-x` 支付宝端/特殊场景兼容不足** | 支付宝小程序、复杂图表/富文本 | 优先覆盖 H5 / 微信小程序 / App 三端；支付宝端待实机验证后决定是否单独启用或降级。 |
| **`exam-admin` 接口字段与 V2 Token 刷新不一致** | 登录态与 401 续期 | 先在 `exam-mobile` 的 `src/http/` 适配 `exam-admin` 现有登录/Token 协议，不要求后端破坏性改动。 |
