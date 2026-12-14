import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const originalFetch = globalThis.fetch;

function mockSearchSuccess(tempC = 10) {
  return vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: () => ({
        results: [{ name: 'Minsk', latitude: 53.9, longitude: 27.5 }],
      }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => ({
        current: { temperature_2m: tempC, weather_code: 0 },
      }),
    });
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe('App search', () => {
  it('searches and displays weather', async () => {
    vi.stubGlobal('fetch', mockSearchSuccess(10));

    render(<App />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Город'), 'Minsk');
    await user.click(screen.getByRole('button', { name: 'Найти' }));

    await waitFor(() => {
      expect(screen.getAllByText('Minsk').length).toBeGreaterThan(0);
      expect(screen.getByText('10°C')).toBeInTheDocument();
    });
  });

  it('shows error when city not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce({
        ok: true,
        json: () => ({ results: [] }),
      }),
    );

    render(<App />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Город'), 'Unknown');
    await user.click(screen.getByRole('button', { name: 'Найти' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Город не найден.');
    });
  });
});

describe('App saved locations', () => {
  it('saves, refetches and removes a location', async () => {
    const fetchMock = mockSearchSuccess(10);
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: () => ({
        current: { temperature_2m: 20, weather_code: 0 },
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Город'), 'Minsk');
    await user.click(screen.getByRole('button', { name: 'Найти' }));
    await waitFor(() => {
      expect(screen.getByText('10°C')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Сохранить локацию' }));
    expect(screen.getByText('Сохранённые локации')).toBeInTheDocument();
    expect(screen.getAllByText(/10°C/u).length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: 'Обновить' }));
    await waitFor(() => {
      expect(screen.getByText(/20°C/u)).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(screen.getByText('Сохранённых локаций пока нет.')).toBeInTheDocument();
  });
});

describe('App units', () => {
  it('uses imperial units and persists saved location', async () => {
    vi.stubGlobal('fetch', mockSearchSuccess(10));

    render(<App />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText('Город'), 'Minsk');
    await user.selectOptions(screen.getByLabelText('Единицы измерения'), 'imperial');
    await user.click(screen.getByRole('button', { name: 'Найти' }));

    await waitFor(() => {
      expect(screen.getByText('50°F')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Сохранить локацию' }));

    const raw = window.localStorage.getItem('weather_saved_locations');
    expect(raw).toContain('imperial');
  });
});
