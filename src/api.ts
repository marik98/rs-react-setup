import type { Units } from './types';

export interface GeocodeResult {
  name: string;
  latitude: number;
  longitude: number;
}

export interface WeatherResult {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<GeocodeResult> {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
    { signal },
  );
  if (!res.ok) {
    throw new Error('Не удалось найти город. Проверьте название.');
  }
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('Город не найден.');
  }
  const first = data.results[0];
  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

export async function fetchWeather(
  lat: number,
  lon: number,
  signal?: AbortSignal,
): Promise<WeatherResult> {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&temperature_unit=celsius`,
    { signal },
  );
  if (!res.ok) {
    throw new Error('Не удалось загрузить данные о погоде.');
  }
  const data = await res.json();
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

export function formatTemperature(tempC: number, units: Units): string {
  if (units === 'imperial') {
    const tempF = (tempC * 9) / 5 + 32;
    return `${Math.round(tempF)}°F`;
  }
  return `${Math.round(tempC)}°C`;
}

export function describeWeatherCode(code: number): string {
  if (code === 0) return 'Ясно';
  if (code <= 3) return 'Переменная облачность';
  if (code <= 48) return 'Туман';
  if (code <= 57) return 'Морось';
  if (code <= 67) return 'Дождь';
  if (code <= 77) return 'Снег';
  if (code <= 82) return 'Ливень';
  if (code <= 86) return 'Снегопад';
  if (code <= 99) return 'Гроза';
  return 'Неизвестно';
}
