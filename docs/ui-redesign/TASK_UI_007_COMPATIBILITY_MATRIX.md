# TASK-007 公共组件跨端兼容性矩阵 (`TASK_UI_007_COMPATIBILITY_MATRIX.md`)

> **严格实证规则**：仅依据实际编译与运行结果标记 `PASS` / `FAIL` / `BLOCKED` / `NOT_APPLICABLE`；禁止由静态代码推断 `PASS`。

---

## 1. 全端组件实机兼容性矩阵

| 组件 | H5 | 微信 | 支付宝 | Android | iOS | HarmonyOS | 备注（实测阻塞与前置依赖） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `AppText` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 均待对应端环境与 AppID 就绪后实测；注：`lines` 多行截断需重点核查各端渲染 |
| `AppCard` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 依赖 `rounded-ui-lg` 与 `--ui-*` 变量 |
| `AppSection` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | — |
| `AppIcon` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 微信端需实测 `uniicons.ttf` `loadFontFace` 表现 |
| `AppBadge` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | — |
| `AppDivider` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | — |
| `AppEmptyState` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | — |
| `AppLoading` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 内部复用 `wd-loading` |
| `AppErrorState` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | — |
| `AppToast` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 单元测试已验证状态流，实机浮层层级待测 |
| `NavBar` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 需实测微信胶囊按钮与 iOS/鸿蒙状态栏高度 |
| `NestedScroll` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 需实测滚动吸顶 |
| `TabbarMaskModal` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 需实测自定义 TabBar 遮罩穿透 |
| `wd-button` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 支付宝端 `wot-ui-x` 未声明支持，风险高 |
| `wd-input` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 支付宝端 `wot-ui-x` 未声明支持，风险高 |
| `wd-textarea` | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | 支付宝端 `wot-ui-x` 未声明支持，风险高 |
