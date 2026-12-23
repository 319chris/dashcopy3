# 测试与 CI 记录

这个目录用于记录项目的测试策略、CI 检查和每个阶段的验证结果。

## 当前阶段：第一阶段基础质量门禁

第一阶段只做三项检查：

```text
npm ci
  ↓
npm run lint
  ↓
npm run typecheck
  ↓
npm run build
```

对应的 GitHub Actions 配置是：

```text
.github/workflows/ci.yml
```

它会在以下场景运行：

- Pull Request
- push 到 `main`

## 为什么第一阶段先做这些

### `npm ci`

使用 `package-lock.json` 精确安装依赖，确保本地和 CI 使用同一组依赖版本。CI 不应该因为重新解析依赖范围而产生不可预测的结果。

### `npm run lint`

检查 ESLint 规则和明显的代码问题。它不需要启动浏览器或数据库，执行速度快、结果稳定，适合作为最早的合并门禁。

### `npm run typecheck`

通过 `next typegen && tsc --noEmit` 验证 TypeScript 类型。`next typegen` 先生成 Next.js 的路由和布局全局类型（例如 `LayoutProps`），再由 `tsc` 检查项目类型。这样在 GitHub 的全新 checkout 中也不会依赖本地残留的 `.next` 生成物。

### `npm run build`

验证 Next.js 是否能够完成生产构建，包括 App Router、Server Component、Route Handler、Proxy、TypeScript 和 CSS 等集成部分。它回答的是“这份代码是否具备被部署的基本条件”。

## 为什么第一阶段暂时不加入 Playwright

当前项目的业务页面还很少，主要逻辑是 Supabase 认证和路由保护。Playwright 需要浏览器、认证环境和更复杂的测试数据准备，维护成本高于当前收益。

等登录、注册、公司 onboarding 等跨页面流程稳定后，再考虑增加少量核心 smoke test，而不是现在就把 Playwright 作为第一阶段门禁。

## 为什么第一阶段暂时不加入数据库测试

数据库 RLS 对这个多租户项目非常重要，但完整测试需要准备多个用户、公司和成员关系。它应该在公司数据真正接入 Dashboard、开始实现写入流程时加入，重点验证不同租户之间的数据隔离。

## CI 环境变量策略

CI 使用占位的公开 Supabase URL 和 publishable key，只为了让 Next.js 完成构建。

不要把以下内容放进 CI 文件或前端代码：

- Supabase service-role key
- 数据库密码
- 生产环境私密凭据

项目本地的 `.env.local` 继续保持未提交状态。

## 第一阶段执行记录

执行日期：2026-12-24

| 检查 | 结果 | 说明 |
| --- | --- | --- |
| `npm ci` | 通过 | 依赖安装成功；npm 报告 8 个开发依赖漏洞，生产依赖 audit 为 0 个漏洞 |
| `npm run lint` | 通过 | ESLint 检查通过 |
| `npm run typecheck` | 通过 | `tsc --noEmit` 检查通过 |
| `npm run build` | 通过 | Next.js 16.5.3 完成编译、TypeScript 检查和路由生成 |

### 第一阶段当前状态

第一阶段 CI 已经全绿。Next.js 已从 16.4.3 升级到 16.5.3，之前阻断 production build 的安全检查已经解除。

生产依赖 audit 当前为 0 个漏洞。开发依赖仍有 npm audit 报告，需要在后续安全维护阶段单独处理，不让它掩盖第一阶段的构建和代码质量结果。

### 远端 CI 修复记录

安全升级后的第一次 GitHub Actions 运行在 `typecheck` 步骤失败，错误是 `Cannot find name 'LayoutProps'`。原因是 GitHub 使用全新 checkout，没有本地 `.next` 生成物，而 Next.js 的 `LayoutProps` 属于需要先生成的全局类型。

已将 `typecheck` 脚本改为：

```bash
next typegen && tsc --noEmit
```

这样 CI 会先生成 Next.js 类型，再执行 TypeScript 检查，不依赖开发机残留文件。

## 后续阶段

第一阶段通过后，再按实际业务风险逐步增加：

1. 纯业务函数出现后，增加单元测试。
2. 公司和成员数据接入后，增加 Supabase migration / RLS 测试。
3. 关键跨页面流程稳定后，增加少量 Playwright smoke test。
4. 准备上线时，再增加 secret scanning、依赖漏洞检查和 staging 验证。
