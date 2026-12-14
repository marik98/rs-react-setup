import { test, expect } from "@playwright/test";

test("app loads and shows weather dashboard heading", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /weather dashboard/iu })
  ).toBeVisible();
});