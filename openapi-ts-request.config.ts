import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'openapi-ts-request';

// 优先加载本地私有环境变量 .env.local（已被 .gitignore 忽略，防止敏感 token 泄露到 Git）
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envLocalPath);
}

/**
 * openapi-ts-request 配置文件
 *
 * 支持多服务（Apifox / Swagger）多源代码生成配置。
 * 运行 `pnpm api:gen` 即可批量生成各服务的强类型 API 代码。
 *
 * 官方文档: https://github.com/openapi-ui/openapi-ts-request
 */
export default defineConfig([
  // ----------------------------------------------------
  // 1. 主服务示例 (Apifox) -> 输出到 src/api/generated/main
  //    请在 .env.local 中填写 APIFOX_PROJECT_ID 与 APIFOX_TOKEN
  // ----------------------------------------------------
  {
    apifoxConfig: {
      projectId: process.env.APIFOX_PROJECT_ID || '',
      apifoxToken: process.env.APIFOX_TOKEN || ''
    },
    serversPath: './src/api/generated/main',
    requestLibPath: '@/src/http/openapi.ts',
    // 指向主服务 http（走 /api）
    requestImportStatement: 'import { request, buildBodyRequestConfig } from \'@/src/http/openapi.ts\';\nimport type { OpenApiRequestOptions } from \'@/src/http/openapi.ts\';',
    requestOptionsType: 'OpenApiRequestOptions',
    isCamelCase: true
  },

  // ----------------------------------------------------
  // 2. 副服务示例 (Swagger / OpenAPI) -> 输出到 src/api/generated/secondary
  // ----------------------------------------------------
  {
    // Swagger 可以是后端的在线 json 地址，也可以是本地 swagger.json 文件
    schemaPath: 'https://petstore.swagger.io/v2/swagger.json',
    serversPath: './src/api/generated/secondary',
    requestLibPath: '@/src/http/openapi.ts',
    // 部署在副服务器，直接绑定 secondaryRequest（走 /api-secondary）
    requestImportStatement: 'import { secondaryRequest as request, buildBodyRequestConfig } from \'@/src/http/openapi.ts\';\nimport type { OpenApiRequestOptions } from \'@/src/http/openapi.ts\';',
    requestOptionsType: 'OpenApiRequestOptions',
    isCamelCase: true
  }
]);
