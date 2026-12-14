import { describeWeatherCode, formatTemperature } from '../api';
import type { SearchResult } from '../hooks/useWeatherSearch';

interface Props {
  result: SearchResult;
  onSave: (result: SearchResult) => void;
}

export function WeatherCard({ result, onSave }: Props) {
  return (
    <section>
      <h2>{result.name}</h2>
      <p>{describeWeatherCode(result.weather.code)}</p>
      <p>{formatTemperature(result.weather.tempC, result.units)}</p>
      <button type="button" onClick={() => onSave(result)}>
        Сохранить локацию
      </button>
    </section>
  );
}
