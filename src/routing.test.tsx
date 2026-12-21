import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';
import { AppRoutes } from './AppRoutes';
import { mockFetch } from './testUtils';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('renders list and switches pages', async () => {
  mockFetch();
  const user = userEvent.setup();
  renderAt('/characters?page=1');

  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByText('Страница 1 из 2')).toBeInTheDocument();
  expect(screen.queryByText(/Статус:/u)).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Вперёд' }));
  expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
  expect(screen.getByText('Страница 2 из 2')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Назад' }));
  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
});

test('redirects root to first page', async () => {
  mockFetch();
  renderAt('/');

  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
});

test('normalizes missing page param', async () => {
  mockFetch();
  renderAt('/characters');

  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
});

test('opens detail via Outlet and closes back to list', async () => {
  mockFetch();
  const user = userEvent.setup();
  renderAt('/characters?page=1');

  const link = await screen.findByRole('link', { name: /Rick Sanchez/iu });
  await user.click(link);

  expect(await screen.findByText('Статус: Alive')).toBeInTheDocument();
  expect(screen.getByText('Вид: Human')).toBeInTheDocument();
  expect(screen.getByText('Локация: Citadel')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Закрыть' }));
  await waitFor(() => {
    expect(screen.queryByText('Статус: Alive')).not.toBeInTheDocument();
  });
  expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
});

test('search resets page to 1 and filters results', async () => {
  const fetchMock = mockFetch();
  const user = userEvent.setup();
  renderAt('/characters?page=2');

  await screen.findByText('Morty Smith');
  await user.type(screen.getByLabelText('Поиск персонажа'), 'morty');

  expect(await screen.findByText('Страница 1 из 1')).toBeInTheDocument();
  expect(fetchMock.mock.calls.some(([input]) => String(input).includes('name=morty'))).toBe(true);

  await user.clear(screen.getByLabelText('Поиск персонажа'));
  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
});

test('shows empty state for unknown search', async () => {
  mockFetch();
  const user = userEvent.setup();
  renderAt('/characters?page=1');

  await screen.findByText('Rick Sanchez');
  await user.type(screen.getByLabelText('Поиск персонажа'), 'unknown');

  expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
});

test('shows error alert when list request fails', async () => {
  mockFetch();
  const user = userEvent.setup();
  renderAt('/characters?page=1');

  await screen.findByText('Rick Sanchez');
  await user.type(screen.getByLabelText('Поиск персонажа'), 'error');

  expect(await screen.findByRole('alert')).toBeInTheDocument();
});

test('renders About page', () => {
  mockFetch();
  renderAt('/about');

  expect(screen.getByRole('heading', { name: 'О нас' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'RS School React' })).toHaveAttribute(
    'href',
    'https://rs.school/courses/reactjs',
  );
});

test('renders 404 page for unknown route', () => {
  mockFetch();
  renderAt('/does-not-exist');

  expect(screen.getByRole('heading', { name: /404 — Страница не найдена/iu })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Вернуться в каталог' })).toHaveAttribute(
    'href',
    '/characters?page=1',
  );
});
