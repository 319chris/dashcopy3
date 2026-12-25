# Test and CI Notes

[English](README.md) · [简体中文](README.zh-CN.md)

This directory records the project's test strategy, CI checks, and verification results.

## Current phase: first-stage quality gates

The first stage contains three checks:

```text
npm ci
  ↓
npm run lint
  ↓
npm run typecheck
  ↓
npm run build
```

The GitHub Actions workflow is:

```text
.github/workflows/ci.yml
```

It runs on:

- Pull requests
- Pushes to `main`

## Why these checks are in the first stage

### `npm ci`

Installs the exact dependency versions from `package-lock.json`. CI should not resolve a different dependency tree from a developer's machine.

### `npm run lint`

Checks ESLint rules and common code problems. It is fast, deterministic, and does not require a browser or database, so it is a useful early merge gate.

### `npm run typecheck`

Runs `next typegen && tsc --noEmit`. `next typegen` generates Next.js route and layout helper types, such as `LayoutProps`, before TypeScript checks the project. This keeps type checking independent from local `.next` artifacts.

### `npm run build`

Verifies that Next.js can produce a production build, including App Router, Server Components, Route Handlers, Proxy, TypeScript, and CSS integration. It answers whether this code is in a deployable state at a basic level.

## CI environment variables

CI uses placeholder public Supabase URL and publishable key values only so that Next.js can build.

Never put these values in the workflow or browser code:

- Supabase service-role key
- Database passwords
- Production private credentials

The local `.env.local` file remains ignored and uncommitted.

## First-stage verification record

Verification date: 2026-12-24

| Check | Result | Notes |
| --- | --- | --- |
| `npm ci` | Passed | Dependencies installed; npm reported 8 development dependency vulnerabilities, while the production-only audit reported 0 vulnerabilities |
| `npm run lint` | Passed | ESLint passed |
| `npm run typecheck` | Passed | Next.js types were generated before TypeScript checking |
| `npm run build` | Passed | Next.js 16.5.3 compiled, type-checked, and generated the routes |

### Current first-stage status

The first-stage CI is green. Next.js was upgraded from 16.4.3 to 16.5.3, removing the security check that previously blocked the production build.

The production dependency audit currently reports 0 vulnerabilities. Development dependency findings remain a separate security-maintenance task.

### Remote CI fix record

The first GitHub Actions run after the security upgrade failed during `typecheck` with `Cannot find name 'LayoutProps'`. A clean GitHub checkout did not have local `.next` artifacts, while Next.js generates `LayoutProps` as a global helper type.

The `typecheck` script was changed to:

```bash
next typegen && tsc --noEmit
```

This makes CI generate the Next.js types before running TypeScript checks.

## Later phases

Add future checks as the corresponding business risks appear:

1. Add unit tests when pure business functions are introduced.
2. Add Supabase migration and RLS tests when company and member data is connected to the Dashboard.
3. Add a small Playwright smoke suite when key cross-page flows are stable.
4. Add secret scanning, dependency checks, and staging verification before release.
