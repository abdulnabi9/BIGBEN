export interface PackageItem {
  id: string;
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  idealFor: string;
  priceNote: string;
  priceEstimate?: string;
  isPopular?: boolean;
  deliverables: string[];
  whatsIncluded: string[];
  optionalExtras: string[];
  ctaText: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: "pkg-startup",
    slug: "startup-digital-brand-pack",
    title: "Startup Digital Brand Pack",
    badge: "Complete Launchpad",
    tagline: "Everything an ambitious new enterprise needs to establish immediate market authority.",
    description:
      "A cohesive brand and digital launch kit combining custom logo design, a responsive Next.js business website, print-ready business cards, and foundational SEO.",
    idealFor: "New UK businesses, startups, independent consultants, and expanding service providers.",
    priceNote: "Configurable Scope — Request Exact Quotation",
    priceEstimate: "From £1,490 (Custom Configurable)",
    isPopular: true,
    deliverables: [
      "Custom Vector Logo & Brand Identity (AI, EPS, SVG, PNG)",
      "Bespoke 5-Page High-Performance Next.js Business Website",
      "Digital Print-Ready Business Card Design (300 DPI CMYK PDF with bleed)",
      "Foundational Technical SEO, Open Graph & Google Indexing Setup",
      "Branded Social Media Profile Headers and Avatar Kit",
    ],
    whatsIncluded: [
      "Discovery consultation & brand questionnaire",
      "3 initial logo concept directions with 2 refinement rounds",
      "Full responsive mobile, tablet & desktop web design",
      "Interactive contact form connected to your business email",
      "Speed optimization achieving 90+ PageSpeed metrics",
      "Digital file handover with full commercial IP transfer",
    ],
    optionalExtras: [
      "E-commerce catalog extension (Stripe checkout)",
      "Monthly website care & security plan",
      "Additional multilingual translation packs",
    ],
    ctaText: "Get This Package",
  },
  {
    id: "pkg-restaurant",
    slug: "restaurant-digital-menu-social-pack",
    title: "Restaurant Digital Menu & Social Pack",
    badge: "Hospitality Specialist",
    tagline: "Revolutionize your dining experience with instant QR menus and viral visual marketing.",
    description:
      "Built specifically for cafes, bistros, takeaways, and upscale restaurants seeking to eliminate print costs, boost average check sizes, and drive footfall through TikTok & Instagram.",
    idealFor: "Restaurants, cafes, gastro-pubs, cocktail bars, and food franchises.",
    priceNote: "Configurable Scope — Request Exact Quotation",
    priceEstimate: "From £950 (Custom Configurable)",
    deliverables: [
      "Instant Contactless QR Digital Menu (Ultra-fast mobile web app)",
      "Print-Ready Restaurant & Takeaway Menu Design (300 DPI CMYK PDF)",
      "Custom Branded QR Code Table-Tent & Counter Display Graphics",
      "1x High-Impact AI Promotional Video (16:9 + 9:16 cuts)",
      "4x Professional Social Media Food Promo Graphics / Reels",
    ],
    whatsIncluded: [
      "Zero app download required for guests (instant camera scan)",
      "Allergen and dietary badges (Vegan, Gluten-Free, Halal, Nuts)",
      "Easy menu pricing updates without reprinting costs",
      "Photoshop retouching of up to 10 hero dishes",
      "Notice: Supplied as digital print-ready files only (physical printing not included)",
    ],
    optionalExtras: [
      "Live online table reservation integration",
      "Online takeaway ordering and Stripe payment gateway",
      "Monthly seasonal menu refresh retainer",
    ],
    ctaText: "Get This Package",
  },
  {
    id: "pkg-monthly-social",
    slug: "monthly-ai-video-social-pack",
    title: "Monthly AI Video & Social Pack",
    badge: "Continuous Growth Retainer",
    tagline: "Consistent viral video content without the overhead of an in-house production team.",
    description:
      "A monthly powerhouse of AI-generated promotional videos, vertical Reels and TikToks, and branded graphic carousels crafted to keep your audience engaged and converting.",
    idealFor: "Brands, e-commerce stores, tech companies, and agencies scaling their organic social presence.",
    priceNote: "Flexible Monthly Retainer — Request Custom Scope",
    priceEstimate: "From £850/month (Custom Configurable)",
    deliverables: [
      "4x Bespoke AI Promotional or Spokesperson Videos per month",
      "8x Viral 9:16 Instagram Reels / TikTok vertical video edits",
      "12x Branded Social Media Graphic Posts and Carousel Designs",
      "Complete Editorial Content Calendar and Strategic Hook Planning",
      "Monthly Analytics, Reach, and Conversion Performance Report",
    ],
    whatsIncluded: [
      "AI presenter / spokesperson customization with choice of accents",
      "Dynamic animated kinetic subtitles and sound design",
      "Custom graphic templates aligned with your brand guidelines",
      "Dedicated Slack/Email communication channel",
      "Fast 3–5 day delivery turnaround per content batch",
    ],
    optionalExtras: [
      "Multilingual AI video dubbing (French, Spanish, German, Arabic)",
      "Paid social ad campaign management & pixel tracking",
      "Additional vertical video volume scale-up",
    ],
    ctaText: "Get This Package",
  },
  {
    id: "pkg-cv",
    slug: "career-boost-cv-pack",
    title: "Career Boost CV Pack",
    badge: "Executive Transformation",
    tagline: "Secure your next senior position with an ATS-compliant, recruiter-ready career kit.",
    description:
      "An executive-grade personal branding suite combining ATS-optimized CV design, a tailored cover letter, a LinkedIn profile overhaul, and professional headshot retouching.",
    idealFor: "Executives, senior professionals, contractors, career switchers, and ambitious graduates.",
    priceNote: "Fixed Scope — Fast 3-Day Turnaround Available",
    priceEstimate: "From £250 (Custom Configurable)",
    deliverables: [
      "ATS-Optimized Executive CV Design (Machine-readable PDF + Word DOCX)",
      "Tailored Executive Cover Letter Template",
      "Full LinkedIn Profile Optimization (Headline, About, Experience rewrites)",
      "Photoshop Headshot Retouching (Skin tone, background cleanup, lighting)",
      "Custom Branded LinkedIn Profile Banner Graphic",
    ],
    whatsIncluded: [
      "Full review of existing career history and target roles",
      "Keyword optimization targeting UK & global ATS algorithms",
      "2 refinement iterations to perfect phrasing and achievements",
      "Guidance document on navigating automated applicant portals",
      "100% confidential personal data handling",
    ],
    optionalExtras: [
      "Express 24-hour turnaround",
      "Alternative CV variant for secondary industry targeting",
      "Executive biography one-pager",
    ],
    ctaText: "Get This Package",
  },
];

