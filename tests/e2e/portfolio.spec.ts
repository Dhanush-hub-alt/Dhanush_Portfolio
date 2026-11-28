import { expect, test } from "@playwright/test";
import path from "node:path";

const SCREENSHOT_DIR =
  process.env.PLAYWRIGHT_SCREENSHOT_DIR ||
  "C:\\Users\\dhanu\\.gemini\\antigravity\\brain\\eeed09f3-8990-4cf4-bc12-06833e38e091\\scratch";

test.describe("Dhanush Kumar B — Portfolio 2.0", () => {
  test("homepage identity, single-line full name, removed lines/text, all repos, and responsive widths", async ({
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
    await expect(h1).toHaveText("DHANUSH KUMAR BOOPATHI");
    await expect(page.getByText("05 / INTERNSHIPS & TRAINING")).toHaveCount(0);
    await expect(page.getByText("Learning through experience.")).toHaveCount(0);
    await expect(page.getByText(/Designed with purpose\. Developed with passion\./i)).toHaveCount(0);

    // Ensure single-line H1 on desktop
    const h1Height = await h1.evaluate((el) => el.getBoundingClientRect().height);
    expect(h1Height).toBeLessThan(70);

    // Ensure all public repositories section includes Dhanush_Portfolio
    await expect(page.locator("#activity").getByText("Dhanush_Portfolio")).toBeVisible();

    // Check PWA manifest endpoint
    const manifestRes = await page.request.get("/manifest.webmanifest");
    expect(manifestRes.status()).toBe(200);

    // Check desktop/tablet/mobile viewports for zero horizontal overflow & single-line H1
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
      const check = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        h1Height: document.querySelector("h1")?.getBoundingClientRect().height ?? 0,
      }));
      expect(check.scrollWidth, `Overflow at ${width}px`).toBeLessThanOrEqual(check.innerWidth);
      expect(check.h1Height, `H1 wrapped at ${width}px`).toBeLessThan(65);
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "desktop-dark.png") });

    await page.getByRole("button", { name: "Switch to light theme" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "desktop-light.png") });

    await page.getByRole("button", { name: "Switch to dark theme" }).first().click();
    expect(consoleErrors).toEqual([]);
  });

  test("experience page has no Education section, mobile/tablet footer shows copyright only", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/experience");
    await expect(page.locator("#education")).toHaveCount(0);
    await expect(page.getByText("Vani Vidyalaya Matriculation Higher Secondary School")).toHaveCount(
      0
    );

    // Mobile & tablet footer checks on Home
    for (const [width, height] of [
      [768, 1024],
      [390, 844],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const footer = page.locator("footer");
      await expect(footer).toContainText("© 2026 Dhanush Kumar Boopathi.");
      await expect(footer.getByText("Navigation")).toBeHidden();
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
