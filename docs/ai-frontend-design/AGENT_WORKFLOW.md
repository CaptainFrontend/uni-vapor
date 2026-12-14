# 多工具独立开发模式工作流与规范（AGENT_WORKFLOW）

> 适用项目：`uni-app-vapor`（uni-app X Vapor Only + Vue 3.5 + TypeScript + Tailwind CSS v4 + Wot UI X）  
> 核心模式：**Agent-Agnostic（多工具平等独立模式）**

## 1. 核心定位与平等互替原则

本项目面向个人开发者，配置 **Antigravity、Codex、Claude Code** 三个独立 AI 编程工具：

- **无主从与强制分工**：三者完全平等，均作为独立开发入口，不绑定固定角色，不要求多个 Agent 同时在线或交接会话。
- **自由切换触发条件**：可根据当前 Agent 使用额度、模型可用性、任务类型、响应效率或工具稳定性随时切换，直接从代码仓库与项目文档接管开发。
- **全链路独立交付能力**：三个工具中的任意一个，都必须能够独立完成以下全部 13 类开发任务：
  1. 项目分析
  2. 需求理解
  3. 技术方案设计
  4. UI/UX 设计
  5. 前端开发
  6. 后端开发与接口联调
  7. 数据库/数据结构设计
  8. Bug 排查与修复
  9. 自动化测试
  10. 代码重构
  11. 性能优化
  12. 文档维护
  13. 项目交付

---

## 2. 统一上下文入口（不依赖聊天历史）

无论当前使用哪个工具，都必须仅通过项目文件理解项目现状与规范，不得依赖其他 Agent 的历史对话：

| 读取顺序 | 文件路径 | 作用 |
| :--- | :--- | :--- |
| 1 | `AGENTS.md`（Claude Code 同步读取 `CLAUDE.md` 入口） | 全工具通用工程规范、UTS 红线、测试与交付要求 |
| 2 | `DESIGN.md` + `design_tokens.json` | 项目独立 UI/UX 设计体系、颜色/字体/间距/组件规范与跨端边界 |
| 3 | `README.md` + `CHANGELOG.md` | 项目概览、启动方式与最近变更记录 |
| 4 | `docs/guide/architecture.md`、`docs/development-guide.md`、`docs/guide/request.md`（如有 `docs/development/{architecture,database,api}.md` 同级优先） | 架构设计、数据与接口契约 |
| 5 | `.agents/skills/uni-app-vapor-skill/SKILL.md`（按需切片读取分册） | uni-app X / UTS 专属开发与跨端排错知识库 |

---

## 3. 全局前端设计能力使用方式

三个工具均已接入相同的全局前端设计 Skill（单源共享，无重复加载）：
- **`gemini-frontend-design`**：用于 UI/UX 视觉方向、信息层级、排版、卡片/表单/按钮/导航组件设计与交互优化。
- **`modern-web-guidance`**：用于检索最新 HTML/CSS/Web API 最佳实践与无障碍/性能优化建议。

### 跨端兼容性边界（uni-app X / 小程序 / App / HarmonyOS）
- 本项目目标运行平台包含 **H5 / 微信小程序 / Android / iOS / HarmonyOS**。
- `modern-web-guidance` 中的现代 Web 专属 API（Container Queries、View Transitions、Scroll-driven Animations、Popover API、`<dialog>`、`color-mix()` 等）**不得默认视为跨端可用**。
- 仅在 `#ifdef H5` 条件编译块内用于 Web 渐进增强，并确保 App 与小程序端具备完整的原生跨端实现。

---

## 4. 统一 UI 开发 13 步标准流程

任一工具执行 UI 开发时，统一遵守：
1. 读取 `DESIGN.md` 与 `src/ui/tokens.ts`。
2. 分析现有页面、布局（`src/layouts/`）与公共组件。
3. 明确页面唯一任务与信息架构。
4. 确定跨端安全的 Flex 布局与交互路径。
5. 设计亮/暗主题视觉层级。
6. 编写强类型 TypeScript / UTS 代码（严禁 `interface`，统一使用 `type`）。
7. 优先复用 `wot-ui-x` 与项目公共组件（`NavBar`、`AppText`、`AppToast`、`z-paging-x`）。
8. 检查响应式布局与安全区适配（`p-safe` / `pt-safe` / `pb-safe`）。
9. 检查完整交互状态（加载态、空态、错误态、禁用态、点击反馈）。
10. 检查无障碍（WCAG 对比度、`>= 44px` 触控热区、`AppText` 字号缩放）。
11. 检查浏览器与目标运行平台兼容性。
12. 完成视觉验收。
13. 输出修改说明与实际验证结果。

---

## 5. 开发连续性保障清单（切换工具零损耗）

每次完成一个开发任务后，当前执行任务的 Agent 必须完成以下闭环动作，确保下一次无论切换到哪个工具都能无缝接手：

- [ ] **文档同步**：更新受影响的架构、接口或设计文档。
- [ ] **变更记录**：更新 `CHANGELOG.md`（记录新增、修复或破坏性变更）。
- [ ] **未完成任务**：清晰列出遗留 TODO 及下一步建议。
- [ ] **已知问题**：记录已发现但本次未处理的边界缺陷或平台差异。
- [ ] **测试结果**：记录实际运行的校验命令（`pnpm typecheck`、`pnpm lint:all`、`pnpm test`、`npx @google/design.md lint DESIGN.md` 等）及真实输出。
- [ ] **Git 变更整洁**：保持工作区变更清晰可追溯（待人工验证确认后再按精确路径提交）。

---

## 6. 三工具独立验收测试指南

为验证 Antigravity、Codex、Claude Code 均可独立接管项目，建议分别在三个工具中执行一次轻量无副作用或独立分支测试任务（例如「阅读项目规范，新增一个符合 `DESIGN.md` 的示例状态卡片组件或输出页面改版方案」），逐项核对：

| 验收项 | Antigravity | Codex | Claude Code |
| :--- | :---: | :---: | :---: |
| 能独立读取 `AGENTS.md`（及 `CLAUDE.md`） | 已实测通过 | 配置文件就绪 | 配置文件就绪 |
| 能独立读取 `DESIGN.md` 与 `design_tokens.json` | 已实测通过 | 配置文件就绪 | 配置文件就绪 |
| 能调用 `gemini-frontend-design` 与 `modern-web-guidance` | 已实测就绪 | 路径已验证（`SKILL.md` 可读） | 路径已验证（`SKILL.md` 可读） |
| 能独立分析项目架构并遵守 UTS 强类型规范 | 已实测通过 | 待独立实测 | 待独立实测 |
| 能独立完成测试开发任务并输出修改说明与验证结果 | 已实测通过（首页亮/暗主题与跨端组件改造，`typecheck`/ESLint/Stylelint 全绿） | 待独立实测 | 待独立实测 |
