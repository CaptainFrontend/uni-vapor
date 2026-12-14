# AI 前端设计能力全局部署与安装报告

> 生成日期：2026-12-14  
> 试点项目：`F:\project\hxxt-assessment\apps\uni-app-vapor`

## 1. 基础环境信息

| 检查项 | 实测结果 | 状态 |
| :--- | :--- | :--- |
| 操作系统 | Microsoft Windows 10 专业版（Version `10.0.19045`, Build `19045`, 64 位） | 正常 |
| Node.js | `v24.15.0`（`E:\nodejs\node.exe`） | 满足（要求 `>= 22.20.0`） |
| npm / npx | `11.12.1` / `11.12.1` | 正常 |
| nvm | `1.2.2`（`E:\nvm\nvm.exe`，已存版本：`24.15.0`、`22.20.0`、`18.20.8`、`16.20.2`） | 正常 |
| Antigravity | `agy 1.5.25` | 已安装 |
| Claude Code | `2.1.339`（`C:\Users\YZH\.local\bin\claude.exe`） | 已安装 |
| Codex | IDE 扩展 `openai.chatgpt-26.1209.41427-win32-x64` + 配置目录 `C:\Users\YZH\.codex` | 扩展已安装（CLI 未在 PATH） |
| Vercel Agent Skills CLI | `npx skills` `1.11.0` | 可用 |
| `@google/design.md` CLI | `0.5.0` | 可用 |

## 2. 全局 Skill 安装结果与路径

本次部署采用「单源存储 + 目录联接（Junction）」策略，确保三端共享同一份源文件且 Antigravity 无重复加载。

| 能力名称 | 版本 | 唯一物理源路径 | Antigravity | Codex | Claude Code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini Frontend Design** (`gemini-frontend-design`) | `1.0.0` | `C:\Users\YZH\.agents\skills\gemini-frontend-design` | 原生读取 `\.agents\skills` | 原生读取 `\.agents\skills` | Junction：`C:\Users\YZH\.claude\skills\gemini-frontend-design` |
| **Modern Web Guidance** (`modern-web-guidance`) | `1.0.4` | `C:\Users\YZH\.gemini\config\plugins\modern-web-guidance-plugin\skills\modern-web-guidance` | 原生读取官方插件 | Junction：`C:\Users\YZH\.codex\skills\modern-web-guidance` | Junction：`C:\Users\YZH\.claude\skills\modern-web-guidance` |
| **DESIGN.md** | 规范 `alpha` | 项目级文件 `DESIGN.md` + `design_tokens.json` | 读取项目根目录 | 读取项目根目录 | 读取项目根目录 |

### 安装命令与方式说明
- `gemini-frontend-design`：通过 `npx -y skills add https://github.com/google-gemini/demolab -g -s gemini-frontend-design -a antigravity codex claude-code -y` 安装。
- `modern-web-guidance`：审计发现 Antigravity 已通过官方插件安装了最新 `1.0.4` 版本；经确认采用**方案 A**，通过 Windows Junction 将官方插件中的 `modern-web-guidance` 共享给 `C:\Users\YZH\.codex\skills\modern-web-guidance` 与 `C:\Users\YZH\.claude\skills\modern-web-guidance`，避免在 `.agents\skills` 产生 Antigravity 双重加载。

## 3. 验收清单与实测结论

- [x] Node.js 版本满足要求（`v24.15.0 >= 22.20.0`）。
- [x] `gemini-frontend-design` 全局安装成功且 `SKILL.md` 三端可读。
- [x] `modern-web-guidance` 全局配置成功且 `SKILL.md` 三端可读；`npx -y modern-web-guidance@latest search "container queries"` 实测可用。
- [x] Antigravity、Codex、Claude Code 均可读取上述两个 Skill。
- [x] 本次安装的两个目标 Skill 均无重复副本。
- [x] 试点项目 `DESIGN.md` 与 `design_tokens.json` 已生成，`npx -y @google/design.md lint DESIGN.md` 校验结果为 `0 errors`。
- [x] `AGENTS.md` 已升级为全工具通用独立开发规范，`CLAUDE.md` 已精简为引用 `AGENTS.md` 与 `DESIGN.md` 的薄入口，原有规则完整保留。
- [x] 原有模型、API、MCP、PATH 配置与业务代码零破坏。

### 多工具独立接管验收矩阵（需在各工具内独立跑通）
| 验收维度 | Antigravity | Codex | Claude Code |
| :--- | :--- | :--- | :--- |
| 全局 Skill 路径可读性（`gemini-frontend-design` + `modern-web-guidance`） | 已验证（`SKILL.md=True`） | 已验证（`SKILL.md=True`） | 已验证（`SKILL.md=True`） |
| 读取 `AGENTS.md` / `CLAUDE.md` / `DESIGN.md` | 已验证 | 配置文件就绪 | 配置文件就绪 |
| 独立完成测试开发任务并输出修改说明 | 可立即执行 | 待在 Codex 会话独立验证 | 待在 Claude Code 会话独立验证 |

## 4. 未解决或需后续关注的问题

1. **Codex 独立 CLI 命令不在 PATH 中**：
   - `E:\nodejs\node_modules\@openai\codex`（v0.168.0）存在，但 `E:\nodejs` 下残留 `.codex-*` 临时文件导致 `codex` 命令无法在终端直接执行。目前 Codex VS Code 扩展可正常读取 `.agents\skills` 与 `.codex\skills`。如后续需要在终端运行 `codex`，建议手动清理 `E:\nodejs\.codex-*` 后重新执行 `npm install -g @openai/codex`。
2. **历史遗留的 `.claude\skills` 实体重复目录**：
   - 审计发现 `C:\Users\YZH\.claude\skills` 下存在 4 个历史实体目录（`app-ui-ux-best-practices`、`audit-website`、`frontend-design`、`ui-ux-pro-max`）与 `.agents\skills` 重名。本次遵循不擅自删除原则未做改动，后续可按需替换为指向 `.agents\skills` 的 Junction。
3. **`npx skills` 安全审计提示**：
   - 安装 `gemini-frontend-design` 时因未设置 `GITHUB_TOKEN` 触发了 `SKILLS_AUDIT_SKIPPED` 提示（GitHub API 匿名限流），不影响 Skill 正常安装与使用。
