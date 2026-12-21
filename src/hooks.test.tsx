import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';
import { AppRoutes } from './AppRoutes';
import { useCharacter } from './hooks/useCharacter';
import { mockFetch } from './testUtils';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function UndefinedHook() {
  const { data, loading, error } = useCharacter();
  return (
    <span>
      {String(loading)}-{String(data)}-{String(error)}
    </span>
  );
}

test('useCharacter returns idle state without id', () => {
  render(<UndefinedHook />);
  expect(screen.getByText('false-null-null')).toBeInTheDocument();
});

test('shows detail error for unknown character', async () => {
  mockFetch();
  render(
    <MemoryRouter initialEntries={['/characters/999?page=1']}>
      <AppRoutes />
    </MemoryRouter>,
  );

  expect(await screen.findByRole('alert')).toBeInTheDocument();
});
