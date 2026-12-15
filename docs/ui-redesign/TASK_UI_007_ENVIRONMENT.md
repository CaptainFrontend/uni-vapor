# TASK-007 本机环境与工具链审计报告 (`TASK_UI_007_ENVIRONMENT.md`)

> **项目路径**：`F:\project\hxxt-templates\uni-app-vapor`  
> **Git 分支**：`vapor-ts`（基线提交 `59b5d729b feat(tabbar): 在 TabBar 中部启用 AI 智能助手入口`）  
> **核查日期**：2026-12-15

---

## 1. 本机开发环境与工具链矩阵

| 环境 / 工具 | 实测版本 / 路径 | 是否安装 | 是否可用 | 阻塞说明 |
| :--- | :--- | :---: | :---: | :--- |
| **操作系统** | Windows | 是 | 是 | 不支持 macOS / Xcode 编译链路 |
| **Node.js** | `v24.15.0`（要求 `>=22.22.2`） | 是 | 是 | 满足要求 |
| **pnpm** | `10.6.1`（要求 `>=10.0.0`） | 是 | 是 | 满足要求 |
| **HBuilderX CLI / uni-app X 编译器** | `5.39.2026120809`（`E:\HBuilderX\cli.exe`） | 是 | 部分可用 | 缺少 `VITE_DCLOUD_APPID`，导致打包命令被 CLI 拦截 |
| **Android SDK / `adb` / 模拟器** | `adb: NOT_FOUND` | 否（未在 PATH） | **BLOCKED** | 缺少 Android SDK / `adb` 与真机或模拟器 |
| **iOS / Xcode** | Windows 环境不支持 | 否 | **BLOCKED** | 需要 macOS + Xcode + Apple 开发者证书/模拟器 |
| **HarmonyOS SDK / `hdc`** | `hdc: NOT_FOUND` | 否 | **BLOCKED** | 缺少 DevEco Studio / `hdc` 及 `VITE_HARMONY_*` 签名配置 |
| **微信开发者工具** | 默认路径未检测到 `cli.bat` | 否 | **BLOCKED** | 缺少微信开发者工具 CLI 与 `VITE_WX_APPID` |
| **支付宝开发者工具** | `minidev: NOT_FOUND` | 否 | **BLOCKED** | 缺少 `minidev` / 支付宝 IDE 与 `VITE_ALIPAY_APPID` |

---

## 2. DCloud AppID 与环境配置核查

- **`.env.local`**：不存在（仅仓库模板 `.env.local.example`）。
- **`manifest.json`**：`"appid": ""`（由 `manifest.config.ts` 读取 `env.VITE_DCLOUD_APPID || ''` 生成）。
- **影响**：`scripts/build-h5.mjs` 调用 `E:\HBuilderX\cli.exe` 执行 H5 打包时，因缺少有效 `appid` 报错 `15:05:11.774 appid 不存在，请在 manifest.json 中重新获取` 并中止，**H5 构建与浏览器实测均处于 BLOCKED 状态**。
- **需用户补充的配置项**（写入本地 `.env.local`，不提交仓库）：
  - `VITE_DCLOUD_APPID=<你的 DCloud AppID>`
  - `VITE_WX_APPID=<你的微信小程序 AppID>`（微信端）
  - `VITE_ALIPAY_APPID=<你的支付宝小程序 AppID>`（支付宝端）
  - `VITE_HARMONY_BUNDLE_NAME` / `VITE_HARMONY_*`（鸿蒙签名端）
