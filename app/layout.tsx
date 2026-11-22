import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bigbendesigns.co.uk"),
  title: {
    default: "BIGBEN Designs Limited | Premium UK Digital Creative Agency",
    template: "%s | BIGBEN Designs Limited",
  },
  description:
    "Premium British digital creative agency. Delivering bespoke Next.js websites, AI video production, Instagram Reels, print-ready vector branding, restaurant QR menus, and ATS CV makeovers.",
  keywords: [
    "Web design agency UK",
    "Website development services UK",
    "AI video production UK",
    "Social media management UK",
    "Graphic design services UK",
    "Restaurant digital menu design",
    "SEO services UK",
    "Professional CV design UK",
    "BIGBEN Designs Limited",
    "Hounslow London digital agency",
  ],
  authors: [{ name: "BIGBEN Designs Limited", url: "https://bigbendesigns.co.uk" }],
  creator: "BIGBEN Designs Limited",
  publisher: "BIGBEN Designs Limited",
  alternates: {
    canonical: "https://bigbendesigns.co.uk",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://bigbendesigns.co.uk",
    siteName: "BIGBEN Designs Limited",
    title: "BIGBEN Designs Limited | Premium UK Digital Creative Agency",
    description:
      "Your Digital Vision. Our Creative Expertise. Websites, web applications, AI video generation, print-ready graphic design, and executive career services.",
    images: [
      {
        url: "/assets/portfolio/websites/web-lumina-cloud.svg",
        width: 1200,
        height: 630,
        alt: "BIGBEN Designs Limited — Digital Creative Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BIGBEN Designs Limited | Premium UK Digital Creative Agency",
    description:
      "From bespoke Next.js websites and AI-powered video to vector branding and ATS CVs — everything your business needs, delivered 100% online.",
    images: ["/assets/portfolio/websites/web-lumina-cloud.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${instrumentSans.variable} ${instrumentSerif.variable} ${inter.variable}`}>
      <head>
        <OrganizationJsonLd />
      </head>
      <body className="bg-brand-black text-white flex flex-col min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-orange text-white font-bold rounded-lg shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />
        <CookieBanner />
      </body>
    </html>
  );
}

