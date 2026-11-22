---
name: cinematic-ui-design
description: Cinematic UI aesthetics, dark mode lighting, ambient glow, liquid glass effects, and editorial statement layouts.
---

# Cinematic UI Design Standards — BIGBEN Designs Limited

This skill provides guidelines and patterns for crafting award-level cinematic user interfaces.

## 1. Cinematic Visual Techniques

### A. Ambient Glows & Lighting Layers
- Rather than flat dark backgrounds, stack multiple radial gradient lighting layers:
  ```css
  background: 
    radial-gradient(ellipse 60% 50% at 50% -10%, rgba(48, 84, 255, 0.18), transparent 70%),
    radial-gradient(ellipse 40% 30% at 80% 60%, rgba(255, 101, 31, 0.08), transparent 60%),
    #050505;
  ```
- Creates atmospheric depth without impeding text contrast.

### B. Liquid Glass & Frosted Panels
- Glass surfaces must combine subtle borders with backdrop blur and low opacity:
  ```css
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  ```

### C. Film Grain & Vignette Texture
- Apply a lightweight SVG noise filter at low opacity (2% to 4%) with `pointer-events-none` to evoke analog cinema aesthetics.

## 2. Editorial Statement Sections
- Pair oversized geometric sans-serif headings with delicate serif italic highlights (`Instrument Serif`).
- Example: `"From a single idea to a *complete visual story*."`
- Use gradient text fills selectively on key emphasis words (`bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent`).

## 3. High-Contrast Accessible CTAs
- **Primary CTA:** Vibrant Orange (`#FF651F`) with hover state `#EA580C`, white bold text, and subtle glow shadow (`shadow-[0_0_25px_rgba(255,101,31,0.35)]`).
- **Secondary CTA:** Frosted glass pill with subtle white border and crisp text contrast (`text-white hover:bg-white/10`).

