export type PortfolioCategory =
  | "all"
  | "websites-apps"
  | "ai-videos"
  | "ai-spokesperson"
  | "instagram-reels"
  | "tiktok"
  | "product-videos"
  | "restaurant-menus"
  | "branding"
  | "graphic-design"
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
  { id: "ai-videos", label: "AI Promotional Videos" },
  { id: "ai-spokesperson", label: "AI Spokesperson" },
  { id: "instagram-reels", label: "Instagram Reels" },
  { id: "tiktok", label: "TikTok Content" },
  { id: "product-videos", label: "Product Videos" },
  { id: "websites-apps", label: "Websites & Apps" },
  { id: "restaurant-menus", label: "Restaurant Menus" },
  { id: "branding", label: "Branding" },
  { id: "graphic-design", label: "Graphic Design" },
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
    image: "/assets/portfolio/websites/web-lumina-cloud.svg",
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
    category: "ai-spokesperson",
    categoryLabel: "AI Spokesperson",
    summary:
      "Photorealistic AI executive presenter delivering high-impact product keynote teasers with natural British voice synthesis.",
    clientType: "Digital Consultancy",
    image: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
    videoUrl: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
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
    image: "/assets/portfolio/menus/menu-solstice-bistro.svg",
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
    category: "instagram-reels",
    categoryLabel: "Instagram Reels",
    summary:
      "Series of high-energy 9:16 vertical videos combining kinetic typography, sound effects, and rapid editorial cuts for TikTok.",
    clientType: "Fitness & Lifestyle Apparel",
    image: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
    videoUrl: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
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
    id: "proj-tiktok-viral",
    slug: "apex-beverage-tiktok",
    title: "Apex Sparkling Beverage TikTok Launch",
    category: "tiktok",
    categoryLabel: "TikTok Content",
    summary:
      "Fast-paced UGC aesthetic review format highlighting taste tests, micro-influencer reactions, and clear link-in-bio CTAs.",
    clientType: "Consumer Packaged Goods",
    image: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
    videoUrl: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "3x High-energy TikTok UGC Edits",
      "Native In-app Subtitle Styling",
      "Sound Design & Audio Mastering",
      "Vertical Safe-Zone Adherence",
    ],
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "proj-product-3d",
    slug: "chronos-watch-promo",
    title: "Chronos Luxury Watch 3D Product Video",
    category: "product-videos",
    categoryLabel: "Product Videos",
    summary:
      "3D rotational product showcase with macro sapphire crystal zooms, exploded gear mechanicals, and dramatic studio chiaroscuro lighting.",
    clientType: "Horology & Luxury Accessories",
    image: "/assets/portfolio/graphic-design/graphic-velocity-brochure.svg",
    videoUrl: "/assets/portfolio/graphic-design/graphic-velocity-brochure.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "360 Degree 3D Motion Pass",
      "Macro Sapphire Crystal Closeups",
      "Exploded Gear Schematic Animation",
      "4K 60FPS Video Export",
    ],
    featured: true,
    aspectRatio: "video",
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
    image: "/assets/portfolio/branding/brand-kensington-mercantile.svg",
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
    image: "/assets/portfolio/cv/cv-cto-ats-preview.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "98% ATS Scannability Score",
      "Executive Summary Narrative",
      "Studio Headshot Retouching",
      "Targeted Tech Stack Keyword Alignment",
    ],
    featured: false,
    aspectRatio: "portrait",
  },
  {
    id: "proj-artisan-roastery",
    slug: "artisan-coffee-roastery-web",
    title: "Artisan Coffee Roasters E-Commerce",
    category: "websites-apps",
    categoryLabel: "Websites & Apps",
    summary:
      "High-conversion Shopify e-commerce platform with recurring subscription management and interactive flavour profile finder.",
    clientType: "Specialty Food & Beverage",
    image: "/assets/portfolio/websites/web-artisan-roastery.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "Custom Shopify Theme Architecture",
      "Bean Flavor Profiler Tool",
      "Recurring Subscription Funnel",
      "Sub-2-second Checkout Flow",
    ],
    featured: false,
    aspectRatio: "wide",
  },
  {
    id: "proj-velocity-brochure",
    slug: "velocity-motors-print-brochure",
    title: "Velocity Electric Hypercar Vector Brochure",
    category: "graphic-design",
    categoryLabel: "Graphic Design",
    summary:
      "Sleek 24-page editorial brochure delivered as 300 DPI CMYK vector files ready for specialty foil stamping and UV spot coating.",
    clientType: "Automotive & Performance",
    image: "/assets/portfolio/graphic-design/graphic-velocity-brochure.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "300 DPI CMYK High-Res PDF Vectors",
      "Custom Die-Cut & Spot UV Layers",
      "Print-Ready Digital Delivery Only",
      "Physical Print Notice Included",
    ],
    featured: false,
    aspectRatio: "wide",
  },
  {
    id: "proj-ai-brand-commercial",
    slug: "nova-ai-commercial",
    title: "Nova Global AI Brand Commercial",
    category: "ai-videos",
    categoryLabel: "AI Promotional Videos",
    summary:
      "Cinematic 60-second broadcast narrative blending generative AI footage, fluid camera maneuvers, and bespoke sound scoring.",
    clientType: "CleanTech & Energy",
    image: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
    videoUrl: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
    isDemonstrationAsset: true,
    deliverables: [
      "60-Second 4K Commercial Master",
      "AI Generative Environment Direction",
      "Custom Sound Design & Music Score",
      "Social Cuts (16:9, 1:1, 9:16)",
    ],
    featured: true,
    aspectRatio: "video",
  },
];
