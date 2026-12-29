import { expect, test } from "@playwright/test";

test("home renders and nav links reach their sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "How it works" }).click();
  await expect(page).toHaveURL(/#how$/);
});

test("faq keeps one question open at a time", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("button", { name: "Can I try Dundie today?" });
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("[data-faq] [aria-expanded=true]")).toHaveCount(1);
  await expect(page.locator("[data-faq] [role=region]:not([inert])")).toHaveCount(1);
  await q.click();
  await expect(page.locator("[data-faq] [aria-expanded=true]")).toHaveCount(0);
});

test("role tabs switch the prompt", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Travel English" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("travel", { timeout: 5000 });
});

for (const [os, userAgent, own, other] of [
  ["macOS", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "M4 Pro", "RTX 3060 Laptop"],
  ["Windows", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "RTX 3060 Laptop", "M4 Pro"],
  ["Linux", "Mozilla/5.0 (X11; Linux x86_64)", "RTX 3060 Laptop", "M4 Pro"],
] as const) {
  test.describe(`benchmark on ${os}`, () => {
    test.use({ userAgent });
    test("opens on the visitor's hardware and still switches", async ({ page }) => {
      const testedOn = { "M4 Pro": "M4 Pro, macOS", "RTX 3060 Laptop": "RTX 3060 Laptop, Linux" };
      await page.goto("/");
      await expect(page.getByText(testedOn[own], { exact: true })).toBeVisible();
      await page.getByRole("radio", { name: own }).press("ArrowLeft");
      await expect(page.getByText(testedOn[other], { exact: true })).toBeVisible();
      await expect(page.getByText(testedOn[own], { exact: true })).toBeHidden();
    });
  });
}

test("privacy page is reachable from the footer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Privacy");
});

test("changelog is reachable from the top navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Changelog" }).click();
  await expect(page).toHaveURL(/\/changelog\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Changelogs");
});

test.describe("changelog controls on a narrow screen", () => {
  test.use({ viewport: { width: 768, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  test("copy, machine switch and older versions work", async ({ page }) => {
    await page.goto("/changelog");
    await page.getByRole("button", { name: /^Copy ?: Update and start/ }).click();
    await expect(page.getByRole("button", { name: /^Copied ?: Update and start/ })).toBeVisible();
    await page.getByText("Apple Silicon", { exact: true }).click();
    await expect(page.getByText("Terminal 2: start the rest", { exact: true })).toBeVisible();

    const oldest = page.locator("[data-releases] article").last();
    await expect(oldest).toBeHidden();
    // A wider screen shows the version list, so every version it links to must show.
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(oldest).toBeVisible();
    await page.setViewportSize({ width: 768, height: 900 });
    await page.getByRole("button", { name: /Show older versions/ }).click();
    await expect(oldest).toBeVisible();
  });
});

test("version list marks the version being read", async ({ page }) => {
  await page.goto("/changelog");
  const nav = page.getByRole("navigation", { name: "Versions" });
  const current = nav.locator("[aria-current]");
  await expect(current).toHaveText("Next version");
  await nav.getByRole("link", { name: /0\.5\.0/ }).click();
  await expect(current).toContainText("0.5.0");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(current).toContainText("0.0.1");
});

test("unknown url shows the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
});

test("page scripts still work after a view transition", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => ((window as unknown as { __kept: boolean }).__kept = true));
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await page.getByRole("link", { name: "← Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
  // The window survived, so this was a client-side swap, not a full reload.
  expect(await page.evaluate(() => (window as unknown as { __kept?: boolean }).__kept)).toBe(true);
  const q = page.getByRole("button", { name: "Can I try Dundie today?" });
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("tab", { name: "Travel English" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("travel", { timeout: 5000 });
});
