# 接口层与联调规范（Development API）

> 详细指南另见：[docs/guide/request.md](../guide/request.md)、[docs/guide/api-generator.md](../guide/api-generator.md) 及 `.agents/skills/uni-app-vapor-skill/references/6-api-spec.md`、`10-http-spec.md`。

## 1. 三层调用边界

```text
页面 / 业务组件（.uvue）
  └─ 调用 useQuery / useMutation / useQueryClient（@/uni_modules/request-bestX/index.uts）
      └─ 调用业务模块接口函数（src/api/<module>/<file>.ts）
          └─ 调用 HTTP 实例（src/http/index.ts：http / secondaryHttp）
```

- 页面与组件不得绕过 `src/api/<module>/` 直接调用底层 `uni.request`。
- 页面目录下严禁出现 `mock.ts` / `mock.uts`，Mock 与真实请求切换在接口层或 `mock/` 目录完成，接口函数签名保持冻结。

## 2. 目录与类型组织

- 按业务域建目录：`src/api/<module>/`，同一业务域多个页面共享该模块目录，不按页面重复建目录。
- 跨 2 个以上文件复用的请求/响应类型拆入 `src/api/<module>/types.ts`（零依赖叶子文件，仅含 `type`）。
- 支持通过 `pnpm api:gen`（OpenAPI / Apifox）自动生成强类型客户端。

## 3. 错误处理与鉴权

- 统一通过 `src/http/index.ts` 拦截器注入 Token、处理 401 重定向与错误归一化。
- Promise 异步拒绝分支优先使用 `try / catch`（`async/await`）或双参 `.then(onFulfilled, onRejected)`，避免跨端 UTS 链式 `.catch()` 兼容问题。
- 所有用户可见提示统一走 `useToast()`（`@/src/components/AppToast/useToast.ts`）。
