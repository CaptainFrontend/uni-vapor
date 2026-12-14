# src/store 状态管理（Vapor Only + TypeScript）

本项目已统一采用 **Vapor Only + TypeScript** 状态管理方案，所有端（App Vapor / HarmonyOS / Web / 小程序）共用同一套官方 Pinia + `pinia-plugin-persistedstate` 实现。

## 目录结构

```text
src/store/
├── index.ts        # 唯一公共导出门面
├── pinia.ts        # Pinia 实例与跨端持久化插件配置
├── types.ts        # 全局 Store 类型定义（唯一真源）
└── modules/        # 各业务模块 Store（app / font / i18n / modal / theme / token / user）
```

## 使用规范

1. 业务代码统一从 `@/src/store/index.ts` 导入 Store 与类型（如 `useThemeStore`、`useTokenStore`）。
2. 新增 Store 时，在 `src/store/types.ts` 定义类型，在 `src/store/modules/<name>.ts` 实现，并在 `src/store/index.ts` 统一 `export *`。
3. 持久化前缀统一为 `pinia:<id>`，底层自动适配 `uni.getStorageSync` / `uni.setStorageSync`。
