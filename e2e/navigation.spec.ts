import { expect, test } from "@playwright/test";

test("home page renders and main navigation links work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link").first().click();
  await expect(page).toHaveURL(/#/);
});

test("unknown url shows the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
});
