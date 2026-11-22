---
name: premium-ui-design
description: Guidelines and execution patterns for crafting British boutique digital agency visual aesthetics for BIGBEN Designs Limited.
---

# Premium UI/UX Design System Skill — BIGBEN Designs Limited

## 1. Aesthetic Philosophy & Brand Tokens
BIGBEN Designs Limited positions itself as an elite UK creative agency competing visually with the likes of KOTA, Deep, and Wildish & Co. Avoid generic AI templates, exaggerated bubbly border radiuses, and generic stock imagery.

### Brand Palette:
- **Primary Navy / Charcoal (Background & Structure):** `#0A0F1D` / `#0F172A` / `#1E293B`
- **Subtle Neutral Off-Whites (Canvas & Text):** `#F8FAFC` / `#FFFFFF` / `#94A3B8`
- **Royal Cobalt Blue (Primary Brand):** `#2563EB` / `#1D4ED8`
- **Vibrant British Amber/Orange (Conversion & Highlight Accent):** `#F97316` / `#EA580C`
- **Border & Glass Neutral:** `rgba(255, 255, 255, 0.08)` / `rgba(15, 23, 42, 0.6)`

### Typography:
- Clean, high-legibility geometric/grotesque sans-serif (Inter/Geist).
- Display headlines: `font-bold tracking-tight text-white`.
- Accent labels: Uppercase `text-xs font-semibold tracking-wider text-orange-400`.

## 2. Execution Checklist
- [ ] Maintain consistent 4px/8px grid system via Tailwind.
- [ ] Use generous whitespace (`py-20` to `py-32` on major sections).
- [ ] Provide dark mode editorial depth with subtle radial gradients (`bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))]`).
- [ ] All interactive buttons must have visible hover states, active depression states, and high-contrast focus rings.
- [ ] Adhere to `prefers-reduced-motion` for all Framer Motion / Motion transitions.

## 3. Validation Requirements
- Contrast ratios must achieve WCAG 2.2 AA (minimum 4.5:1 for normal text, 3:1 for large text).
- Responsive layouts tested at 320px (mobile), 768px (tablet), 1024px (desktop), and 1440px (wide).

