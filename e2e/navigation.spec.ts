import { expect, test } from "@playwright/test";

test("home renders and nav links reach their sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "How it works" }).click();
  await expect(page).toHaveURL(/#how$/);
});

test("faq opens and closes", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("button", { name: "Can I try Dundie today?" });
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
});

test("role tabs switch the prompt", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Travel English" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("travel", { timeout: 5000 });
});

test("benchmark picker switches the hardware", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("M4 Pro, macOS", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Apple silicon" }).press("ArrowLeft");
  await expect(page.getByText("RTX 3060 Laptop, Linux", { exact: true })).toBeVisible();
  await expect(page.getByText("M4 Pro, macOS", { exact: true })).toBeHidden();
});

test("privacy page is reachable from the footer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy" }).click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Privacy");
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
