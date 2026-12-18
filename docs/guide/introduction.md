# 介绍

`uni-app-vapor` 是一套面向 **uni-app X** 的现代开发模板，目标是把原生渲染、工程规范、业务基础设施和 AI 协作能力组合成可直接开工的项目底座。

> 一套代码运行到 Android、iOS、鸿蒙、H5、微信小程序与支付宝小程序。

## 技术栈

| 类别 | 技术 | 说明 |
| :--- | :--- | :--- |
| 框架 | uni-app X | 原生渲染，Vapor Only 模式 |
| 语言 | TypeScript + UTS | 业务全量 TypeScript，`uni_modules/` 边界保留 UTS |
| UI 框架 | Vue 3 | Composition API + `<script setup lang="ts">` |
| 组件库 | Wot UI X | 跨端 UI 组件库，配合 `src/components/` 公共组件体系 |
| 构建 | Vite 5 | 快速启动与热更新 |
| 样式 | Tailwind CSS v4 | 原子化样式 + Design Tokens + SCSS |
| 路由 | `route-bestX` | 对标 Vue Router 4 的路由与守卫体系 |
| 请求 | `request-bestX` | 请求实例、拦截器、缓存、`useQuery` / `useMutation` |
| 状态 | Pinia | 官方 Pinia Vapor + 统一持久化 |
| 国际化 | `lime-i18n` | 中英文语言包与运行时切换 |
| 列表 | `z-paging-x` | 原生下拉刷新、分页与嵌套滚动 |

## 内置能力

- 自定义 TabBar：5 种运行模式、2 种 UI 形态（含中部 AI 智能助手入口）、角标与中间鼓包按钮。
- 文件路由：自动扫描 `src/pages`、`src/sub`，通过 `definePage` 声明页面元数据。
- 路由守卫：登录、维护、权限编排与 TabBar 页面拦截。
- 请求体系：多域名实例、Token 注入、统一错误处理、上传下载与流式请求。
- 状态管理：全端统一使用官方 Pinia Vapor 与持久化能力。
- 主题与设计系统：`theme.json`、`src/ui/tokens/design_tokens.json` 与 `scripts/generate-tokens.mjs` 协同管理亮色 / 暗色主题与 Wot UI X 映射。
- 工程化：ESLint、Stylelint、TypeScript、Vitest、Husky、Release 与包体积检查。
- AI 原生：内置 `uni-app-vapor-skill`，约束 UTS、页面、请求、路由和 TabBar 写法。

## 支持平台

| 平台 | 状态 | 说明 |
| :--- | :---: | :--- |
| Android | ✅ | Vapor / VDOM，原生 App |
| iOS | ✅ | Vapor / VDOM，需 macOS + Xcode |
| HarmonyOS | ✅ | 需 DevEco Studio |
| H5 | ✅ | 支持 Docker + Nginx 部署 |
| 微信小程序 | ✅ | HBuilderX 发行 |
| 支付宝小程序 | ✅ | HBuilderX 5.31+ |

## 分支说明

| 分支 | 定位 |
| :--- | :--- |
| `main` | 模板主线：Vapor Only + TypeScript + Wot UI X + 完整设计系统 |
| `vapor-ts` | 当前开发演进分支，与 `main` 基线一致 |

新项目建议直接基于 `main` 创建业务分支；模板自身的演进迭代在 `vapor-ts` 进行。

## 下一步

- 第一次运行项目：[快速开始](/guide/getting-started)
- 配置底部导航：[TabBar 专题](/guide/tabbar)
- 页面跳转与守卫：[路由篇](/guide/route)
- 对接服务端：[请求篇](/guide/request)
- 生成接口类型：[自动生成接口](/guide/api-generator)
- 准备上线：[运行发布](/guide/release)

