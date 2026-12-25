# dashcopy3

Next.js application with Supabase authentication and a multi-tenant data foundation.

[English](README.md) · [简体中文](README.zh-CN.md)

## Current status

Implemented:

- Email/password sign-up and sign-in
- Supabase email callback and PKCE session exchange
- Server-side session handling and protected routes
- Initial Dashboard route with authenticated user display
- Tenant tables for companies, members, and onboarding
- Row Level Security policies for tenant reads
- GitHub Actions CI for dependency installation, linting, type checking, and production builds

The business Dashboard, company onboarding, member management, and product configuration are not implemented yet.

## Stack

- Next.js 16.5.3
- React 19
- TypeScript
- Supabase Auth and PostgreSQL
- Tailwind CSS
- GitHub Actions

## Local development

Install dependencies:

```bash
npm ci
```

Create `.env.local` with the public Supabase values for your environment:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

Start the development server:

```bash
npm run dev
```

## Quality checks

Run the same checks used by CI:

```bash
npm run lint
npm run typecheck
npm run build
```

`typecheck` runs `next typegen` before TypeScript so a clean checkout has the generated Next.js route and layout types it needs.

## Project structure

```text
app/                         Next.js routes and pages
app/auth/callback/           Supabase email callback
lib/supabase/                Browser, server, and Proxy clients
supabase/migrations/         Database schema and RLS policies
tests/                       CI and test documentation
.github/workflows/           GitHub Actions workflows
```

## Documentation

- [Test and CI notes](tests/README.md)
- [测试与 CI 说明（中文）](tests/README.zh-CN.md)
- [中文项目说明](README.zh-CN.md)
