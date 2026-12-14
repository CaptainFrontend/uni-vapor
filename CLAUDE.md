# Claude Code 项目入口（薄入口 · 引用权威规范）

本文件为 **Claude Code 专属入口**。本项目采用 **Agent-Agnostic（多工具平等独立开发）** 模式，Antigravity、Codex、Claude Code 三者平等互替，均以同一套项目文件作为唯一事实来源。此处不重复拷贝工程规范，执行任何任务前请按以下顺序直接读取权威文档：

1. **全工具通用工程规范（必读）**：[AGENTS.md](./AGENTS.md)（包含任务复杂度分级、技术栈锁定、UTS/TS 红线、零新增 warning、安全规范、测试与 Git 提交红线、开发连续性要求）
2. **项目 UI/UX 设计体系（必读）**：[DESIGN.md](./DESIGN.md) 与结构化 Token [design_tokens.json](./design_tokens.json)
3. **项目概览与最新变更**：[README.md](./README.md) 与 [CHANGELOG.md](./CHANGELOG.md)
4. **架构、数据与接口文档**：
   - [docs/development/architecture.md](./docs/development/architecture.md)
   - [docs/development/database.md](./docs/development/database.md)
   - [docs/development/api.md](./docs/development/api.md)
5. **多工具独立工作流与验收指南**：[docs/ai-frontend-design/AGENT_WORKFLOW.md](./docs/ai-frontend-design/AGENT_WORKFLOW.md)
6. **uni-app X / UTS 专属知识库（按需切片加载）**：[.agents/skills/uni-app-vapor-skill/SKILL.md](./.agents/skills/uni-app-vapor-skill/SKILL.md)（`.claude/skills/uni-app-vapor-skill` 为指向它的软链）

## 执行约束速记

- 仅通过上述项目文件与代码仓库建立上下文，不依赖其他 Agent 的历史会话。
- 严禁批量扫描 `uni_modules/`、`node_modules/`、`unpackage/`、`dist/`；查阅组件仅按精确路径单读。
- 每次完成任务后，按 [AGENTS.md](./AGENTS.md) 的「开发连续性」要求同步文档、`CHANGELOG.md`、未完成任务、已知问题与验证输出；未经用户明确指令不执行 `git commit` / `git push`。
