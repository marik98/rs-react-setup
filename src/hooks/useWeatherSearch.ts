import { useState, useEffect } from "react";
import { geocodeCity, fetchWeather } from "../api";
import type { Units } from "../types";

export interface SearchResult {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather: { tempC: number; code: number; fetchedAt: number };
}

interface SearchTrigger {
  city: string;
  units: Units;
}

export function useWeatherSearch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [trigger, setTrigger] = useState<SearchTrigger | null>(null);

  const search = (city: string, units: Units) => {
    setTrigger({ city, units });
  };

  useEffect(() => {
    if (!trigger) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setResult(null);

    geocodeCity(trigger.city, controller.signal)
      .then(({ latitude, longitude, name }) =>
        fetchWeather(latitude, longitude, controller.signal).then(
          (weather) => ({
            name,
            latitude,
            longitude,
            units: trigger.units,
            weather,
          })
        )
      )
      .then((res) => {
        setResult(res);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        const message =
          err instanceof Error ? err.message : "Произошла ошибка при запросе";
        setError(message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [trigger]);

  return { loading, error, result, search };
}