import { describe, it, expect, vi, afterEach } from 'vitest';
import { geocodeCity, fetchWeather, formatTemperature, describeWeatherCode } from './api';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe('geocoding', () => {
  it('returns coordinates', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => ({
          results: [{ name: 'Minsk', latitude: 53.9, longitude: 27.5 }],
        }),
      }),
    );
    const res = await geocodeCity('Minsk');
    expect(res).toEqual({ name: 'Minsk', latitude: 53.9, longitude: 27.5 });
  });

  it('throws when city not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => ({ results: [] }),
      }),
    );
    await expect(geocodeCity('Unknown')).rejects.toThrow('Город не найден.');
  });

  it('throws on http error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: () => ({}) }));
    await expect(geocodeCity('Minsk')).rejects.toThrow(
      'Не удалось найти город. Проверьте название.',
    );
  });
});

describe('weather api', () => {
  it('returns temp and code', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => ({
          current: { temperature_2m: 12, weather_code: 1 },
        }),
      }),
    );
    const res = await fetchWeather(53.9, 27.5);
    expect(res.tempC).toBe(12);
    expect(res.code).toBe(1);
    expect(typeof res.fetchedAt).toBe('number');
  });

  it('throws on http error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: () => ({}) }));
    await expect(fetchWeather(53.9, 27.5)).rejects.toThrow('Не удалось загрузить данные о погоде.');
  });
});

describe('formatters', () => {
  it('formatTemperature handles metric and imperial', () => {
    expect(formatTemperature(10, 'metric')).toBe('10°C');
    expect(formatTemperature(10, 'imperial')).toBe('50°F');
  });

  it('describeWeatherCode maps codes', () => {
    expect(describeWeatherCode(0)).toBe('Ясно');
    expect(describeWeatherCode(2)).toBe('Переменная облачность');
    expect(describeWeatherCode(45)).toBe('Туман');
    expect(describeWeatherCode(53)).toBe('Морось');
    expect(describeWeatherCode(61)).toBe('Дождь');
    expect(describeWeatherCode(73)).toBe('Снег');
    expect(describeWeatherCode(80)).toBe('Ливень');
    expect(describeWeatherCode(85)).toBe('Снегопад');
    expect(describeWeatherCode(95)).toBe('Гроза');
    expect(describeWeatherCode(500)).toBe('Неизвестно');
  });
});
