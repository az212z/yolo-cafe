import { test, expect } from "@playwright/test";

test.describe("Yolo Cafe site", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/index.html");
  });

  test("has RTL Arabic document", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page).toHaveTitle(/يولو كافيه/);
  });

  test("hero headline and CTAs render", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("عش اللحظة");
    await expect(page.locator(".hero-cta .btn-primary")).toBeVisible();
    await expect(page.locator(".hero-cta .btn-ghost")).toBeVisible();
  });

  test("trust bar cites real Google rating", async ({ page }) => {
    await expect(page.locator(".trust")).toContainText("4.5");
    await expect(page.locator(".trust")).toContainText("خرائط قوقل");
  });

  test("all images reference existing files", async ({ page }) => {
    // content images only (exclude the dynamic lightbox target)
    const imgs = page.locator("img:not(#lightbox-img)");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await expect(img).toHaveAttribute("alt", /.+/);
      // src must point at an existing curated file (HTTP 200)
      const src = await img.evaluate((el: HTMLImageElement) => el.currentSrc || el.src);
      const status = await page.evaluate(async (u) => {
        const r = await fetch(u, { method: "GET" });
        return r.status;
      }, src);
      expect(status).toBe(200);
      // and decode to real pixels once in view
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(async () => img.evaluate((el: HTMLImageElement) => el.naturalWidth), {
          timeout: 5000,
        })
        .toBeGreaterThan(0);
    }
  });

  test("mobile menu opens full-screen and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeHidden();
    await page.locator("#burger").click();
    await expect(menu).toBeVisible();
    const box = await menu.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(380);
    await page.locator("#menu-close").click();
    await expect(menu).toBeHidden();
  });

  test("no horizontal scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1
    );
    expect(overflow).toBeTruthy();
  });

  test("order form validates and builds WhatsApp link", async ({ page }) => {
    await page.locator("#order-form #name").fill("سعود");
    await page.locator("#order-form #phone").fill("0501234567");
    await page.locator("#order-form #item").selectOption("قهوة باردة");
    const waUrl = await page.evaluate(() => {
      let captured = "";
      (window as any).open = (u: string) => { captured = u; return null; };
      const f = document.getElementById("order-form") as HTMLFormElement;
      f.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      return new Promise<string>((res) =>
        setTimeout(() => res(captured), 900)
      );
    });
    expect(waUrl).toContain("wa.me/966548345445");
    const stored = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("yolo_orders") || "[]").length
    );
    expect(stored).toBeGreaterThan(0);
  });

  test("invalid form shows inline errors", async ({ page }) => {
    await page.locator("#submit-btn").click();
    await expect(page.locator("#err-name")).toHaveText(/اكتب اسمك/);
    await expect(page.locator("#err-phone")).toHaveText(/جوال/);
  });

  test("JSON-LD has CafeOrCoffeeShop with rating", async ({ page }) => {
    const ld = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(ld!);
    expect(data["@type"]).toBe("CafeOrCoffeeShop");
    expect(data.aggregateRating.ratingValue).toBe("4.5");
    expect(data.aggregateRating.reviewCount).toBe("958");
  });

  test("404 page has return link", async ({ page }) => {
    await page.goto("/404.html");
    await expect(page.locator("h1")).toContainText("404");
    await expect(page.locator("a.btn")).toContainText("العودة للرئيسية");
  });
});
