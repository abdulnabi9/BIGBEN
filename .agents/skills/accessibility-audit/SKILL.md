---
name: accessibility-audit
description: WCAG 2.2 AA accessibility verification, screen reader testing, and keyboard navigation for BIGBEN Designs Limited.
---

# Accessibility Audit Skill — BIGBEN Designs Limited

## 1. Compliance Standard
Target: **WCAG 2.2 Level AA**.

## 2. Mandatory Checks
- **Keyboard Navigation:** All interactive controls (buttons, links, form inputs, dialogs) must be navigable and operable using the `Tab`, `Enter`, `Space`, and arrow keys.
- **Focus Rings:** Distinct, high-contrast focus indicators (`ring-2 ring-orange-500 ring-offset-2`).
- **Form Accessibility:** All inputs must have associated `<label>` tags with matching `htmlFor`/`id` or `aria-label`.
- **Contrast Ratios:** Text to background contrast must exceed 4.5:1 for standard body text.
- **Media:** All images must have meaningful, context-rich `alt` text. Decorative icons must have `aria-hidden="true"`.
- **Motion:** Wrap animation components in motion-safe queries or check `prefers-reduced-motion`.

## 3. Automated Tooling
- Test with `@axe-core/playwright` across all primary routes (`/`, `/services`, `/packages`, `/portfolio`, `/about`, `/contact`, `/privacy-policy`).

