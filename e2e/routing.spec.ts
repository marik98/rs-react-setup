import { expect, test } from '@playwright/test';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: '',
  origin: { name: 'Earth' },
  location: { name: 'Citadel' },
};

const morty = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: '',
  origin: { name: 'Earth' },
  location: { name: 'Earth' },
};

test.beforeEach(async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character**', async (route) => {
    const url = new URL(route.request().url());

    if (/\/character\/\d+$/u.test(url.pathname)) {
      const id = url.pathname.split('/').pop();
      await route.fulfill({ json: id === '2' ? morty : rick });
      return;
    }

    const name = url.searchParams.get('name');
    if (name) {
      const results = name.toLowerCase().includes('morty') ? [morty] : [rick];
      await route.fulfill({
        json: {
          info: { count: results.length, pages: 1, next: null, prev: null },
          results,
        },
      });
      return;
    }

    const pageNum = Number(url.searchParams.get('page') ?? '1');
    await route.fulfill({
      json: {
        info: { count: 2, pages: 2, next: null, prev: null },
        results: pageNum === 2 ? [morty] : [rick],
      },
    });
  });
});

test('pagination updates URL and visible items', async ({ page }) => {
  await page.goto('/characters?page=1');
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
  await expect(page.getByText('Страница 1 из 2')).toBeVisible();

  await page.getByRole('button', { name: 'Вперёд' }).click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByText('Morty Smith')).toBeVisible();
  await expect(page.getByText('Страница 2 из 2')).toBeVisible();
});

test('opens detail via Outlet and closes it', async ({ page }) => {
  await page.goto('/characters?page=1');
  await page.getByRole('link', { name: 'Rick Sanchez' }).click();

  await expect(page).toHaveURL(/\/characters\/1\?page=1/u);
  await expect(page.getByText('Статус: Alive')).toBeVisible();

  await page.getByRole('button', { name: 'Закрыть' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByText('Статус: Alive')).toBeHidden();
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});

test('search updates URL, resets page and filters results', async ({ page }) => {
  await page.goto('/characters?page=2');
  await expect(page.getByText('Morty Smith')).toBeVisible();

  await page.getByLabel('Поиск персонажа').fill('rick');

  await expect(page).toHaveURL(/search=rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});

test('unknown route renders 404 page with link back', async ({ page }) => {
  await page.goto('/does-not-exist');

  await expect(page.getByRole('heading', { name: '404 — Страница не найдена' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Вернуться в каталог' })).toHaveAttribute(
    'href',
    '/characters?page=1',
  );
});
