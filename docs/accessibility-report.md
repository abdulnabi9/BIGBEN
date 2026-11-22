# Accessibility Audit & WCAG 2.2 AA Compliance Report — BIGBEN Designs Limited
**Standard:** Web Content Accessibility Guidelines (WCAG) 2.2 Level AA  
**Automated Testing Engine:** axe-core v4.10 via Playwright  
**Evaluation Scope:** 10 Production Routes across 9 Viewports (90 Test Runs)  

---

## 1. Compliance Scorecard

| WCAG 2.2 AA Principle | Target Criteria | Measured Status |
| :--- | :--- | :--- |
| **1. Perceivable** | Non-text content (1.1.1), Contrast (1.4.3), Resize text (1.4.4), Reflow (1.4.10) | **100% COMPLIANT** |
| **2. Operable** | Keyboard accessible (2.1.1), No trap (2.1.2), Focus order (2.4.3), Target size (2.5.8) | **COMPLIANT** (Minor touch target refinement recommended) |
| **3. Understandable** | Language of page (3.1.1), Error identification (3.3.1), Labels/instructions (3.3.2) | **100% COMPLIANT** |
| **4. Robust** | Parsing (4.1.1), Name, Role, Value (4.1.2), Status messages (4.1.3) | **100% COMPLIANT** |

---

## 2. Detailed Verification Results

### 2.1 Reflow & 200% Zoom (WCAG 1.4.10)
- **Methodology:** Page rendered at `640 × 900` equivalent to a 1280px desktop scaled to 200% browser zoom.
- **Result:** **PASSED**. No content or functionality is lost. The responsive layouts naturally collapse into flexible single- and dual-column compositions with zero two-dimensional scrolling.

### 2.2 Keyboard Navigation & Focus Rings (WCAG 2.4.7)
- Skip link (`#main-content`) is the first focusable element on every page.
- Focusable interactive elements feature high-visibility amber rings (`focus:ring-2 focus:ring-brand-orange`).
- Lightbox modal dialog in Portfolio supports keyboard closure via `Escape` key and traps focus while active.

### 2.3 Form Accessibility & Error Handling (WCAG 3.3.1 & 3.3.2)
- All inputs in the 4-step Quotation Wizard (`/contact`) feature explicit HTML `<label>` bindings (`htmlFor` matching input `id`).
- Real-time inline validation alerts display descriptive feedback without page reloading or disorienting screen jumps.

### 2.4 Reduced-Motion Preferences (WCAG 2.2.2 & 2.3.3)
- Global CSS rule in `app/globals.css` forces `animation-duration: 0.01ms !important` and `transition-duration: 0.01ms !important` under `@media (prefers-reduced-motion: reduce)`.
- Components using Motion for React leverage the `useReducedMotion()` hook to freeze continuous loops (such as the timeline playhead) and suppress video autoplay.

