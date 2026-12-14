import { useState, type FormEvent } from 'react';
import type { Units } from '../types';

interface Props {
  loading: boolean;
  onSearch: (city: string, units: Units) => void;
}

export function SearchBar({ loading, onSearch }: Props) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;
    onSearch(trimmed, units);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        aria-label="Город"
        placeholder="Введите город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <select
        aria-label="Единицы измерения"
        value={units}
        onChange={(e) => setUnits(e.target.value as Units)}
      >
        <option value="metric">Метрические (°C)</option>
        <option value="imperial">Имперские (°F)</option>
      </select>
      <button type="submit" disabled={loading}>
        Найти
      </button>
    </form>
  );
}
