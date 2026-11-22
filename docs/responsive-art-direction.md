# Responsive Art Direction — BIGBEN Designs Limited
**Strategy:** Adaptive Recomposition Across Viewports (320px to 2560px)  
**Standard:** WCAG 2.2 AA & Fluid Typography Scales  

---

## 1. Breakpoint Architecture Matrix

| Viewport Category | Width Targets | Layout & Architectural Recomposition |
| :--- | :--- | :--- |
| **Small Mobile** | `320px – 360px` | Strict single-column stack, compressed margins (`px-4`), `clamp(2rem, 5vw + 0.5rem, 2.5rem)` typography, compact badge chips, zero clipping. |
| **Standard Mobile** | `375px – 430px` | Single-column editorial layout, full-bleed media previews, thumb-zone CTAs, vertical clip cards. |
| **Tablet Portrait** | `768px – 820px` | 2-column reorganized grid, collapsed mobile navigation drawer, touch tap targets >= 44x44px. |
| **Tablet Landscape / Laptop** | `1024px – 1280px` | 3-column service grid, sticky desktop navbar, full horizontal video timeline with playhead scrubbing. |
| **Desktop High-Res** | `1440px – 1919px` | Dual-track video editor panel, high-res poster compositions, side-by-side Before/After sliders. |
| **Ultra-Wide / 4K** | `1920px – 2560px` | Bounded container (`max-w-7xl` / `1440px`), generous negative space, crisp vector assets. |

---

## 2. Fluid Typography Scales

Using standard CSS `clamp()` functions prevents abrupt breakpoint jumps:

```css
/* Hero Display Heading */
font-size: clamp(2.75rem, 6vw + 1rem, 5.75rem);
line-height: 1.02;
letter-spacing: -0.035em;

/* Section Headings */
font-size: clamp(2rem, 3.5vw + 0.5rem, 3.5rem);
line-height: 1.1;
letter-spacing: -0.025em;

/* Body / Supporting Deck */
font-size: clamp(1rem, 1vw + 0.5rem, 1.25rem);
line-height: 1.6;
```

---

## 3. Component Recomposition Case Studies

### A. Video Editing Timeline Showcase
- **Desktop (>= 1024px):** Renders dual horizontal tracks (V1, V2) with playhead vertical indicator, SMPTE timecode, and audio waveforms (A1).
- **Mobile (< 768px):** The timeline container activates smooth horizontal scrolling with minimum width constraint (`min-w-[700px]`), preventing distorted or unreadable timeline labels, while the inspection cards stack vertically below.

### B. Interactive Before/After Comparison
- **Desktop:** Wide aspect ratio (`21/9`) allowing side-by-side inspection of 4K color grading.
- **Mobile:** Adaptive aspect ratio (`16/9`) with full-width touch handle responding to single-finger swipe gestures.

### C. 4-Step Quotation Wizard
- **Desktop:** Step progress indicators with horizontal connector bars.
- **Mobile:** Step indicators wrap cleanly into compact numbered pill indicators, preserving tap targets and form legibility.

