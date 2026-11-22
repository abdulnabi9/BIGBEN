export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  isPrintReadyDisclaimer?: boolean;
  relatedPackageSlug?: string;
  iconName: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  slug: string;
  badge: string;
  summary: string;
  anchor: string;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "cat-web",
    title: "Web & App Development",
    slug: "web-app",
    badge: "Digital Platforms",
    anchor: "web-app",
    summary:
      "Engineered for speed, aesthetic distinction, and conversion. From bespoke business portals to interactive QR restaurant solutions.",
    services: [
      {
        id: "custom-websites",
        slug: "custom-business-websites",
        title: "Custom Business Websites",
        tagline: "High-performance digital flagships crafted with modern Next.js and Tailwind.",
        description:
          "We construct tailor-made web platforms that mirror your brand's calibre, load in milliseconds, and turn first-time visitors into paying clients.",
        benefits: [
          "Sub-second load times engineered with Next.js App Router",
          "Flawless responsiveness across smartphone, tablet, and desktop",
          "Zero restrictive WordPress templates or fragile plugins",
          "Built-in on-page SEO semantics and Core Web Vitals optimization",
        ],
        deliverables: [
          "Complete responsive website source code",
          "Semantic HTML5 & clean component architecture",
          "Production deployment on Vercel or your hosting",
          "SSL configuration and automated analytics setup",
        ],
        relatedPackageSlug: "startup-digital-brand-pack",
        iconName: "Globe",
      },
      {
        id: "ecommerce",
        slug: "ecommerce-websites",
        title: "E-Commerce Websites",
        tagline: "Frictionless shopping experiences engineered for maximum conversion.",
        description:
          "Custom online storefronts optimized for smooth checkout flows, inventory management, secure payments, and global currencies.",
        benefits: [
          "Optimized multi-step or one-page checkout experiences",
          "Automated stock synchronization and transactional alerts",
          "Ultra-fast product filtering and dynamic search",
        ],
        deliverables: [
          "Custom catalog and product detail architectures",
          "Stripe, PayPal, or Apple Pay payment gateway integration",
          "Customer account and order status dashboards",
        ],
        iconName: "ShoppingCart",
      },
      {
        id: "mobile-apps",
        slug: "mobile-applications",
        title: "Mobile Applications",
        tagline: "Native-quality mobile applications for iOS and Android.",
        description:
          "Cross-platform applications with smooth gesture controls, offline support, and backend API integration tailored to modern mobile users.",
        benefits: [
          "Single unified codebase for iOS and Android efficiency",
          "Fluid 60fps animations and native device hardware access",
          "Push notifications and engagement pipelines",
        ],
        deliverables: [
          "Production-ready mobile build packages",
          "App Store & Google Play submission guidance",
          "Backend REST/GraphQL API integration",
        ],
        iconName: "Smartphone",
      },
      {
        id: "web-apps",
        slug: "web-applications",
        title: "Custom Web Applications",
        tagline: "Secure, scalable browser-based software and customer portals.",
        description:
          "From client dashboards and scheduling systems to bespoke business automations built with robust TypeScript backends.",
        benefits: [
          "Role-based access control and encrypted user authentication",
          "Real-time data feeds and automated background jobs",
          "Scalable cloud database schemas",
        ],
        deliverables: [
          "Full-stack Next.js web application",
          "PostgreSQL/Supabase schema migrations",
          "Comprehensive API documentation",
        ],
        iconName: "Code",
      },
      {
        id: "qr-digital-menus",
        slug: "qr-digital-menus",
        title: "QR Digital Menus for Restaurants",
        tagline: "Instant, frictionless contactless menus accessible by any smartphone camera.",
        description:
          "Transform your dining experience with ultra-fast web menus that load instantly without app downloads. Update pricing, daily specials, and 86'd items in real time.",
        benefits: [
          "Zero app download required — instant smartphone camera scan",
          "Real-time menu updates without costly reprinting",
          "High-definition photography and dietary filter toggles",
          "Multilingual options for international patrons",
        ],
        deliverables: [
          "Custom branded mobile web menu application",
          "Print-ready high-resolution vector QR code assets for table tents",
          "Staff administration portal for instant item toggles",
        ],
        relatedPackageSlug: "restaurant-digital-menu-social-pack",
        iconName: "QrCode",
      },
      {
        id: "maintenance-care",
        slug: "website-maintenance-care-plans",
        title: "Website Maintenance & Care Plans",
        tagline: "Proactive security, continuous updates, and guaranteed monthly support.",
        description:
          "Keep your digital flagship secure, blazing fast, and updated with dedicated monthly engineering hours and 24/7 uptime monitoring.",
        benefits: [
          "Continuous dependency patching and security hardening",
          "Automated daily off-site cloud backups",
          "Dedicated monthly hours for design and content revisions",
          "Core Web Vitals and SEO rank tracking reports",
        ],
        deliverables: [
          "Monthly health and performance executive report",
          "Priority emergency bugfix ticketing SLA",
          "Staging and testing environment maintenance",
        ],
        iconName: "ShieldCheck",
      },
    ],
  },
  {
    id: "cat-ai-video",
    title: "AI Video & Social Media Growth",
    slug: "ai-video",
    badge: "Viral Content Suite",
    anchor: "ai-video",
    summary:
      "Next-generation AI video generation, synthetic avatars, and viral vertical content designed to dominate Instagram Reels and TikTok.",
    services: [
      {
        id: "ai-promo-videos",
        slug: "ai-promotional-videos",
        title: "AI Promotional Videos",
        tagline: "Cinematic commercial-grade video assets generated in fractions of traditional production time.",
        description:
          "Harness advanced neural video generation to produce high-impact brand teasers, product launch reels, and promotional commercials.",
        benefits: [
          "10x faster turnaround than physical studio shoots",
          "Cinematic lighting, camera motions, and photorealistic environments",
          "Includes commercial background score and sound design",
        ],
        deliverables: [
          "High-definition 1080p/4K master MP4 files",
          "Optimized versions formatted for YouTube, Web, and Social",
          "Licensing clearance for commercial advertising usage",
        ],
        relatedPackageSlug: "monthly-ai-video-social-pack",
        iconName: "Video",
      },
      {
        id: "ai-spokesperson",
        slug: "ai-spokesperson-videos",
        title: "AI Spokesperson & Presenter Videos",
        tagline: "Human-like synthetic avatars delivering tailored corporate presentations.",
        description:
          "Deploy photorealistic AI presenters with natural facial expressions, synchronized lip-movement, and articulate British or global accents.",
        benefits: [
          "Eliminate camera-shy barriers and costly presenter hiring",
          "Effortlessly update scripts without booking new studio time",
          "Consistent, professional executive presentation quality",
        ],
        deliverables: [
          "Branded video files with custom studio backgrounds",
          "Synchronized closed captions (SRT / VTT files)",
          "Choice of executive attire, accents, and visual personas",
        ],
        iconName: "UserCheck",
      },
      {
        id: "ai-multilingual",
        slug: "multilingual-ai-videos",
        title: "Multilingual AI Video Translation",
        tagline: "Speak to international markets in their native language with matching lip-sync.",
        description:
          "Translate your video messages into Spanish, French, German, Arabic, Mandarin, and 30+ languages with cloned voice tone and dynamic lip synchronisation.",
        benefits: [
          "Expand globally without hiring multilingual voice actors",
          "AI voice matching replicates your original brand inflection",
          "Exact visual mouth movements adapted to the translated tongue",
        ],
        deliverables: [
          "Multilingual video masters per requested language",
          "Translated subtitle tracks and burned-in caption variants",
        ],
        iconName: "Languages",
      },
      {
        id: "reels-tiktok",
        slug: "instagram-reels-tiktok-content",
        title: "Instagram Reels & TikTok Vertical Videos",
        tagline: "Hook-driven 9:16 vertical video packages built for viral algorithmic reach.",
        description:
          "Engineered vertical video formats crafted with pattern interrupts, animated kinetic subtitles, sound effects, and psychological hooks.",
        benefits: [
          "Optimized for Instagram Explore, TikTok For You Page, and YouTube Shorts",
          "High-contrast kinetic captions maintaining 85%+ silent-watch retention",
          "Fast-paced editorial pacing designed for modern attention spans",
        ],
        deliverables: [
          "Batch delivery of 9:16 vertical MP4 video packages",
          "Optimized video cover posters and hashtag recommendations",
          "A/B hook variations for ad performance testing",
        ],
        relatedPackageSlug: "monthly-ai-video-social-pack",
        iconName: "Sparkles",
      },
      {
        id: "social-management",
        slug: "social-media-management",
        title: "Social Media Growth & Content Strategy",
        tagline: "Strategic channel orchestration that turns passive followers into active clients.",
        description:
          "End-to-end management spanning editorial calendar scheduling, graphic design carousels, caption copywriting, and community growth.",
        benefits: [
          "Consistent daily or weekly brand visibility across channels",
          "Custom visual identity applied across all grid posts and stories",
          "Data-driven iteration based on engagement and click-through metrics",
        ],
        deliverables: [
          "Monthly content calendar and publishing timetable",
          "Custom branded feed templates, carousels, and stories",
          "Monthly analytics and ROI performance review",
        ],
        iconName: "TrendingUp",
      },
      {
        id: "photoshop-retouching",
        slug: "photoshop-retouching-mockups",
        title: "Photoshop Product & Menu Mockups",
        tagline: "High-end digital retouching, color grading, and photorealistic 3D mockups.",
        description:
          "Elevate raw product captures and restaurant dishes into magazine-calibre visuals with precise color balancing, glare removal, and contextual mockups.",
        benefits: [
          "Flawless product presentation that commands premium pricing",
          "Realistic shadows, reflections, and atmospheric depth",
          "Clean transparent PNG cutouts for versatile website integration",
        ],
        deliverables: [
          "High-resolution layered PSDs and web-optimized WebP files",
          "Isolated product cutouts with alpha transparency",
          "Contextual lifestyle device and packaging mockups",
        ],
        iconName: "Image",
      },
    ],
  },
  {
    id: "cat-graphic",
    title: "Graphic & Print-Ready Design",
    slug: "graphic-design",
    badge: "Vector Brand Craft",
    anchor: "graphic-design",
    summary:
      "Timeless brand systems, vector identities, and high-resolution print-ready collateral. Supplied as flawless digital files ready for any commercial printer.",
    services: [
      {
        id: "logo-brand-identity",
        slug: "logo-brand-identity-kits",
        title: "Logo Design & Brand Identity Kits",
        tagline: "Distinguished, memorable brand emblems and complete visual rulebooks.",
        description:
          "We forge cohesive brand identities that communicate prestige and trustworthiness across every digital screen and physical medium.",
        benefits: [
          "Distinctive vector marks engineered for scalability",
          "Comprehensive brand guidelines: color tokens, typography scales, spacing rules",
          "Cohesive brand personality that outshines local competitors",
        ],
        deliverables: [
          "Primary, secondary, and sub-mark vector logo variations",
          "Vector masters (AI, EPS, SVG) + transparent PNG & WebP files",
          "Comprehensive PDF Brand Guidelines document",
          "Curated typography and color specification sheets",
        ],
        isPrintReadyDisclaimer: true,
        relatedPackageSlug: "startup-digital-brand-pack",
        iconName: "Palette",
      },
      {
        id: "business-cards",
        slug: "business-card-design",
        title: "Business Card Design (Digital Print-Ready)",
        tagline: "Tactile, refined card designs that leave an indelible impression.",
        description:
          "Sophisticated layout design with precise bleed margins, crop marks, and spot-UV/foil stamping layer guides ready for high-end print houses.",
        benefits: [
          "Pre-calibrated to ISO and UK standard card dimensions (85 × 55 mm)",
          "CMYK color calibrated with 3mm bleed and safety margin compliance",
          "Digital vector files ready for immediate upload to Moo, Solopress, or your local printer",
        ],
        deliverables: [
          "Print-ready 300 DPI PDF files with crop marks and bleeds",
          "Vector source files and production spec sheets",
          "Photorealistic 3D digital presentation mockups",
        ],
        isPrintReadyDisclaimer: true,
        iconName: "CreditCard",
      },
      {
        id: "restaurant-menus",
        slug: "restaurant-takeaway-menus",
        title: "Restaurant & Takeaway Menus (Digital Print-Ready)",
        tagline: "Appetising, typography-led menu layouts engineered to maximise order value.",
        description:
          "Whether an intimate dine-in card, a multi-page drinks book, or a folded takeaway leaflet, our designs balance visual hierarchy, allergen clarity, and premium aesthetics.",
        benefits: [
          "Psychological menu engineering to highlight high-margin dishes",
          "Crisp vector typography ensuring effortless readability in low lighting",
          "Allergen symbol integrations compliant with UK food labelling standards",
        ],
        deliverables: [
          "Press-ready CMYK PDF files with 300 DPI resolution and trim marks",
          "Editable vector master files for future price adjustments",
          "Companion digital PDF menu for your website",
        ],
        isPrintReadyDisclaimer: true,
        relatedPackageSlug: "restaurant-digital-menu-social-pack",
        iconName: "FileText",
      },
      {
        id: "brochures-collateral",
        slug: "brochures-flyers-marketing-collateral",
        title: "Brochures, Pamphlets, Flyers & Banners",
        tagline: "High-impact marketing collateral crafted to command attention.",
        description:
          "From tri-fold corporate brochures and event banners to sales pamphlets and discount vouchers, we produce print-ready digital files engineered for flawless commercial output.",
        benefits: [
          "Strict print compliance: 300 DPI, CMYK color space, bleed zones",
          "Harmonised typography aligning with your brand identity",
          "Supplied with printer-ready technical specification sheets",
        ],
        deliverables: [
          "High-resolution press-ready PDF files with trim and bleed marks",
          "Scalable vector banner files formatted to exact metric dimensions",
          "Digital distribution PDF variants with clickable hyperlinks",
        ],
        isPrintReadyDisclaimer: true,
        iconName: "Layers",
      },
    ],
  },
  {
    id: "cat-seo",
    title: "SEO & Digital Visibility",
    slug: "seo",
    badge: "Search Dominance",
    anchor: "seo",
    summary:
      "White-hat technical SEO, local Google Business Profile optimization, and authoritative content architecture engineered to capture high-intent organic searchers.",
    services: [
      {
        id: "technical-seo",
        slug: "technical-seo-audits",
        title: "Technical & On-Page SEO",
        tagline: "Architectural crawlability, Core Web Vitals excellence, and semantic structured data.",
        description:
          "We eliminate crawl barriers, accelerate page rendering, and implement rich schema markups so Google and search engines reward your website with top rankings.",
        benefits: [
          "Elimination of crawl bottlenecks, broken links, and duplicate content",
          "JSON-LD Schema implementation for rich snippets and Knowledge Graph integration",
          "Sub-second load times fulfilling Google PageSpeed requirements",
        ],
        deliverables: [
          "Comprehensive technical audit and prioritized remediation report",
          "Full on-page metadata optimization (Title tags, Meta descriptions, Alt texts)",
          "Dynamic XML sitemap and search engine verification setup",
        ],
        iconName: "Search",
      },
      {
        id: "local-seo",
        slug: "google-business-local-seo",
        title: "Google Business Profile & Local Search Visibility",
        tagline: "Dominate Google Maps and local search results in your target territories.",
        description:
          "Optimize your local footprint to appear in the coveted Google Local 3-Pack when nearby clients search for your services and products.",
        benefits: [
          "Fully optimized Google Business Profile with verified categories and attributes",
          "Consistent NAP (Name, Address, Phone) citation syndication",
          "Review generation strategies that establish immediate customer trust",
        ],
        deliverables: [
          "Complete Google Business Profile optimization and visual branding",
          "Local keyword ranking baseline and competitor gap audit",
          "Local citation directory submission roadmap",
        ],
        iconName: "MapPin",
      },
    ],
  },
  {
    id: "cat-cv",
    title: "CV & Career Transformation",
    slug: "cv-career",
    badge: "Executive Branding",
    anchor: "cv-career",
    summary:
      "ATS-compliant professional CV design, executive cover letters, and LinkedIn profile overhauls engineered to secure high-calibre interviews.",
    services: [
      {
        id: "ats-cv-design",
        slug: "ats-friendly-cv-design",
        title: "ATS-Friendly Professional CV Design",
        tagline: "Precision-engineered CV layouts that bypass automated filters and impress recruiters.",
        description:
          "Applicant Tracking Systems (ATS) discard over 75% of CVs due to parsing errors. We architect clean, typography-led CVs that pass automated parsers with 100% accuracy while looking exceptional to human eyes.",
        benefits: [
          "Clean ATS single/two-column hierarchy without unparseable text boxes",
          "Tailored executive typography and clean whitespace distribution",
          "Strategic keyword alignment matching UK and international job descriptions",
        ],
        deliverables: [
          "ATS-optimized machine-readable PDF file",
          "Fully editable Microsoft Word (.docx) source template",
          "Complimentary plain-text ATS verification export",
        ],
        relatedPackageSlug: "career-boost-cv-pack",
        iconName: "Award",
      },
      {
        id: "linkedin-cover-letter",
        slug: "linkedin-cover-letter-headshot",
        title: "LinkedIn Optimization & Cover Letters",
        tagline: "Complete executive personal branding for career progression.",
        description:
          "Pair your new CV with a tailored, persuasive cover letter and a complete LinkedIn overhaul—including Photoshop headshot retouching and custom banner design.",
        benefits: [
          "Cohesive executive brand across application documents and online presence",
          "Persuasive cover letter structure that highlights quantifiable business outcomes",
          "Professional headshot retouching: skin tone balance, distraction removal, framing",
        ],
        deliverables: [
          "Tailored cover letter template with customizable sections",
          "LinkedIn headline, summary, and experience section rewrite copy",
          "Retouched high-resolution executive headshot and custom banner graphic",
        ],
        relatedPackageSlug: "career-boost-cv-pack",
        iconName: "Briefcase",
      },
    ],
  },
];

