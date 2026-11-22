export type PortfolioCategory =
  | "all"
  | "websites-apps"
  | "ai-videos"
  | "reels-social"
  | "graphic-design"
  | "restaurant-menus"
  | "branding"
  | "cv-makeovers";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  summary: string;
  clientType: string;
  image: string;
  videoUrl?: string;
  isDemonstrationAsset: boolean;
  deliverables: string[];
  featured?: boolean;
  aspectRatio?: "video" | "square" | "portrait" | "wide";
}

export const PORTFOLIO_CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "websites-apps", label: "Websites & Apps" },
  { id: "ai-videos", label: "AI Videos" },
  { id: "reels-social", label: "Reels & Social Media" },
  { id: "graphic-design", label: "Graphic Design" },
  { id: "restaurant-menus", label: "Restaurant Menus" },
  { id: "branding", label: "Branding" },
  { id: "cv-makeovers", label: "CV Makeovers" },
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "proj-lumina-tech",
    slug: "lumina-cloud-platform",
    title: "Lumina Cloud Platform",
    category: "websites-apps",
    categoryLabel: "Websites & Apps",
    summary:
      "Enterprise Next.js SaaS portal with sub-second page transitions, dynamic pricing calculators, and dark mode editorial styling.",
    clientType: "FinTech & Cloud Software",
    image: "/assets/portfolio/websites/web-lumina-cloud.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "Next.js App Router Architecture",
      "Tailwind Design System",
      "Interactive Pricing Engine",
      "WCAG 2.2 AA Compliance",
    ],
    featured: true,
    aspectRatio: "wide",
  },
  {
    id: "proj-aurora-ai",
    slug: "aurora-ai-spokesperson",
    title: "Aurora Global AI Spokesperson",
    category: "ai-videos",
    categoryLabel: "AI Videos",
    summary:
      "Photorealistic AI executive presenter delivering high-impact product keynote teasers with natural British voice synthesis.",
    clientType: "Digital Consultancy",
    image: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.webp",
    videoUrl: "/assets/portfolio/ai-videos/ai-aurora-spokesperson.mp4",
    isDemonstrationAsset: true,
    deliverables: [
      "Hyper-realistic Avatar Modeling",
      "British Accent Voice Cloned Synthesis",
      "Synchronized Closed Captions",
      "1080p Commercial Master",
    ],
    featured: true,
    aspectRatio: "video",
  },
  {
    id: "proj-solstice-bistro",
    slug: "solstice-dining-qr-menu",
    title: "Solstice Dining Contactless Menu",
    category: "restaurant-menus",
    categoryLabel: "Restaurant Menus",
    summary:
      "Frictionless QR web menu and companion 300 DPI print-ready table display, complete with dietary badges and seasonal wine pairings.",
    clientType: "Fine Dining & Hospitality",
    image: "/assets/portfolio/menus/menu-solstice-bistro.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "Camera-Scan QR Web Menu",
      "300 DPI CMYK Print-Ready Menu Files",
      "Allergen Clarity System",
      "Print-ready disclaimer applied",
    ],
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "proj-kinetic-reels",
    slug: "urban-athletics-reels",
    title: "Urban Athletics Viral Reel Campaign",
    category: "reels-social",
    categoryLabel: "Reels & Social Media",
    summary:
      "Series of high-energy 9:16 vertical videos combining kinetic typography, sound effects, and rapid editorial cuts for TikTok.",
    clientType: "Fitness & Lifestyle Apparel",
    image: "/assets/portfolio/social-media/reel-urban-athletics-poster.webp",
    videoUrl: "/assets/portfolio/social-media/reel-urban-athletics.mp4",
    isDemonstrationAsset: true,
    deliverables: [
      "6x 9:16 Vertical Video Formats",
      "Kinetic Text Hooks",
      "TikTok & Reel Audio Curation",
      "High Retention Pacing",
    ],
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "proj-kensington-branding",
    slug: "kensington-mercantile-brand",
    title: "Kensington Mercantile Brand Identity",
    category: "branding",
    categoryLabel: "Branding",
    summary:
      "Monogram emblem, luxury packaging typography, and complete visual guidelines crafted for a heritage British lifestyle line.",
    clientType: "Luxury Retail & Goods",
    image: "/assets/portfolio/branding/brand-kensington-mercantile.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "Primary & Secondary Vector Marks",
      "Typography Scale & Color Tokens",
      "Print-Ready Stationery Vectors",
      "Comprehensive Brand Manual",
    ],
    featured: true,
    aspectRatio: "wide",
  },
  {
    id: "proj-executive-cv",
    slug: "c-suite-executive-cv-makeover",
    title: "Chief Technology Officer ATS CV Makeover",
    category: "cv-makeovers",
    categoryLabel: "CV Makeovers",
    summary:
      "Transforming a cluttered 5-page resume into an authoritative 2-page ATS-optimized powerhouse with retouched executive headshot.",
    clientType: "Senior Technology Leadership",
    image: "/assets/portfolio/cv/cv-cto-ats-preview.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "ATS Machine-Readable PDF",
      "Editable Word .DOCX Source",
      "Photoshop Headshot Retouching",
      "LinkedIn Profile Architecture",
    ],
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "proj-velocity-flyers",
    slug: "velocity-motors-brochure",
    title: "Velocity Automotive Launch Brochure",
    category: "graphic-design",
    categoryLabel: "Graphic Design",
    summary:
      "Tri-fold commercial showroom brochure and exhibition banners with precise 3mm bleeds, CMYK calibration, and spot-varnish overlays.",
    clientType: "Automotive & Fleet",
    image: "/assets/portfolio/graphic-design/graphic-velocity-brochure.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "300 DPI CMYK Press-Ready PDF",
      "Crop Marks & Safety Margin Alignment",
      "Vector Source File Package",
      "Digital Clickable PDF Edition",
    ],
    featured: false,
    aspectRatio: "wide",
  },
  {
    id: "proj-artisan-ecommerce",
    slug: "artisan-roastery-store",
    title: "Artisan Coffee Roasters Storefront",
    category: "websites-apps",
    categoryLabel: "Websites & Apps",
    summary:
      "Specialty coffee e-commerce platform with recurring bean subscription configuration and one-click checkout.",
    clientType: "Direct-to-Consumer Food & Beverage",
    image: "/assets/portfolio/websites/web-artisan-roastery.webp",
    isDemonstrationAsset: true,
    deliverables: [
      "Custom Product Configurator",
      "Stripe Subscription Integration",
      "Micro-animations & Cart Drawer",
      "Sub-2s Largest Contentful Paint",
    ],
    featured: false,
    aspectRatio: "wide",
  },
];
