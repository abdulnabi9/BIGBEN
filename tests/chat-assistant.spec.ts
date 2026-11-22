import { test, expect } from "@playwright/test";

test.describe("BIGBEN AI Website Sales Assistant — API & Security Suite", () => {
  test("POST /api/chat — returns grounded response for valid enquiry", async ({ request }) => {
    const res = await request.post("/api/chat", {
      data: {
        messages: [{ role: "user", content: "Tell me about your AI video services" }],
      },
    });

    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.reply).toBeTruthy();
    expect(data.reply.toLowerCase()).toContain("ai video");
    expect(Array.isArray(data.suggestedActions)).toBe(true);
    expect(data.suggestedActions.length).toBeGreaterThan(0);
    expect(res.headers()["x-ratelimit-remaining"]).toBeDefined();
  });

  test("POST /api/chat — enforces strict print-ready digital boundary notice", async ({ request }) => {
    const res = await request.post("/api/chat", {
      data: {
        messages: [{ role: "user", content: "Do you print paper restaurant menus and ship them?" }],
      },
    });

    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.reply).toContain("print-ready digital files");
    expect(data.reply).toContain("Physical printing");
  });

  test("POST /api/chat — rejects empty message with 400", async ({ request }) => {
    const res = await request.post("/api/chat", {
      data: {
        messages: [{ role: "user", content: "   " }],
      },
    });

    expect(res.status()).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Invalid request payload");
  });

  test("POST /api/chat — enforces 500 character limit per message", async ({ request }) => {
    const longMessage = "a".repeat(501);
    const res = await request.post("/api/chat", {
      data: {
        messages: [{ role: "user", content: longMessage }],
      },
    });

    expect(res.status()).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Invalid request payload");
  });

  test("POST /api/chat/lead — validates required fields and consent", async ({ request }) => {
    const res = await request.post("/api/chat/lead", {
      data: {
        name: "Test User",
        email: "not-an-email",
        service: "Website Development",
        description: "Need a brand new website",
        consent: false,
      },
    });

    expect(res.status()).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Validation failed");
    expect(data.details.email).toBeDefined();
    expect(data.details.consent).toBeDefined();
  });

  test("POST /api/chat/lead — rejects honeypot spam bot submission", async ({ request }) => {
    const res = await request.post("/api/chat/lead", {
      data: {
        name: "Spam Bot",
        email: "bot@spam.com",
        service: "SEO",
        description: "Buy cheap backlinks now",
        consent: true,
        botCatch: "I am a spam crawler",
      },
    });

    expect(res.status()).toBe(400);
  });

  test("POST /api/chat/lead — accepts valid qualified lead and returns reference ID", async ({ request }) => {
    const res = await request.post("/api/chat/lead", {
      data: {
        name: "Arthur Pendelton",
        email: "arthur@londonbistro.co.uk",
        phone: "+44 20 7946 0912",
        service: "Restaurant Digital Menu & Social Pack",
        description: "Looking for an interactive QR menu and 3 promotional launch reels for our Mayfair venue.",
        budget: "£3,000 - £5,000",
        timeline: "Within 1 Month",
        consent: true,
      },
    });

    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.referenceId).toMatch(/^BBD-AI-\d{6}$/);
  });
});

test.describe("BIGBEN AI Website Sales Assistant — Responsive & UI Suite", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Dismiss cookie banner if present so it doesn't overlap chat trigger
    const acceptCookies = page.getByRole("button", { name: "Accept All" });
    if (await acceptCookies.isVisible({ timeout: 2000 }).catch(() => false)) {
      await acceptCookies.click();
    }
  });

  test("Desktop Viewport (1440x900) — Open/close, suggestions, and keyboard navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    const trigger = page.locator("button[aria-label*='AI sales concierge']");
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click({ force: true });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    const dialog = page.locator("section[role='dialog']");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    await expect(dialog.getByText("BIGBEN Concierge")).toBeVisible();
    await expect(dialog.getByText("Suggested questions:")).toBeVisible();

    const suggestionPill = dialog.getByRole("button", { name: /Do you print menus\?/i }).first();
    await expect(suggestionPill).toBeVisible();
    await suggestionPill.click();

    await expect(dialog.getByText("Do you print menus?").first()).toBeVisible();
    await expect(dialog.getByText("Notice on Print Design:")).toBeVisible({ timeout: 10000 });
    await expect(dialog.getByText("print-ready digital files").first()).toBeVisible();

    // Take Desktop Screenshot
    await page.screenshot({ path: "docs/screenshots/chat/chat-desktop-1440.png" });

    // Verify Escape key closes dialog
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  });

  test("Mobile Viewport (375x812) — Full responsive drawer and touch ergonomics", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    const trigger = page.locator("button[aria-label*='AI sales concierge']");
    await expect(trigger).toBeVisible();
    await trigger.click({ force: true });

    const dialog = page.locator("section[role='dialog']");
    await expect(dialog).toBeVisible();

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.width).toBeGreaterThanOrEqual(370);
    }

    const input = dialog.locator("input[placeholder*='Ask about AI video']");
    await expect(input).toBeVisible();
    await input.fill("What packages do you have?");
    await dialog.locator("button[aria-label='Send message']").click();

    await expect(dialog.getByText("Startup Digital Brand Pack").first()).toBeVisible({ timeout: 10000 });

    // Take Mobile Screenshot
    await page.screenshot({ path: "docs/screenshots/chat/chat-mobile-375.png" });

    // Close on mobile
    await dialog.locator("button[aria-label='Close chat']").click();
    await expect(dialog).not.toBeVisible();
  });
});
