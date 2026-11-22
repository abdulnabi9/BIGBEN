# Open-Source Technology Evaluation & Architecture Decisions
**Project:** BIGBEN Designs Limited  
**Official Domain:** `https://bigbendesigns.co.uk`  
**Date:** November 2026  
**Status:** Approved for Production Architecture  

---

## 1. Technology Evaluation Matrix

Each candidate library and framework was evaluated against strict criteria:
1. Active maintenance, security release velocity, and GitHub community health.
2. Open-source licence compatibility (MIT, Apache 2.0, or BSD).
3. First-class TypeScript support and bundle size efficiency.
4. Production readiness, WCAG 2.2 accessibility compliance, and Next.js App Router synergy.

| Technology | Repository | Licence | Maintenance & Release Status | Decision | Primary Architectural Justification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Next.js (App Router)** | `vercel/next.js` | MIT | Hyper-active (v15.x / React 19 compatible, Turbopack) | **Adopted** | Unrivalled SSR/SSG, native metadata API, automatic image/font optimisation, streaming, and edge Route Handlers. |
| **React** | `facebook/react` | MIT | Active standard | **Adopted** | Modern declarative UI, React Server Components (RSC) to minimise client JavaScript overhead. |
| **TypeScript** | `microsoft/TypeScript` | Apache-2.0 | Standard | **Adopted** | Compile-time type safety across form schemas, portfolio data, package structures, and API payloads. |
| **Tailwind CSS** | `tailwindlabs/tailwindcss` | MIT | Hyper-active | **Adopted** | Zero-runtime CSS extraction, consistent design tokens, effortless responsive breakpoints, and dark/light system harmony. |
| **shadcn/ui** | `shadcn-ui/ui` | MIT | Industry standard pattern | **Adopted** | Accessible primitives built on Radix UI; code is owned directly in `components/ui` without vendor lock-in or bloated npm packages. |
| **Motion** | `motiondivision/motion` | MIT | Modern rebranded Framer Motion | **Adopted** | High-performance hardware-accelerated declarative animations with full `prefers-reduced-motion` compliance. |
| **Lucide React** | `lucide-icons/lucide` | ISC | Active standard (community fork of Feather) | **Adopted** | Tree-shakeable, clean, visually balanced icons matching British editorial aesthetic. |
| **React Hook Form** | `react-hook-form/react-hook-form` | MIT | Highly active, lightweight | **Adopted** | Uncontrolled form architecture preventing unnecessary re-renders in multi-step quote wizard. |
| **Zod** | `colinhacks/zod` | MIT | De-facto standard | **Adopted** | Unified schema declaration providing client-side form validation and server-side Route Handler protection. |
| **Resend** | `resend/resend-node` | MIT | Official SDK | **Adopted** | Modern transactional email API with top-tier UK/EU delivery rates and DKIM/SPF support. |
| **Supabase** | `supabase/supabase-js` | Apache-2.0 | Standard Postgres BaaS | **Architected (Optional Tier)** | Ready adapter for persistent lead tracking and dynamic portfolio updates without requiring premature database overhead. |
| **Playwright** | `microsoft/playwright` | Apache-2.0 | Industry benchmark | **Adopted** | Reliable cross-browser (Chromium, WebKit, Firefox) end-to-end automation and visual regression testing. |
| **axe-core** | `dequelabs/axe-core` | MPL-2.0 | Golden standard for accessibility | **Adopted** | Automated WCAG 2.2 AA testing integration directly in Playwright test suites. |

---

## 2. Detailed Technical Decisions & Trade-off Analysis

### 2.1 Next.js App Router vs. Traditional Single Page Application (SPA)
- **Decision:** Next.js App Router with React Server Components (RSC).
- **Rationale:** A digital creative agency website must achieve perfect SEO crawlability and sub-second First Contentful Paint (FCP). With RSC, 85%+ of page layout, service catalogues, package details, and portfolio grids are pre-rendered at build time or on the edge with zero client-side JavaScript cost. Only interactive micro-components (the multi-step quotation wizard, mobile navigation drawer, and portfolio category filter) ship client JavaScript.

### 2.2 Motion (Framer Motion) Animation Strategy
- **Decision:** Use Motion for subtle editorial choreography, scroll-linked progress indicators, and interactive micro-states.
- **Constraints:**
  - Strict adherence to `prefers-reduced-motion` media queries.
  - No continuous heavy canvas animations that drain mobile battery.
  - Entrance animations are restricted to gentle translateY (8-16px) and opacity fades with spring physics (`damping: 24, stiffness: 200`).

### 2.3 Form Validation & Lead Management Architecture
- **Decision:** Uncontrolled multi-step form managed via `react-hook-form` with `@hookform/resolvers/zod`.
- **Validation Pipeline:**
  1. **Client-Side:** Real-time step validation, friendly inline error guidance, UK phone format checking, and valid email format.
  2. **URL Parameter Pre-population:** Detects `?service=` and `?package=` query strings to pre-select checkboxes.
  3. **Server-Side (`/api/quote`):** Zod re-validation of payload, honeypot spam protection, rate limiting headers, and Resend transactional notification dispatch to `hello@bigbendesigns.co.uk`.

### 2.4 State Management Strategy
- **Decision:** No redundant global state libraries (Redux, Zustand, MobX).
- **Rationale:** Next.js App Router searchParams and local React state are sufficient. Minimises bundle size and keeps architecture straightforward and maintainable.

### 2.5 Asset Architecture (Aisha Collaboration Ready)
- **Decision:** Decoupled static data configurations (`data/portfolio.ts`, `data/services.ts`, `data/packages.ts`) combined with organized asset directory hierarchies (`public/assets/portfolio/...`).
- **Benefit:** Aisha can drop new AI videos, Instagram Reels, and Photoshop mockup assets into designated folders and append structured JSON/TypeScript entries without needing to alter component code or page templates.

---

## 3. Production Dependency Manifest

```json
{
  "dependencies": {
    "next": "15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.468.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.5",
    "framer-motion": "^11.14.0",
    "react-hook-form": "^7.54.0",
    "zod": "^3.24.1",
    "@hookform/resolvers": "^3.9.1",
    "resend": "^4.0.1"
  },
  "devDependencies": {
    "typescript": "^5.7.2",
    "@types/node": "^22.10.1",
    "@types/react": "^19.0.1",
    "@types/react-dom": "^19.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.16.0",
    "eslint-config-next": "15.1.0",
    "@playwright/test": "^1.49.1",
    "@axe-core/playwright": "^4.10.1"
  }
}
```
*(Dependencies will be installed and version-locked via `package.json`.)*

