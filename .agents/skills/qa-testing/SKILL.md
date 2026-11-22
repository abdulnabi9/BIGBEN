---
name: qa-testing
description: Quality assurance protocols, automated Playwright end-to-end tests, and verification checklists for BIGBEN Designs Limited.
---

# QA Automation & Testing Skill — BIGBEN Designs Limited

## 1. Test Coverage Scope
1. **Route Integrity:** Every route (`/`, `/services`, `/packages`, `/portfolio`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/cookies`) loads with status 200.
2. **Navigation & Mobile Drawer:** Mobile menu opens, closes on backdrop click, and navigates correctly.
3. **Interactive Multi-Step Form:**
   - Client-side validation triggers on missing mandatory fields.
   - Service checkbox toggles update state.
   - Deep-linking (`?service=web-app`) correctly pre-ticks the corresponding option.
   - API submission handles success and error mock states cleanly.
4. **Portfolio Filtering:** Filter buttons accurately toggle visible items without layout breakage.
5. **SEO & Accessibility:** Automated metadata verification and axe-core accessibility scans.

## 2. Command Pipeline
```bash
npm run lint
npx tsc --noEmit
npm run build
npx playwright test
```

