---
name: motionsites-web-builder
description: MotionSites cinematic web design system, choreography, visual environments, fluid typography, and look-and-fix visual QA loops.
---

# MotionSites Web Builder & Cinematic Design System

This skill adapts the principles of the MotionSites open-source design methodology to Antigravity Next.js engineering for **BIGBEN Designs Limited**.

## 1. Core Philosophy

- **Anti-Boilerplate Standard:** Reject generic, cookie-cutter AI templates. Every section must have a deliberate art-directed layout, distinct typographic hierarchy, and intentional motion choreography.
- **Three-Environment Architecture:**
  - **Dark Cinematic (`#050505` / `#080D1B`):** Reserved for AI video production, motion graphics, 3D interaction, and cutting-edge digital technology.
  - **Light Editorial (`#F4F6FA` / `#FFFFFF`):** Applied to branding kits, graphic design, CV/career packages, and statutory disclosures.
  - **Immersive Portfolio (`#080D1B` with dynamic transitions):** Full-bleed interactive previews, horizontal scrubbing, modal inspection, and high-impact media showcases.

## 2. Brand Tokens & Design System

### Color Palette
- **Pure Black:** `#050505`
- **Deep Navy:** `#080D1B`
- **Primary Electric Blue:** `#3054FF`
- **British Amber/Orange:** `#FF651F`
- **White:** `#FFFFFF`
- **Soft Editorial Background:** `#F4F6FA`
- **Surface Elevation (Dark):** `#0F172A` / `rgba(255, 255, 255, 0.05)`
- **Border Elevation (Dark):** `rgba(255, 255, 255, 0.1)`

### Typography Stack
- **Primary Sans & Interface:** `Instrument Sans`, `Inter`, -apple-system, sans-serif
- **Editorial Accent & Statements:** `Instrument Serif`, Georgia, serif
- **Fluid Heading Scale:**
  - Hero Display: `clamp(2.75rem, 6vw + 1rem, 5.5rem)` with tracking `-0.03em`
  - Section H2: `clamp(2rem, 3.5vw + 0.5rem, 3.5rem)` with tracking `-0.02em`
  - Subheads & Deck: `clamp(1.125rem, 1.25vw + 0.5rem, 1.5rem)` with relaxed line-height (1.6)

## 3. Motion Choreography & Transitions

- Use `motion/react` (Motion for React):
  ```tsx
  import { motion, useScroll, useTransform } from "motion/react";
  ```
- **Stagger Timings:**
  - Eyebrow: Delay `0.1s`, Duration `0.5s`, ease `[0.16, 1, 0.3, 1]`
  - Main Headline: Delay `0.25s`, Duration `0.7s`, ease `[0.16, 1, 0.3, 1]`
  - Supporting Copy: Delay `0.45s`, Duration `0.6s`
  - CTAs: Delay `0.6s`, Duration `0.5s`
- **Hardware Acceleration:** Ensure `will-change: transform, opacity` is used sparingly and removed after animation completes.
- **Reduced Motion:** Always wrap animated components with `useReducedMotion()` from `motion/react` or CSS `@media (prefers-reduced-motion: reduce)` fallbacks.

## 4. The Look-and-Fix Visual QA Loop

1. **Build & Render:** Serve via Next.js App Router.
2. **Automated Capture:** Capture full-height viewport screenshots via Playwright at breakpoints: `320px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px`.
3. **Inspect & Refine:**
   - Detect horizontal overflows (`scrollWidth > clientWidth`).
   - Eliminate text orphan lines on mobile headings.
   - Verify video playhead synchronization and timeline responsiveness.
   - Re-run until zero layout regressions remain.

