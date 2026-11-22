# Motion Design System — BIGBEN Designs Limited
**Design Architecture:** MotionSites & Awwwards-Calibre Cinematic Motion  
**Version:** 2.0.0  
**Stack:** Motion for React (`motion/react` v14+), Tailwind CSS, Next.js 15 App Router  

---

## 1. Executive Vision

The BIGBEN Designs Limited motion design system rejects boilerplate AI templates and static SaaS tropes. The aesthetic creates cinematic tension, editorial poise, and fluid physics tailored to an international British digital creative agency.

### Visual Environments

```mermaid
flowchart TD
    A["BIGBEN Brand Identity (#050505, #080D1B, #3054FF, #FF651F)"] --> B["Dark Cinematic Environment"]
    A --> C["Light Editorial Environment"]
    A --> D["Immersive Portfolio Environment"]

    B --> B1["AI Promotional Videos"]
    B --> B2["Multi-Track Video Timeline"]
    B --> B3["Night Studio Aesthetics"]

    C --> C1["Brand Identity Kits"]
    C --> C2["300 DPI Print Specifications"]
    C --> C3["ATS Executive CV Makeovers"]

    D --> D1["Full-Bleed Media Gallery"]
    D --> D2["Hover Playback Previews"]
    D --> D3["Lightbox Inspection Modals"]
```

---

## 2. Timing Curves & Choreography

### Easing Curves
- **Cinematic Deceleration (Default Entrance):** `cubic-bezier(0.16, 1, 0.3, 1)`
  - Fast acceleration with long, elegant deceleration tails.
- **Spring Physics (Buttons & Toggles):**
  - Stiffness: `400`
  - Damping: `30`
  - Mass: `0.8`

### Stagger Matrix
| Hierarchy Level | Initial Delay | Duration | Stagger Children | Transform Vector |
| :--- | :--- | :--- | :--- | :--- |
| **Eyebrows & Badges** | `0.10s` | `0.50s` | — | `translateY(15px) → 0` |
| **Pre-Headline (Italic)** | `0.20s` | `0.60s` | — | `translateY(20px) → 0` |
| **Main Display Headline** | `0.30s` | `0.70s` | `0.08s` per line | `scale(0.95), translateY(20px) → 1.0` |
| **Supporting Deck** | `0.45s` | `0.60s` | — | `translateY(20px) → 0` |
| **Call-To-Actions** | `0.55s` | `0.50s` | `0.10s` | `translateY(20px) → 0` |
| **Feature Metrics Bar** | `0.70s` | `0.60s` | `0.05s` | `opacity: 0 → 1` |

---

## 3. Interactive Video Editing Timeline Showcase

Inspired by the Glaze video editor interface, BIGBEN features an interactive timeline that animates on scroll:
- **Playhead Engine:** RequestAnimationFrame-driven continuous playhead scrubbing at 60 FPS across tracks V1, V2, and A1.
- **SMPTE Timecode:** Real-time calculated timecode display (`00:00:SS:FF`) corresponding to exact playhead coordinates.
- **Scroll-Triggered Projection:** When the user scrolls past the timeline into *"Your ideas deserve more than ordinary content"*, the 5 demonstration clips animate seamlessly from track positions into full-width editorial cards.
- **Bidirectional Reversibility:** Scrolling upwards cleanly collapses cards back into timeline track coordinates.

---

## 4. Accessibility & Reduced Motion

In compliance with WCAG 2.2 AA (Criterion 2.2.2 & 2.3.3):
- Every motion component checks `useReducedMotion()` from `motion/react`.
- When `prefers-reduced-motion: reduce` is active:
  - Playhead auto-animation is paused.
  - Scale and translate animations collapse to instantaneous zero-duration opacity transitions.
  - Video background auto-play is halted with static poster fallback displayed.

