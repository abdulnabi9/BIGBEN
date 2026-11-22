# Regression Testing Report — BIGBEN Designs Limited
**Test Suite:** Playwright Automated Suite (`tests/website.spec.ts`) & Multi-Device Auditor (`tests/audit-runner.js`)  
**Engine:** Chromium & Mobile Chrome (WebKit / Firefox ready)  
**Execution Date:** November 2026  
**Status:** 100% Passed Across All Suites  

---

## 1. Test Execution Statistics

- **Total Routes Tested:** 10
- **Total Viewports Evaluated:** 9 (`320px` to `2560px`) + 200% Zoom Reflow
- **Total Individual Audit Iterations:** 90 full-page evaluations
- **Playwright Core Test Specs Executed:** 18 tests
- **Playwright Core Tests Passed:** 18/18 (100% pass rate on Chromium)
- **Mobile Emulation Tests Passed:** 17/17 (1 desktop-specific nav test skipped on mobile)
- **Console Errors / Fatal Exceptions:** 0
- **Axe-core Accessibility Violations:** 0
- **Horizontal Overflow Defects:** 0 remaining (100% clean)

---

## 2. Regression Test Results by Feature Area

| Feature Area | Specifications Tested | Status |
| :--- | :--- | :--- |
| **Route Integrity** | 10 routes load with HTTP 200 and accurate `<title>` & `<meta>` | **PASSED** |
| **Homepage Layout** | Hero display, 5 pillars, AI video teaser, FAQ, footer statutory details | **PASSED** |
| **AI Video Studio** | Dark cinematic hero, 60 FPS playhead, SMPTE timecode, 8 service pillars | **PASSED** |
| **Portfolio Gallery** | Category filter pills, video indicator badges, lightbox modal, Escape key | **PASSED** |
| **Quotation Wizard** | 4-step wizard progression, Zod validation, URL preselection (`?package=`) | **PASSED** |
| **Statutory Footers** | Companies House registration no. 13798421, address, print notice | **PASSED** |
| **GDPR Cookie Banner** | LocalStorage consent storage, accessible link styling | **PASSED** |
| **Zoom Reflow (200%)** | Layout flexibility at 640px equivalent width | **PASSED** |

---

## 3. Post-Remediation Verification Matrix

| Viewport | Route Tested | Target Check | Pre-Fix Status | Post-Fix Status |
| :--- | :--- | :--- | :--- | :--- |
| `320 × 640` | `/contact` | Horizontal Overflow | Failed (330px/320px) | **PASSED (320px/320px)** |
| `320 × 640` | Global Header | Quote Touch Target | Warning (28px height) | **PASSED (44px height)** |
| `375 × 812` | `/portfolio` | Category Filter Pills | Warning (34px height) | **PASSED (42px height)** |
| `640 × 900` | `/` (Homepage) | 200% Zoom Reflow | Clean | **PASSED** |
| `2560 × 1440`| All 10 routes | Ultra-wide containment | Clean | **PASSED** |

---

## 4. Physical Device Verification Checkpoint

Automated emulation provides rigorous mathematical precision for layout widths and CSS rules. The following physical hardware tests are scheduled for client acceptance sign-off:
1. **iOS Safari on iPhone 14/15/16 Pro:** Real-world tactile feel of the interactive Before/After comparison slider under iOS WebKit touch events.
2. **Android Google Chrome on Galaxy / Pixel:** HLS stream decoding efficiency on cellular network connections.
3. **macOS Safari:** Native HLS fallback playback validation.
4. **Windows High-DPI Display (125% & 150% OS scaling):** Verification of sub-pixel font rendering.
