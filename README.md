# BIGBEN Designs Limited — Premium UK Digital Creative Agency Website

Official domain: **[https://bigbendesigns.co.uk](https://bigbendesigns.co.uk)**  
Company Registration No.: **13798421** (Registered in England & Wales • Incorporated 13 December 2021)  
Official Business Email: **[hello@bigbendesigns.co.uk](mailto:hello@bigbendesigns.co.uk)**  

---

## 1. Project Overview

This repository contains the complete, production-grade website and quotation architecture for **BIGBEN Designs Limited**, a 100% online British creative and digital engineering agency.

The platform is engineered to compete visually and commercially with premier UK boutique agencies (such as KOTA, Deep, and Wildish & Co.), combining sophisticated typography, high-performance Next.js 15 App Router architecture, subtle Motion choreography, and an interactive 4-step quotation generator.

---

## 2. Core Service Pillars & Architecture

1. **Web & App Development (`/services#web-app`):**
   - Bespoke business websites, e-commerce storefronts, custom web apps, and contactless QR digital restaurant menus.
2. **AI Video & Social Media Growth (`/services#ai-video`):**
   - Studio-grade AI promotional videos, lifelike synthetic spokespersons, multilingual video dubbing, and 9:16 Instagram Reels & TikTok vertical content.
3. **Graphic & Print-Ready Design (`/services#graphic-design`):**
   - Vector logos, brand identity manuals, business cards, restaurant menus, and marketing collateral.
   - *Clear statutory notice:* Supplied exclusively as high-resolution print-ready digital files (300 DPI CMYK PDFs). Physical printing is not included.
4. **SEO & Digital Visibility (`/services#seo`):**
   - Technical crawlability audits, semantic schema markups, and Google Business Profile local dominance.
5. **CV & Career Transformation (`/services#cv-career`):**
   - ATS-compliant machine-readable CVs, executive cover letters, LinkedIn profile rewrites, and Photoshop headshot retouching.

---

## 3. Technology Stack

- **Framework:** Next.js 15 (App Router with React Server Components)
- **UI Library:** React 19 + TypeScript
- **Styling:** Tailwind CSS + custom brand tokens (Deep Navy `#070B14`, Royal Blue `#2563EB`, British Amber/Orange `#F97316`)
- **Animation:** Framer Motion / Motion (WCAG `prefers-reduced-motion` compliant)
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod (client & server-side validation)
- **Transactional Email:** Resend API integration (`/api/quote`)
- **Testing:** Playwright E2E + axe-core accessibility auditing

---

## 4. Local Development Setup

### Prerequisites
- Node.js `v20.x` or `v22.x`
- npm `v10.x` or `v11.x`

### Installation
```bash
# 1. Clone repository and navigate to folder
cd bigbendesigns

# 2. Install dependencies
npm install

# 3. Configure local environment variables
cp .env.example .env.local

# 4. Start local development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 5. Verification Commands

```bash
# Type check all TypeScript files
npm run typecheck   # (npx tsc --noEmit)

# Run Next.js production build
npm run build

# Run automated Playwright tests
npm run test:e2e
```

---

## 6. Project Documentation Index

- **Competitor Analysis & Strategy:** [`research/competitor-analysis.md`](research/competitor-analysis.md)
- **Technology Evaluation & Decisions:** [`research/technology-decisions.md`](research/technology-decisions.md)
- **Creative Content Handover Guide (for Aisha):** [`docs/content-handover.md`](docs/content-handover.md)
- **Quality Assurance & Testing Report:** [`docs/qa-report.md`](docs/qa-report.md)
- **Production Deployment & Hosting Blueprint:** [`docs/deployment-guide.md`](docs/deployment-guide.md)
- **Workspace Engineering Constraints:** [`AGENTS.md`](AGENTS.md)

