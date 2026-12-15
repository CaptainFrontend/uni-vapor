# UI 与交互问题诊断报告 (`UI_ISSUES.md`)

> **核查依据**：`src/pages/{index,basic,function,ai,me}/*.uvue`、`src/pages/index/components/*.uvue`、`src/sub/{auth,examples,privacy,webview}/*.uvue`、`main.css`。

---

## 1. 视觉与排版问题

1. **首页信息过载与文档化倾向**
   - `src/pages/index/index.uvue` 连续堆叠 10 个展示区块（`IndexHeader`、`RouterDemoSection`、`ToastDemoSection`、`AiSkillSection`、`IdeSection`、`FeatureGrid`、`EngineeringSection`、`ToolLibSection`、`DevWorkflowGuide`、`IndexFooter`），超过 1,500 行组件代码，首屏更像 README 说明书而非移动应用界面。
2. **硬编码颜色与局部主题脱节**
   - `main.css` 第 100 行 `.template-corpus-apply` 硬编码 `#9e58e9`；
   - `src/pages/function/function.uvue` 第 60 行直接硬编码半透明色 `#3b82f624` / `#3b82f614`；
   - `tailwind.config.js` 主色兜底 `#0957DE` 与 `tokens.ts` 的 `#37c2bc` 冲突。
3. **页面视觉风格割裂**
   - `index`、`basic`、`function` 采用卡片文档流风，而 `sub/examples/{form,list,detail}` 极其简陋，缺少卡片边框、留白规范与视觉统一性。

---

## 2. 交互与状态完整性问题

1. **表单与列表缺乏标准状态（Loading / Empty / Error / Disabled）**
   - `src/sub/examples/form.uvue` 仍使用原生 `<input>` 手写校验（未使用 `wd-form` / `wd-input`），且错误提示混用 `showUiFeedback` 与 `toast.success`。
   - `src/sub/examples/list.uvue` 仅 67 行，缺少空状态占位（EmptyState）、加载骨架与错误重试按钮。
2. **重复的演示入口页面**
   - `src/pages/basic/basic.uvue`（298 行）与 `src/pages/function/function.uvue`（231 行）均承担功能说明与页面跳转职责，TabBar 存在功能冗余。
3. **AI 页面仅停留在 Mock 演示**
   - `src/pages/ai/ai.uvue`（319 行）仅用本地固定数组模拟回复，未对接 `request-bestX` 的 `StreamTask` 流式能力。

---

## 3. 布局与可访问性（A11y）问题

1. **触控热区与小字号问题**
   - `RouterDemoSection.uvue`、`ToastDemoSection.uvue` 大量使用 `wd-button size="small"` 与 `wd-tag size="small"`，密集排列时部分按钮高度低于移动端舒适触控区（`44px`）。
   - `design_tokens.json` 定义了 `labelXs: 11px`、`tailwind.config.js` 定义了 `3xs: 18rpx`（约 `9px`），在移动端高分屏上过小。
2. **`AppText` 覆盖不完整**
   - 模板虽提供 `AppText.uvue` 支持 `fontScale` 缩放，但 `src/sub/examples/*` 与部分 `index/components/*` 仍直接使用 `<text>`，无法响应全局字体大小调节。
