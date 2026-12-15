# 公共组件 API 设计规范 (`COMPONENT_API_GUIDELINES.md`)

---

## 1. 类型与脚本规范
1. **统一使用 TypeScript**：`<script setup lang="ts">`，严禁在业务组件中使用 `<script setup lang="uts">`。
2. **禁用 `interface`**：所有 Props/Events/数据结构类型定义一律使用 `type`。
3. **禁止滥用 `any`**：所有对外暴露的方法、事件与预设选项必须有明确联合类型或结构类型。
4. **模板防错约束**：
   - 严禁手写 HTML 标签（`div`/`span` 等），一律使用 `<view>` / `<text>`；
   - `<template>` 中读取属性必须写 `props.xxx` 或收敛为 `computed`；
   - `v-if` / `v-show` 严禁写复合 `&&`/`||` 表达式；
   - 严禁在 `.uvue` 中使用 `gap-*` / `space-*` 工具类（使用 `mr-*`/`mb-*`/`mt-*`）。

## 2. Props、Events 与 Slots 约定
- **Props**：优先使用语义化枚举（如 `variant`、`tone`、`preset`、`mode`），避免堆砌大量布尔开关；默认尺寸需满足移动端 `>= 44px` 可点击热区。
- **Events**：语义化动词命名（如 `@retry`、`@action`、`@click`）；禁用状态下内部拦截事件，不向外触发。
- **Slots**：提供默认内容插槽及必要的结构扩展插槽（如 `AppCard` 的 `#header`、`#extra`、`#footer`）。
- **样式**：背景/边框/文字全部通过 `--ui-*` 变量与 `SEMANTIC_TOKENS` 驱动，自动适配 Light / Dark 双主题。
