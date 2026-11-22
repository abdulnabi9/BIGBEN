---
name: nextjs-engineering
description: Production Next.js App Router engineering standards, server component boundaries, and type safety for BIGBEN Designs Limited.
---

# Next.js Engineering Skill — BIGBEN Designs Limited

## 1. Architectural Principles
- **React Server Components (RSC) by Default:** Keep page wrappers, static content, SEO structured data, and layouts server-rendered.
- **Client Boundaries (`"use client"`):** Isolate client boundaries strictly to micro-components: interactive multi-step quotation form, mobile drawer menu, and client-side portfolio filtering.
- **Strict TypeScript:** Zero `any` types. All data models (`Service`, `Package`, `PortfolioItem`, `QuoteRequest`) must have full TypeScript interfaces.

## 2. Directory Structure Conventions
```
app/
├── (marketing)
│   ├── page.tsx
│   ├── services/page.tsx
│   ├── packages/page.tsx
│   ├── portfolio/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms/page.tsx
│   └── cookies/page.tsx
├── api/quote/route.ts
├── layout.tsx
├── sitemap.ts
└── robots.ts
```

## 3. Execution Checklist
- [ ] Use Next.js `Image` component with explicit dimensions or fill, responsive `sizes`, and WebP/AVIF output.
- [ ] Route Handlers must validate incoming request payloads with Zod and sanitize headers.
- [ ] Centralize reusable static content in `data/` instead of hardcoding text into page components.
- [ ] Pass `npm run build` and `npx tsc --noEmit` without warnings or type errors.

