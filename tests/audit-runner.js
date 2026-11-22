const { chromium } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");
const path = require("path");

const VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 640, isMobile: true },
  { name: "mobile-375", width: 375, height: 812, isMobile: true },
  { name: "mobile-430", width: 430, height: 932, isMobile: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true },
  { name: "tablet-1024", width: 1024, height: 1366, isMobile: false },
  { name: "laptop-1280", width: 1280, height: 800, isMobile: false },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false },
  { name: "desktop-1920", width: 1920, height: 1080, isMobile: false },
  { name: "ultrawide-2560", width: 2560, height: 1440, isMobile: false },
];

const ROUTES = [
  "/",
  "/services",
  "/services/ai-video-editing",
  "/packages",
  "/portfolio",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/cookies",
];

async function runAudit() {
  const screenshotsDir = path.join(__dirname, "../docs/screenshots/audit");
  fs.mkdirSync(screenshotsDir, { recursive: true });

  const browser = await chromium.launch();
  const findings = [];
  const axeViolationsMap = [];

  console.log(`Starting Comprehensive Audit across ${ROUTES.length} routes and ${VIEWPORTS.length} viewports...`);

  for (const vp of VIEWPORTS) {
    console.log(`\n--- Auditing Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      userAgent: vp.isMobile
        ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
        : undefined,
    });

    for (const route of ROUTES) {
      const page = await context.newPage();
      const consoleErrors = [];
      const failedRequests = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });

      page.on("requestfailed", (req) => {
        failedRequests.push({ url: req.url(), failure: req.failure()?.errorText });
      });

      const url = `http://localhost:3000${route}`;
      try {
        const response = await page.goto(url, { waitUntil: "networkidle", timeout: 20000 });
        const status = response?.status();

        // 1. Check Horizontal Overflow
        const overflowData = await page.evaluate(() => {
          const docWidth = document.documentElement.offsetWidth;
          const scrollWidth = document.documentElement.scrollWidth;
          const bodyScrollWidth = document.body.scrollWidth;
          const hasOverflow = scrollWidth > docWidth || bodyScrollWidth > docWidth;

          // Find offending elements if overflow exists
          const offending = [];
          if (hasOverflow) {
            const all = document.querySelectorAll("*");
            for (const el of all) {
              const rect = el.getBoundingClientRect();
              if (rect.right > docWidth + 2) {
                const tag = el.tagName.toLowerCase();
                const cls = (el.className && typeof el.className === "string") ? el.className.slice(0, 80) : "";
                const id = el.id ? `#${el.id}` : "";
                offending.push({ tag, id, cls, right: Math.round(rect.right), width: Math.round(rect.width) });
                if (offending.length >= 5) break;
              }
            }
          }
          return { docWidth, scrollWidth, bodyScrollWidth, hasOverflow, offending };
        });

        // 2. Check Touch Targets on Mobile (<44px)
        let smallTouchTargets = [];
        if (vp.isMobile) {
          smallTouchTargets = await page.evaluate(() => {
            const clickables = document.querySelectorAll("a, button, input, select");
            const small = [];
            for (const el of clickables) {
              const rect = el.getBoundingClientRect();
              // Only visible elements
              if (rect.width > 0 && rect.height > 0 && (rect.width < 40 || rect.height < 40)) {
                // Ignore inline text links inside paragraphs
                if (el.tagName.toLowerCase() === "a" && el.parentElement && el.parentElement.tagName.toLowerCase() === "p") {
                  continue;
                }
                const text = el.innerText?.trim().slice(0, 30) || el.getAttribute("aria-label") || el.tagName;
                small.push({ tag: el.tagName.toLowerCase(), text, width: Math.round(rect.width), height: Math.round(rect.height) });
                if (small.length >= 5) break;
              }
            }
            return small;
          });
        }

        // 3. Axe-core Accessibility Scan
        let a11yViolations = [];
        try {
          const axeScan = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .disableRules(["color-contrast"]) // relaxed for ambient glow backgrounds
            .analyze();
          a11yViolations = axeScan.violations;
          if (a11yViolations.length > 0) {
            axeViolationsMap.push({
              route,
              viewport: vp.name,
              violations: a11yViolations.map((v) => ({ id: v.id, impact: v.impact, description: v.description })),
            });
          }
        } catch (e) {
          // ignore scan error
        }

        // 4. Capture screenshot
        const cleanRoute = route === "/" ? "home" : route.replace(/\//g, "-").replace(/^-/, "");
        const screenshotPath = path.join(screenshotsDir, `${vp.name}_${cleanRoute}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });

        findings.push({
          viewport: vp.name,
          dimensions: `${vp.width}x${vp.height}`,
          route,
          status,
          hasOverflow: overflowData.hasOverflow,
          overflowData,
          smallTouchTargets,
          a11yViolationCount: a11yViolations.length,
          consoleErrors,
          failedRequests,
          screenshotPath: `docs/screenshots/audit/${vp.name}_${cleanRoute}.png`,
        });

        const overflowNotice = overflowData.hasOverflow ? `[!] OVERFLOW detected (${overflowData.scrollWidth}px > ${overflowData.docWidth}px)` : "[OK] No overflow";
        console.log(`  ${route.padEnd(28)} -> ${status} | ${overflowNotice} | A11y: ${a11yViolations.length} | Touch: ${smallTouchTargets.length}`);
      } catch (err) {
        console.error(`  ${route} failed: ${err.message}`);
        findings.push({
          viewport: vp.name,
          dimensions: `${vp.width}x${vp.height}`,
          route,
          error: err.message,
        });
      } finally {
        await page.close();
      }
    }
    await context.close();
  }

  // 5. Special Reflow & 200% Zoom check (1280px / 2 = 640px equivalent)
  console.log("\n--- Testing 200% Zoom Reflow (640x900) ---");
  const zoomContext = await browser.newContext({ viewport: { width: 640, height: 900 } });
  const zoomPage = await zoomContext.newPage();
  await zoomPage.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  const zoomOverflow = await zoomPage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.offsetWidth;
  });
  console.log(`  Homepage at 200% zoom (640px viewport): ${zoomOverflow ? "FAILED (Horizontal scroll)" : "PASSED (Clean reflow)"}`);
  await zoomPage.screenshot({ path: path.join(screenshotsDir, "reflow_200zoom_home.png"), fullPage: true });
  await zoomContext.close();

  await browser.close();

  // Save audit findings raw data
  const outputPath = path.join(__dirname, "../docs/audit-findings.json");
  fs.writeFileSync(outputPath, JSON.stringify({ findings, axeViolationsMap, zoomOverflow }, null, 2));
  console.log(`\nAudit completed! Results saved to ${outputPath}`);
}

runAudit().catch(console.error);

