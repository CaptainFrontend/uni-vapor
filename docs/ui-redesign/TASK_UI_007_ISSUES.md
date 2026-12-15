# TASK-007 问题与阻塞分级清单 (`TASK_UI_007_ISSUES.md`)

> **原则**：只记录真实观测到的问题与阻塞条件，不编造未运行的报错。

---

## 1. 问题分级清单

| 编号 | 级别 | 所属端 / 模块 | 问题描述 | 复现条件 / 依据 | 处理状态 / 建议方案 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **ISSUE-01** | **P0** | H5 / 全端构建 | `VITE_DCLOUD_APPID` 未配置导致 HBuilderX CLI 打包中止 | `.env.local` 不存在、`manifest.json` `appid: ""`，执行 `pnpm build:h5` 报错 `appid 不存在，请在 manifest.json 中重新获取` | **外部配置阻塞（BLOCKED）**：由开发者在 `.env.local` 填入有效 `VITE_DCLOUD_APPID` 后重跑 `pnpm build:h5` |
| **ISSUE-02** | **P0** | 微信 / 支付宝 / Android / iOS / HarmonyOS | 本机缺少对应端开发者工具、SDK、证书或真机设备 | `adb` / `hdc` / 微信 CLI / `minidev` 未安装或未配置，Windows 无法运行 Xcode | **外部环境阻塞（BLOCKED）**：在具备对应 IDE/真机环境后按 `MULTI_PLATFORM_TEST_GUIDE.md` 验收 |
| **ISSUE-03** | **P1** | 支付宝小程序 | `wot-ui-x 2.5.0` 未声明支持支付宝小程序 | `uni_modules/wot-ui-x/package.json` 平台矩阵未勾选 `alipay` | **待实机验证**：首次支付宝编译时重点验证 `wd-button`、`wd-input`、`wd-textarea`、`wd-loading` |
| **ISSUE-04** | **P2** | 微信小程序 | 模板未集成 `weapp-tailwindcss`，Tailwind v4 任意值类名（`[...]`）转译表现待确认 | `package.json` 无 `weapp-tailwindcss`，页面含 `min-h-[44px]` 等任意值 | **待实机验证**：首次微信编译时检查 WXSS 生成产物与页面样式 |
