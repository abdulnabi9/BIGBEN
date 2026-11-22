/**
 * BIGBEN Designs Limited — Grounded Business Knowledge Base
 * 
 * Strict factual boundary for the AI Sales Assistant.
 * Contains verified services, packages, statutory details, and operational rules.
 */

export const COMPANY_FACTS = {
  legalName: "BIGBEN Designs Limited",
  brandName: "BIGBEN Designs",
  companyNumber: "13798421",
  incorporationDate: "13 December 2021",
  domain: "https://bigbendesigns.co.uk",
  contactEmail: "hello@bigbendesigns.co.uk",
  deliveryModel: "100% Online & Digital Delivery throughout the UK and internationally",
  registeredAddress: "Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ",
  locationDisplay: "Hounslow, London, United Kingdom",
  quoteUrl: "/contact",
  servicesUrl: "/services",
  packagesUrl: "/packages",
  portfolioUrl: "/portfolio",
};

export const PRINT_NOTICE =
  "CRITICAL PRINT NOTICE: All print and menu design services (business cards, restaurant menus, brochures, flyers, and banners) are supplied strictly as high-resolution, print-ready digital files (vector PDF, 300 DPI CMYK). Physical printing, paper manufacturing, and postal delivery are NOT included.";

export const VERIFIED_SERVICES = [
  {
    id: "web-dev",
    title: "Custom Website & E-commerce Development",
    description: "Bespoke high-performance Next.js and React websites with tailored e-commerce pipelines, CMS integrations, and sub-second load times.",
    deliverables: "Production-ready website codebase, responsive across mobile, tablet, and desktop, WCAG 2.2 AA accessible, SEO-optimised.",
  },
  {
    id: "mobile-web-apps",
    title: "Mobile & Web Application Development",
    description: "Tailored full-stack digital web applications and progressive web platforms with secure API architectures, database models, and real-time interaction.",
    deliverables: "Bespoke web application platforms, client dashboards, authentication, and workflow automation.",
  },
  {
    id: "qr-menus",
    title: "Interactive QR Digital Menus",
    description: "Lightning-fast, mobile-first touchless digital menus for UK restaurants, cafés, bars, and hospitality venues. Updated instantly without reprints.",
    deliverables: "Hosted digital menu interface, QR code generation, category filtering, allergen flags, and high-resolution digital print-ready table talker files.",
  },
  {
    id: "ai-video",
    title: "AI Promotional & Spokesperson Videos",
    description: "Hyper-realistic cinematic AI video production, realistic virtual brand spokespersons, scriptwriting, multilingual dubbing, and commercial colour grading.",
    deliverables: "High-definition 1080p/4K MP4 videos, horizontal (16:9) or vertical (9:16), commercial audio licensing, synced closed captions.",
  },
  {
    id: "social-media",
    title: "Instagram Reels & TikTok Content Creation",
    description: "High-retention short-form vertical videos crafted to capture attention within the first 2 seconds with dynamic animated typography, sound design, and viral pacing.",
    deliverables: "Optimised vertical MP4 files (9:16), content batch production, hook formulation, and thumbnail design.",
  },
  {
    id: "social-management",
    title: "Social Media Management & Creative Strategy",
    description: "Cohesive multi-platform management across Instagram, TikTok, LinkedIn, and Facebook with scheduled posting calendars, branded templates, and audience growth assets.",
    deliverables: "Monthly content strategy, branded social media template kits, carousel graphics, and community interaction guidelines.",
  },
  {
    id: "branding",
    title: "Logo & Brand Identity Design",
    description: "Distinctive corporate visual identities crafted to stand out in the British market. Modern minimalist and bold typography-led styling.",
    deliverables: "Vector master files (SVG, AI, EPS), web and print exports, colour palette codes (RGB, CMYK, HEX), typography hierarchy, and brand usage guide.",
  },
  {
    id: "print-design",
    title: "Print-Ready Graphic Design",
    description: "Bespoke graphic design for business cards, luxury menus, company brochures, marketing flyers, and exhibition roll-up banners.",
    deliverables: "Supplied as 300 DPI, CMYK, vector print-ready digital PDF files with bleed and crop marks. (Physical printing NOT included).",
  },
  {
    id: "seo",
    title: "Technical SEO & Google Business Profile",
    description: "Comprehensive on-page, technical, and local UK SEO engineering to secure premier rankings across Google search and map packs.",
    deliverables: "JSON-LD schema markup, Core Web Vitals optimization, semantic tag restructuring, and Google Business Profile setup.",
  },
  {
    id: "cv-services",
    title: "ATS-Friendly CV, Cover Letter & LinkedIn Makeovers",
    description: "Executive career documentation tailored to bypass Applicant Tracking Systems (ATS) and impress UK corporate hiring managers.",
    deliverables: "Dual-format delivery (editable Word .docx and pristine ATS-compliant PDF), matching cover letter template, and LinkedIn headline/profile overhaul.",
  },
];

export const VERIFIED_PACKAGES = [
  {
    name: "Startup Digital Brand Pack",
    bestFor: "Early-stage UK startups, founders, and new business ventures.",
    inclusions: [
      "Bespoke multi-page high-performance Next.js website",
      "Custom vector logo design with full brand style guide",
      "Social media launch kit (profile graphics, banners, launch posts)",
      "Technical SEO foundation and Google Search Console indexation",
    ],
    pricingRule: "Bespoke quotation provided upon review of project scope.",
  },
  {
    name: "Restaurant Digital Menu & Social Pack",
    bestFor: "Restaurants, cafes, bistros, gastro-pubs, and hospitality brands.",
    inclusions: [
      "Interactive QR digital menu with real-time menu management",
      "300 DPI print-ready table talker & window QR graphic files",
      "3 branded promotional reels showcasing signature dishes",
      "Google Business Profile optimization for local dining searches",
    ],
    pricingRule: "Bespoke quotation provided upon review of menu complexity and requirements.",
  },
  {
    name: "Monthly AI Video & Social Pack",
    bestFor: "Brands seeking consistent, high-converting social media visibility.",
    inclusions: [
      "8 to 16 high-impact vertical video reels/TikToks per month",
      "AI spokesperson generation, scriptwriting, and licensed sound design",
      "Dynamic typography and motion captioning",
      "Monthly performance insights and concept ideation",
    ],
    pricingRule: "Retainer-based bespoke quotation based on monthly video volume.",
  },
  {
    name: "Career Boost CV Pack",
    bestFor: "Professionals, contractors, executives, and career changers.",
    inclusions: [
      "100% ATS-optimised executive CV redesign",
      "Bespoke matching cover letter template",
      "Complete LinkedIn profile optimization with keyword strategy",
      "Direct revision cycle with our career specialist",
    ],
    pricingRule: "Bespoke quotation provided based on career level and depth of documentation.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do you handle physical printing for menus and business cards?",
    answer: "No. All print designs (menus, business cards, flyers, brochures, banners) are delivered strictly as high-resolution, print-ready digital files (vector PDF, 300 DPI CMYK with bleed and crop marks). Clients may send these files to their preferred local or online commercial printing company. We do not manufacture or ship physical paper.",
  },
  {
    question: "How long does a website take to build?",
    answer: "Project timelines depend on the depth of features, pages, integrations, and content readiness. Our team provides an accurate timeline estimate during the initial quotation review.",
  },
  {
    question: "Can I receive a quote for my project?",
    answer: "Yes! You can complete our interactive 4-step quotation wizard at /contact, submit your details here with me in this chat, or email hello@bigbendesigns.co.uk directly.",
  },
  {
    question: "Are your AI videos realistic?",
    answer: "Yes, we produce hyper-realistic AI spokesperson and commercial video content utilizing industry-leading video diffusion models, realistic voice synthesis, and broadcast-grade post-production colour grading.",
  },
  {
    question: "Is BIGBEN Designs a registered UK company?",
    answer: "Yes, BIGBEN Designs Limited is incorporated in England and Wales under Company Registration No. 13798421. We operate 100% online, serving clients across London, the UK, and internationally.",
  },
];

