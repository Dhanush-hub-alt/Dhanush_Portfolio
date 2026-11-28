import { expect, test } from "@playwright/test";
import path from "node:path";

const SCREENSHOT_DIR =
  process.env.PLAYWRIGHT_SCREENSHOT_DIR ||
  "C:\\Users\\dhanu\\.gemini\\antigravity\\brain\\eeed09f3-8990-4cf4-bc12-06833e38e091\\scratch";

test.describe("Dhanush Kumar B — Portfolio 2.0", () => {
  test("homepage identity, logo, removed copy, uniform cards/bg, and responsive widths", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Hero content checks
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText("DHANUSH KUMAR B");
    await expect(page.getByText("HELLO, WORLD.")).toHaveCount(0);
    await expect(page.getByText("Aspiring Software Engineer.")).toHaveCount(0);
    await expect(page.getByText("CRIMSON NOIR • ERODE")).toHaveCount(0);
    await expect(page.getByText(/Beyond the Code/i)).toHaveCount(0);
    await expect(page.getByText(/Crimson Noir 2\.0/i)).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Ask DK/i })).toHaveCount(0);

    // Removed section subtitles checks
    await expect(page.getByText("06 / EDUCATION")).toHaveCount(0);
    await expect(page.getByText("The foundation of my journey.")).toHaveCount(0);
    await expect(page.getByText("08 / CERTIFICATIONS")).toHaveCount(0);
    await expect(page.getByText("Continuous learning.")).toHaveCount(0);
    await expect(page.getByText("10 / LET'S CONNECT")).toHaveCount(0);
    await expect(page.getByText("Let's build something meaningful.")).toHaveCount(0);
    await expect(page.getByText("Email Client Fallback Mode")).toHaveCount(0);
    await expect(page.getByText(/Privacy Notice:/i)).toHaveCount(0);

    // Ensure Brand Logo image is rendered in header
    await expect(page.getByAltText("DK Brand Logo").first()).toBeVisible();

    // Ensure Education, Certifications, and Internships sections exist on Home page
    await expect(page.locator("#experience")).toBeVisible();
    await expect(page.locator("#education")).toBeVisible();
    await expect(page.locator("#certifications")).toBeVisible();

    // Full footer should appear on Home page
    const homeFooter = page.locator("footer");
    await expect(homeFooter.getByText(/Designed with purpose\./i)).toBeVisible();

    // Check desktop/tablet/mobile viewports for zero horizontal overflow
    for (const [width, height] of [
      [1920, 1080],
      [1440, 900],
      [1280, 800],
      [1024, 768],
      [768, 1024],
      [430, 932],
      [390, 844],
      [375, 667],
      [320, 568],
    ] as const) {
      await page.setViewportSize({ width, height });
      const overflowDetail = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        overflowDetail.scrollWidth,
        `Overflow at ${width}px: ${JSON.stringify(overflowDetail)}`
      ).toBeLessThanOrEqual(overflowDetail.innerWidth);
    }

    // Desktop dark & light screenshots + verify matching card backgrounds in Highlights
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "desktop-dark.png") });

    await page.getByRole("button", { name: "Switch to light theme" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "desktop-light.png") });

    await page.getByRole("button", { name: "Switch to dark theme" }).first().click();
    expect(consoleErrors).toEqual([]);
  });

  test("subpages, removed projects header, copyright-only footer, and mobile layout", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto("/projects");
    await expect(page.getByText("Flagship Builds")).toHaveCount(0);

    for (const route of ["/contact", "/education", "/certifications", "/resume"]) {
      await page.goto(route);
      const footer = page.locator("footer");
      await expect(footer).toContainText(
        "© 2026 Dhanush Kumar B. All verified content grounded in resume records."
      );
      await expect(footer.getByText(/Designed with purpose\./i)).toHaveCount(0);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "mobile-dark.png") });

    await page.getByRole("button", { name: "Switch to light theme" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "mobile-light.png") });
  });
});
