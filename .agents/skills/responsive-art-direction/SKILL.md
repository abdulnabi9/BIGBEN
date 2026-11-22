---
name: responsive-art-direction
description: Dynamic responsive art direction, fluid clamp scaling, touch-first mobile composition, and multi-breakpoint verification.
---

# Responsive Art Direction — BIGBEN Designs Limited

Award-winning digital experiences cannot merely shrink desktop layouts down to mobile screens. This skill governs responsive art direction across viewports from 320px to 2560px.

## 1. Breakpoint Taxonomy

| Breakpoint Target | Width Range | Primary Architectural Strategy |
| :--- | :--- | :--- |
| **Ultra-Wide / 4K** | `1920px – 2560px` | Maximum content width constraint (`max-w-7xl` or `max-w-[1440px]`), expansive negative space, high-res posters. |
| **Desktop High-Res** | `1440px – 1919px` | Multi-column cinematic layouts, dual-track video timelines, horizontal scrubbing. |
| **Laptop & Small Desktop** | `1024px – 1439px` | 3-column grids, condensed sidebar padding, fluid font clamping. |
| **Tablet Landscape / iPad** | `768px – 1023px` | 2-column reorganized grids, touch-friendly tap targets (`min 44x44px`), pinned navigation collapse. |
| **Standard Mobile** | `375px – 430px` | Single-column stacked composition, vertical video cards or compact timeline preview, thumb-zone CTA anchors. |
| **Small Mobile** | `320px – 360px` | Scaled typography (`clamp()`), zero horizontal padding overflow, compact badges. |

## 2. Re-composition Over Shrinking

### Video Timeline Case Study:
- **Desktop (>= 1024px):** Dual horizontal tracks (V1, V2) with draggable or animated playhead, clip preview popovers, and layout animation into content slots.
- **Mobile (< 768px):** Compact vertical stack or swipeable track card view with playhead scrub indicator. Never shrink 1200px timelines to 320px wide!

### Hero Typography:
- Never use fixed `font-size: 72px`. Use:
  ```css
  font-size: clamp(2.25rem, 5vw + 0.75rem, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  ```

## 3. Verification Protocol
- Test landscape and portrait orientations on mobile.
- Verify 200% browser zoom compliance without text clipping or button overlap.
- Check tap targets on mobile viewports: minimum 44px height and width.

