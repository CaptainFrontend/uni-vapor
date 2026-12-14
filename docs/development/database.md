# 数据结构与本地持久化规范（Development Database & Storage）

> 说明：本仓库为纯前端跨端应用（uni-app X Vapor Only），不包含后端关系型数据库；本文件定义前端数据建模、Pinia 状态持久化与本地存储规范。若后续接入后端数据库（如 PostgreSQL / MySQL / SQLite），请在此补充表结构与迁移规范。

## 1. 数据契约建模规范

- **一律使用 `type`**：所有实体、DTO、查询参数与页面状态结构严禁使用 `interface`，统一使用 `type` 类型别名。
- **显式空值**：可空字段统一使用 `T | null`，避免依赖 `undefined` 隐式真值判断。
- **类型下沉**：单文件私有类型内联定义；跨 2 个及以上文件共享的类型下沉到对应模块的 `types.ts` 零依赖叶子文件。

## 2. 状态分层与归属

| 数据类型 | 归属位置 | 持久化方式 | 说明 |
| :--- | :--- | :--- | :--- |
| 服务端业务数据 | `src/api/<module>/` + `useQuery` / `useMutation` | 查询缓存（内存） | 禁止在页面组件内 `ref([...])` 硬编码假数据 |
| 全局客户端状态（主题、字号、登录态、语言） | `src/store/`（Pinia 3） | `uni.setStorageSync` / Pinia 持久化 | 严禁直接调用浏览器 `localStorage` |
| 页面级瞬时 UI 状态 | 页面 `.uvue` 内 `ref` / `computed` | 不持久化 | 随页面销毁自动释放 |

## 3. 跨端本地存储红线

- 统一使用 `uni.getStorageSync` / `uni.setStorageSync` / `uni.removeStorageSync`，严禁在跨端代码中裸用 `localStorage` / `sessionStorage`。
- 禁止在本地存储或日志中明文写入高敏感凭证（如私钥、完整密码）。
