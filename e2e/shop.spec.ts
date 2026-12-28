import { expect, test } from '@playwright/test';

test('adds product to cart and increases quantity', async ({ page }) => {
  await page.goto('/');
  const addButton = page.getByRole('button', { name: /add to cart/iu }).first();
  await addButton.click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await addButton.click();
  await expect(page.getByRole('heading', { name: 'Cart (2)' })).toBeVisible();
});

test('changes quantity and removes item from cart', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  const quantityInput = page.getByLabel(/quantity for/iu);
  await quantityInput.fill('3');
  await expect(page.getByRole('heading', { name: 'Cart (3)' })).toBeVisible();
  await page.getByRole('button', { name: /remove/iu }).click();
  await expect(page.getByRole('heading', { name: 'Cart (0)' })).toBeVisible();
});

test('cart persists across navigation and reload', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.getByRole('button', { name: /about/iu }).click();
  await expect(page.getByRole('heading', { name: /about/iu })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.getByRole('button', { name: /shop/iu }).click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
});

test('theme toggles and persists across reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /toggle theme/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
