# Creative Asset Integration & Content Handover Guide
**Project:** BIGBEN Designs Limited  
**Prepared For:** Aisha & Creative Production Team  
**Date:** November 2026  

---

## 1. Overview & Collaboration Workflow

This document specifies the exact technical requirements, directory layout, and file naming conventions for integrating creative assets into the BIGBEN Designs website.

The website architecture separates presentation code from asset data. Aisha and the creative team can upload media files to the designated folders in `public/assets/portfolio/` and register them in `data/portfolio.ts` without touching React component code or page templates.

---

## 2. Directory Structure for Assets

All media assets must be placed within `public/assets/portfolio/` in the following subdirectories:

```
public/assets/portfolio/
├── websites/        # Web and application screenshots, UI mockups
├── ai-videos/       # MP4 promo clips, AI spokesperson videos, webm previews
├── social-media/    # Instagram Reels, TikTok 9:16 vertical video assets
├── menus/           # Restaurant digital menu mockups, QR table-tent designs
├── branding/        # Logo kits, vector brand guidelines, stationery mockups
└── cv/              # ATS-friendly CV transformations, executive layout previews
```

---

## 3. Asset Specifications & Dimensions

### 3.1 Website & Application Showcase (`/websites/`)
- **Format:** WebP or optimized PNG.
- **Aspect Ratio:** 16:10 or 16:9 desktop mockup.
- **Recommended Dimensions:** `1920 × 1200 px` (minimum `1200 × 750 px`).
- **File Size:** Under 350 KB per image.
- **Naming Convention:** `web-[client-or-concept]-[descriptor].webp` (e.g. `web-artisan-roastery-desktop.webp`).

### 3.2 AI Promotional & Spokesperson Videos (`/ai-videos/`)
- **Format:** MP4 (H.264 or H.265 encoded) + WebM fallback.
- **Aspect Ratio:** 16:9 landscape (`1920 × 1080 px` or `1280 × 720 px`).
- **Duration:** 15s to 45s per showcase teaser clip.
- **Poster Image:** Always provide a companion poster image `1920 × 1080 px` WebP named identically to the video file.
- **Naming Convention:** `ai-video-[concept]-preview.mp4` and `ai-video-[concept]-poster.webp`.
- **Optimization:** Run videos through HandBrake or ffmpeg with `-crf 24 -preset slow` to keep file sizes under 5 MB for web streaming.

### 3.3 Instagram Reels & TikTok Formats (`/social-media/`)
- **Format:** MP4 (H.264).
- **Aspect Ratio:** 9:16 vertical (`1080 × 1920 px`).
- **Poster Thumbnail:** `1080 × 1920 px` WebP poster image for instant preloading.
- **Naming Convention:** `reel-[concept]-vertical.mp4` and `reel-[concept]-poster.webp`.

### 3.4 Restaurant Menus & QR Mockups (`/menus/`)
- **Format:** High-resolution WebP or PNG.
- **Aspect Ratio:** 4:5 or 3:4 portrait presentation.
- **Recommended Dimensions:** `1200 × 1500 px`.
- **Notice on Display:** Must showcase the digital presentation mockups.
- **Naming Convention:** `menu-[restaurant-type]-[item].webp`.

### 3.5 Brand Kits & Stationery Mockups (`/branding/`)
- **Format:** WebP or SVG (for vector brand marks).
- **Aspect Ratio:** 16:10 or 4:3.
- **Recommended Dimensions:** `1600 × 1000 px`.
- **Naming Convention:** `brand-[identity-name]-showcase.webp`.

### 3.6 Professional CV & Career Services (`/cv/`)
- **Format:** Clean WebP previews with realistic anonymised executive profiles.
- **Aspect Ratio:** A4 ratio (`1240 × 1754 px` or `800 × 1131 px`).
- **Naming Convention:** `cv-[role-tier]-ats-preview.webp`.

---

## 4. How to Register New Work in the Website

Once files are copied into the matching folder, open `data/portfolio.ts` and add an entry:

```typescript
{
  id: "reel-gourmet-bistro",
  title: "Gourmet Bistro Viral Reel Campaign",
  category: "reels-social", // Options: "websites-apps" | "ai-videos" | "reels-social" | "graphic-design" | "restaurant-menus" | "branding" | "cv-makeovers"
  categoryLabel: "Reels & Social Media",
  summary: "Dynamic 9:16 vertical video series combining AI voiceover and cinematic product shots.",
  image: "/assets/portfolio/social-media/reel-gourmet-poster.webp",
  videoUrl: "/assets/portfolio/social-media/reel-gourmet-vertical.mp4",
  clientType: "Hospitality & Restaurant",
  deliverables: ["4x 9:16 TikTok/Reels", "Sound design", "Subtitles & Hook testing"],
  featured: true
}
```

The portfolio page, home page featured section, and category filters will automatically update without any code modifications.

