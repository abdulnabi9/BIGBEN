import { AIProvider, MessageRole, ProviderResult } from "./types";
import {
  COMPANY_FACTS,
  PRINT_NOTICE,
  VERIFIED_SERVICES,
  VERIFIED_PACKAGES,
  FAQ_ITEMS,
} from "./knowledge-base";

/**
 * Development & Testing Mock AI Provider
 * Simulates intelligent sales conversations without requiring paid API keys or internet access.
 */
export class MockAIProvider implements AIProvider {
  name = "MockAIProvider (Dev)";

  isAvailable(): boolean {
    return true;
  }

  async generateResponse(
    messages: Array<{ role: MessageRole; content: string }>
  ): Promise<ProviderResult> {
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user")?.content.toLowerCase() || "";

    // 1. Print / Physical Manufacturing Query
    if (
      lastUserMessage.includes("print") ||
      lastUserMessage.includes("paper") ||
      lastUserMessage.includes("ship") ||
      lastUserMessage.includes("business card")
    ) {
      return {
        reply: `**Notice on Print Design:**\n\n${PRINT_NOTICE}\n\nWe provide 300 DPI CMYK vector digital master files with industry-standard bleed and crop marks, ready for you to send to any commercial printer of your choice. Would you like to discuss a print-ready design project?`,
        suggestedActions: [
          "Get a Quote for Print Design",
          "Explore Other Services",
          "Contact the Team",
        ],
        isLeadPrompt: false,
        providerUsed: this.name,
      };
    }

    // 2. Pricing & Cost Queries
    if (
      lastUserMessage.includes("price") ||
      lastUserMessage.includes("cost") ||
      lastUserMessage.includes("how much") ||
      lastUserMessage.includes("fee") ||
      lastUserMessage.includes("rate")
    ) {
      return {
        reply: `At BIGBEN Designs, every project is crafted to client specifications, so we do not use rigid generic pricing. We provide bespoke, itemised quotations based on your exact feature set, design depth, and timelines.\n\nYou can explore our four turnkey packages at ${COMPANY_FACTS.packagesUrl}, or complete our quick 4-step quotation wizard at ${COMPANY_FACTS.quoteUrl}. I can also collect your project requirements right here!`,
        suggestedActions: [
          "Request a Bespoke Quote",
          "View Turnkey Packages",
          "Tell me about Packages",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // 3. Packages Query
    if (
      lastUserMessage.includes("package") ||
      lastUserMessage.includes("bundle") ||
      lastUserMessage.includes("startup pack") ||
      lastUserMessage.includes("restaurant pack")
    ) {
      const packageList = VERIFIED_PACKAGES.map(
        (p) => `• **${p.name}**: Best for ${p.bestFor}`
      ).join("\n");

      return {
        reply: `We offer four structured turnkey solution packs designed for UK businesses:\n\n${packageList}\n\nWhich of these best aligns with your goals?`,
        suggestedActions: [
          "Startup Digital Brand Pack",
          "Restaurant Digital Menu & Social Pack",
          "Monthly AI Video Pack",
          "Career Boost CV Pack",
        ],
        isLeadPrompt: false,
        providerUsed: this.name,
      };
    }

    // 4. AI Video Production
    if (
      lastUserMessage.includes("video") ||
      lastUserMessage.includes("ai video") ||
      lastUserMessage.includes("reel") ||
      lastUserMessage.includes("tiktok") ||
      lastUserMessage.includes("avatar")
    ) {
      return {
        reply: `Our **AI Video Studio** produces hyper-realistic promotional videos, virtual brand spokespersons, and high-retention Instagram Reels/TikToks.\n\nWe provide commercial scriptwriting, dynamic motion typography, licensed audio, and multi-language voice synthesis. You can view our live video playhead demos on the AI Video Studio page!`,
        suggestedActions: [
          "Quote for AI Video",
          "Monthly Video Pack",
          "See Video Services",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // 5. Website & Web Apps
    if (
      lastUserMessage.includes("website") ||
      lastUserMessage.includes("web") ||
      lastUserMessage.includes("app") ||
      lastUserMessage.includes("e-commerce")
    ) {
      return {
        reply: `We build bespoke high-performance websites and digital applications using **Next.js 15, React, TypeScript, and Tailwind CSS**. Our builds feature sub-second load times, mobile-first responsiveness, and complete WCAG 2.2 AA accessibility.\n\nWould you like to build a new business website, an e-commerce platform, or a web application?`,
        suggestedActions: [
          "Request a Website Quote",
          "Explore Startup Pack",
          "View Portfolio",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // 6. QR Digital Menus
    if (
      lastUserMessage.includes("menu") ||
      lastUserMessage.includes("qr") ||
      lastUserMessage.includes("restaurant")
    ) {
      return {
        reply: `Our **Interactive QR Digital Menus** offer touchless, instant mobile browsing for hospitality venues with zero app downloads required. Includes allergen filtering, instant price updates, and high-resolution print-ready table talker graphic files.\n\n*(Note: Table talker graphics are delivered as 300 DPI digital print-ready files; physical printing is not included).*`,
        suggestedActions: [
          "Restaurant Menu Pack",
          "Request Menu Quote",
          "Speak with the Team",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // 7. CV & Career Services
    if (
      lastUserMessage.includes("cv") ||
      lastUserMessage.includes("resume") ||
      lastUserMessage.includes("linkedin") ||
      lastUserMessage.includes("job")
    ) {
      return {
        reply: `Our **Career Boost CV Pack** delivers 100% ATS-compliant executive CV redesigns, bespoke cover letters, and comprehensive LinkedIn headline and summary optimizations to help you secure interviews in the UK corporate market.`,
        suggestedActions: [
          "Career Boost CV Pack",
          "Get CV Quotation",
          "Email hello@bigbendesigns.co.uk",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // 8. Human Contact / Escalation
    if (
      lastUserMessage.includes("human") ||
      lastUserMessage.includes("person") ||
      lastUserMessage.includes("call") ||
      lastUserMessage.includes("speak") ||
      lastUserMessage.includes("talk")
    ) {
      return {
        reply: `You can reach our team directly at **${COMPANY_FACTS.contactEmail}**, or submit your project details with me here and our team will get in touch with you promptly!`,
        suggestedActions: [
          "Submit Project Enquiry",
          "Open Quote Wizard",
          "Email Direct",
        ],
        isLeadPrompt: true,
        providerUsed: this.name,
      };
    }

    // Default Overview
    return {
      reply: `Hello! I am the **BIGBEN AI Concierge**. I'm here to help you explore our digital creative services:\n\n• **Web & App Development** (Next.js, bespoke e-commerce)\n• **Cinematic AI Video & Social Reels**\n• **Brand Identity & Print-Ready Graphics**\n• **QR Digital Menus for Restaurants**\n• **ATS Executive CV Services**\n\nHow can we help your business grow today?`,
      suggestedActions: [
        "Tell me about Packages",
        "AI Video Production",
        "Website Development",
        "Get a Bespoke Quote",
      ],
      isLeadPrompt: false,
      providerUsed: this.name,
    };
  }
}

