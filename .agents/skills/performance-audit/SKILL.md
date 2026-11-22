---
name: performance-audit
description: Core Web Vitals optimization, image compression, and bundle minimization for BIGBEN Designs Limited.
---

# Performance Audit Skill — BIGBEN Designs Limited

## 1. Core Web Vitals Targets
- **Largest Contentful Paint (LCP):** < 2.0s
- **Cumulative Layout Shift (CLS):** < 0.05
- **Interaction to Next Paint (INP):** < 150ms
- Target Lighthouse Scores: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.

## 2. Optimization Protocols
- Use Next.js `next/font` for local variable font loading (zero font layout shift).
- Preload priority hero assets (`priority={true}`).
- Ensure all images specify responsive `sizes` attribute and are served in modern AVIF/WebP formats.
- Avoid bulky external dependencies. Verify zero duplicate bundles.

