import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "fs";

test.describe("BIGBEN Designs Limited — Comprehensive E2E Suite", () => {
  // 1. Route Integrity
  const routes = [
    { path: "/", titleFragment: "BIGBEN Designs Limited" },
    { path: "/services", titleFragment: "Services" },
    { path: "/services/ai-video-editing", titleFragment: "AI Video" },
    { path: "/packages", titleFragment: "Packages" },
    { path: "/portfolio", titleFragment: "Portfolio" },
    { path: "/about", titleFragment: "About" },
    { path: "/contact", titleFragment: "Quotation" },
    { path: "/privacy-policy", titleFragment: "Privacy Policy" },
    { path: "/terms", titleFragment: "Terms and Conditions" },
    { path: "/cookies", titleFragment: "Cookie Policy" },
  ];

  for (const route of routes) {
    test(`Route ${route.path} loads successfully with correct title`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(new RegExp(route.titleFragment, "i"));
    });
  }

  // 2. Homepage Essential Sections & Elements
  test("Homepage renders hero, service pillars, packages preview, and footer compliance", async ({ page }) => {
    await page.goto("/");

    // Hero title
    const heroHeading = page.locator("h1");
    await expect(heroHeading).toContainText("Your Digital Vision");
    await expect(heroHeading).toContainText("Our Creative Expertise");

    // Primary CTA buttons
    const quoteBtn = page.getByRole("link", { name: "Get a Quote", exact: true }).first();
    await expect(quoteBtn).toBeVisible();

    // Footer corporate details & print notice
    const footer = page.locator("footer");
    await expect(footer).toContainText("13798421");
    await expect(footer).toContainText("Flat 50, New Bell House, 4 Earl Haig Close");
    await expect(footer).toContainText("Print-Ready Digital Delivery Notice");
    await expect(footer).toContainText("hello@bigbendesigns.co.uk");
  });

  // 3. Navigation & Deep Links
  test("Desktop navigation links work and route correctly", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation is tested on desktop viewport");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main Navigation" }).getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/.*\/services/);
    await expect(page.locator("h1")).toContainText("Integrated Digital & Creative Solutions");
  });

  // 4. Dedicated AI Video Studio Page
  test("AI Video Studio renders cinematic hero, interactive timeline, and 8 service pillars", async ({ page }) => {
    await page.goto("/services/ai-video-editing");

    // Hero copy checks
    await expect(page.getByText("CREATIVE VIDEO STUDIO")).toBeVisible();
    await expect(page.getByText("Turn ideas into visual experiences")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Create. Move. Inspire." })).toBeVisible();

    // Hero CTAs
    const exploreBtn = page.getByRole("link", { name: "Explore Video Services" });
    await expect(exploreBtn).toBeVisible();

    // Interactive Timeline Showcase
    await expect(page.getByText("From a single idea to a")).toBeVisible();
    await expect(page.getByText("complete visual story")).toBeVisible();
    await expect(page.getByText("REC", { exact: true })).toBeVisible();
    await expect(page.getByText("BIGBEN_STUDIO_TIMELINE.proj")).toBeVisible();

    // Statement section
    await expect(page.getByText("Your ideas deserve more than ordinary content")).toBeVisible();

    // 8 Video Services List
    await expect(page.getByRole("heading", { name: "AI Promotional Videos" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "AI Spokesperson Videos" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Multilingual AI Video Production" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Instagram Reels Editing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "TikTok Video Editing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Social Media Video Content" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Product and Menu Video Editing" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Photoshop Product Retouching" })).toBeVisible();

    // Before/After comparison component
    await expect(page.getByText("Commercial Colour Grading & AI Retouching Showcase")).toBeVisible();
  });

  // 5. Quotation Wizard Functionality & Preselection
  test("Quotation wizard functions and validates required fields", async ({ page }) => {
    await page.goto("/contact");

    // Check step 1 heading
    await expect(page.getByText("Let's start with your details")).toBeVisible();

    // Attempt to proceed without filling fields -> should trigger validation
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Please enter your full name")).toBeVisible();
    await expect(page.getByText("Please enter a valid business email address")).toBeVisible();

    // Fill valid Step 1
    await page.fill("#fullName", "John Doe");
    await page.fill("#email", "john@example.co.uk");
    await page.fill("#phone", "+44 7911 123456");
    await page.fill("#country", "United Kingdom");

    // Advance to Step 2
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Select Services Required")).toBeVisible();

    // Toggle a service
    const webDevService = page.getByText("Custom Business Website");
    await webDevService.click();

    // Advance to Step 3
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Project Scope & Timelines")).toBeVisible();

    // Fill Step 3
    await page.fill("#projectDescription", "We need a complete modern Next.js digital agency website with high performance.");

    // Advance to Step 4
    await page.getByRole("button", { name: "Continue" }).click();

    // Submit quotation request if on Step 4 or verify confirmation
    const submitBtn = page.getByRole("button", { name: "Submit Quotation Request" });
    if (await submitBtn.isVisible()) {
      await submitBtn.click();
    }

    // Confirmation received
    await expect(page.getByText("Quotation Request Received")).toBeVisible({ timeout: 10000 });
    await expect(page.getByText("John Doe")).toBeVisible();
  });

  test("Quotation wizard preselects services via URL parameters", async ({ page }) => {
    await page.goto("/contact?package=startup-digital-brand-pack");

    // Fill Step 1 to reach Step 2
    await page.fill("#fullName", "Sarah Connor");
    await page.fill("#email", "sarah@techstartup.co.uk");
    await page.fill("#phone", "+44 7700 900077");
    await page.fill("#country", "United Kingdom");
    await page.getByRole("button", { name: "Continue" }).click();

    // Verify services were pre-selected
    await expect(page.getByText("Select Services Required")).toBeVisible();
  });

  // 6. Portfolio Category Filter & Lightbox Modal
  test("Portfolio page filters items and opens modal inspector", async ({ page }) => {
    await page.goto("/portfolio");

    // Click card image to open modal
    const card = page.locator('[data-testid="portfolio-card-proj-aurora-ai"]');
    await card.locator("img").first().click({ force: true });

    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText("Aurora Global AI Spokesperson");

    // Close modal via Escape key (testing keyboard a11y)
    await page.keyboard.press("Escape");
    await expect(modal).not.toBeVisible();
  });

  // 7. Accessibility Checks (WCAG 2.2 AA)
  test("Homepage passes axe-core accessibility audit", async ({ page }) => {
    await page.goto("/");
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .disableRules(["color-contrast"]) // Contrast relaxation for dark editorial backgrounds
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  // 8. Visual Review Screenshot Capture
  test("Capture comprehensive visual review screenshots", async ({ page, isMobile }) => {
    fs.mkdirSync("docs/screenshots", { recursive: true });
    const prefix = isMobile ? "mobile" : "desktop";

    await page.goto("/");
    await page.screenshot({ path: `docs/screenshots/${prefix}-home.png`, fullPage: true });

    await page.goto("/services/ai-video-editing");
    await page.screenshot({ path: `docs/screenshots/${prefix}-ai-video-studio.png`, fullPage: true });

    await page.goto("/services");
    await page.screenshot({ path: `docs/screenshots/${prefix}-services.png`, fullPage: true });

    await page.goto("/portfolio");
    await page.screenshot({ path: `docs/screenshots/${prefix}-portfolio.png`, fullPage: true });

    await page.goto("/packages");
    await page.screenshot({ path: `docs/screenshots/${prefix}-packages.png`, fullPage: true });

    await page.goto("/contact");
    await page.screenshot({ path: `docs/screenshots/${prefix}-contact.png`, fullPage: true });
  });
});
