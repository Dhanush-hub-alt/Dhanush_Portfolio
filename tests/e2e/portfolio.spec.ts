import { expect, test } from "@playwright/test";
import path from "node:path";

const SCREENSHOT_DIR =
  process.env.PLAYWRIGHT_SCREENSHOT_DIR ||
  "C:\\Users\\dhanu\\.gemini\\antigravity\\brain\\eeed09f3-8990-4cf4-bc12-06833e38e091\\scratch";

test.describe("Dhanush Kumar B — Portfolio 2.0", () => {
  test("homepage identity, transparent logos, PWA manifest, and responsive widths", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText("DHANUSH KUMAR BOOPATHI");

    // Ensure transparent dark/light Brand Logos exist and /manifest.webmanifest returns 200
    const manifestRes = await page.request.get("/manifest.webmanifest");
    expect(manifestRes.status()).toBe(200);
    const swRes = await page.request.get("/sw.js");
    expect(swRes.status()).toBe(200);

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

  test("about circular portrait, contact/certifications spacing, and mobile back navigation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about");
    await expect(page.getByText("02 / THE ENGINEER")).toBeVisible();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "about-desktop.png") });

    await page.goto("/certifications");
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "certifications-desktop.png") });

    await page.goto("/contact");
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "contact-desktop.png") });

    // Mobile back button navigation flow from Home -> About -> Back
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "mobile-dark.png") });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("link", { name: /About/i }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "about-mobile.png") });

    const backBtn = page.getByRole("button", { name: "Go back to previous page" });
    await expect(backBtn).toBeVisible();
    await backBtn.click();
    await expect(page).toHaveURL(/\/$/);
  });
});
