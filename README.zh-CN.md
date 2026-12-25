# dashcopy3

一个基于 Next.js 和 Supabase 的应用，当前已经完成认证基础设施和多租户数据基础。

[English](README.md) · [简体中文](README.zh-CN.md)

## 当前状态

已经实现：

- 邮箱密码注册和登录
- Supabase 邮箱回调及 PKCE session 交换
- 服务端 Session 处理和受保护路由
- 基础 Dashboard 页面及当前用户显示
- 公司、成员和 onboarding 多租户数据表
- 面向租户读取权限的 Row Level Security 策略
- GitHub Actions CI：依赖安装、Lint、类型检查和生产构建

尚未实现：完整业务 Dashboard、公司 onboarding、成员管理和产品配置。

## 技术栈

- Next.js 16.5.3
- React 19
- TypeScript
- Supabase Auth 和 PostgreSQL
- Tailwind CSS
- GitHub Actions

## 本地开发

安装依赖：

```bash
npm ci
```

创建 `.env.local`，填入当前 Supabase 环境的公开变量：

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

启动开发服务器：

```bash
npm run dev
```

## 质量检查

运行和 CI 相同的检查：

```bash
npm run lint
npm run typecheck
npm run build
```

`typecheck` 会先运行 `next typegen`，确保全新 checkout 也能生成 Next.js 所需的路由和布局类型。

## 项目结构

```text
app/                         Next.js 路由和页面
app/auth/callback/           Supabase 邮箱回调
lib/supabase/                浏览器端、服务端和 Proxy 客户端
supabase/migrations/         数据库结构和 RLS 策略
tests/                       CI 和测试文档
.github/workflows/           GitHub Actions 工作流
```

## 文档

- [Test and CI notes（英文）](tests/README.md)
- [测试与 CI 说明](tests/README.zh-CN.md)
- [English project overview](README.md)
