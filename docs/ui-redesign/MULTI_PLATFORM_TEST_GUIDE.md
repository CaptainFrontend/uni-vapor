# 多端实机兼容性验收操作指南 (`MULTI_PLATFORM_TEST_GUIDE.md`)

> **适用工程**：`F:\project\hxxt-templates\uni-app-vapor`（`vapor-ts`）

---

## 1. 解除 BLOCKED 的前置准备

1. 复制 `.env.local.example` 为 `.env.local`（已被 `.gitignore` 忽略），填入：
   - `VITE_DCLOUD_APPID`（H5 / App / 全端基础必须）
   - `VITE_WX_APPID`（微信小程序必须）
   - `VITE_ALIPAY_APPID`（支付宝小程序必须）
   - `VITE_HARMONY_*`（鸿蒙签名包可选）
2. 安装并启动对应端 IDE/工具：微信开发者工具（开启服务端口）、支付宝开发者工具、Android Studio/真机（`adb devices` 可见）、DevEco Studio（鸿蒙）、macOS Xcode（iOS）。

---

## 2. 分端验收命令与必查页面清单

```bash
pnpm build:h5         # H5 生产构建验证
pnpm dev              # H5 浏览器交互走查
pnpm dev:mp-weixin    # 微信小程序编译与真机预览
pnpm dev:mp-alipay    # 支付宝小程序编译与 Wot UI X 边界核查
pnpm dev:app-android  # Android 真机/模拟器运行
pnpm dev:app-ios      # iOS 真机/模拟器运行（需 macOS）
pnpm dev:app-harmony  # HarmonyOS 真机/模拟器运行
```

- **14 个必查页面**：`index`、`basic`、`function`、`ai`、`me`、`capabilities`、`design-system`、`components`、`form`、`list`、`detail`、`login`、`privacy`、`webview`。
- **重点核查项**：Light/Dark 主题同步、`wd-input`/`wd-textarea`/`wd-button` 交互、`AppText` `lines` 截断、安全区 `pb-safe`、微信小程序 `uniicons.ttf` 加载与任意值类名样式。
