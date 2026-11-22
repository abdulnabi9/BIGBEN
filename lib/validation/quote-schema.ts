import { z } from "zod";

export const SERVICE_OPTIONS = [
  { id: "web-dev", label: "Custom Business Website", category: "web-app" },
  { id: "ecommerce", label: "E-Commerce Website", category: "web-app" },
  { id: "mobile-app", label: "Mobile Application", category: "web-app" },
  { id: "web-app", label: "Custom Web Application", category: "web-app" },
  { id: "qr-menu", label: "QR Digital Menu Solution", category: "web-app" },
  { id: "web-maintenance", label: "Website Maintenance & Care Plan", category: "web-app" },
  { id: "ai-promo-video", label: "AI Promotional Video", category: "ai-video" },
  { id: "ai-spokesperson", label: "AI Spokesperson & Avatar", category: "ai-video" },
  { id: "ai-multilingual", label: "Multilingual AI Video", category: "ai-video" },
  { id: "reels-tiktok", label: "Instagram Reels & TikTok Content", category: "ai-video" },
  { id: "social-management", label: "Social Media Growth & Management", category: "ai-video" },
  { id: "photoshop-retouch", label: "Photoshop Product & Menu Retouching", category: "ai-video" },
  { id: "logo-branding", label: "Logo & Brand Identity Kit", category: "graphic-design" },
  { id: "business-cards", label: "Digital Print-Ready Business Cards", category: "graphic-design" },
  { id: "restaurant-menu-design", label: "Restaurant & Takeaway Menu Design", category: "graphic-design" },
  { id: "marketing-collateral", label: "Brochures, Flyers & Banners (Print-Ready)", category: "graphic-design" },
  { id: "seo-audit", label: "Technical & On-Page SEO", category: "seo" },
  { id: "google-business", label: "Google Business Profile & Local SEO", category: "seo" },
  { id: "cv-ats-package", label: "ATS-Friendly Professional CV Package", category: "cv-career" },
  { id: "linkedin-optimisation", label: "LinkedIn Profile & Cover Letter", category: "cv-career" },
  { id: "other", label: "Other Bespoke Digital Project", category: "other" },
] as const;

export const BUDGET_RANGES = [
  { id: "under-1k", label: "Under £1,000 (Agile Projects & CVs)" },
  { id: "1k-3k", label: "£1,000 – £3,000 (Brand Kits, Menus & Websites)" },
  { id: "3k-5k", label: "£3,000 – £5,000 (E-Commerce & Full Video Suites)" },
  { id: "5k-10k", label: "£5,000 – £10,000 (Custom Web Apps & Retainers)" },
  { id: "10k-plus", label: "£10,000+ (Comprehensive Enterprise Solutions)" },
] as const;

export const TIMELINE_OPTIONS = [
  { id: "urgent", label: "Urgent (Within 7–14 days)" },
  { id: "standard", label: "Standard (2–4 weeks)" },
  { id: "flexible", label: "Flexible (1–2 months)" },
] as const;

export const quoteFormSchema = z.object({
  // Step 1: Customer details
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid business email address"),
  phone: z.string().min(7, "Please enter a valid contact phone number"),
  businessName: z.string().optional(),
  country: z.string().min(2, "Please specify your country"),

  // Step 2: Selected services
  services: z.array(z.string()).min(1, "Please select at least one service of interest"),

  // Step 3: Project details
  projectDescription: z
    .string()
    .min(10, "Please provide a brief outline of your goals (min 10 characters)")
    .max(3000, "Description cannot exceed 3000 characters"),
  budgetRange: z.string().min(1, "Please select an estimated budget range"),
  timeline: z.string().min(1, "Please select an expected delivery timeframe"),
  preferredContact: z.enum(["email", "phone"], {
    errorMap: () => ({ message: "Please choose a contact method" }),
  }),

  // Honeypot for spam mitigation
  botCatch: z.string().max(0, "Bot detected").optional(),

  // Consent
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "You must accept the privacy policy to submit an enquiry" }),
  }),
  marketingConsent: z.boolean().default(false),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;

