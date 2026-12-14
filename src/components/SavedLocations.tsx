import { useEffect, useState } from 'react';
import { fetchWeather, formatTemperature, describeWeatherCode } from '../api';
import type { Action } from '../reducer';
import type { SavedLocation } from '../types';

interface ItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  dispatch: (action: Action) => void;
}

function useLocationRefetch(location: SavedLocation, dispatch: (action: Action) => void) {
  const [refetchNonce, setRefetchNonce] = useState(0);

  useEffect(() => {
    if (refetchNonce === 0) return;

    const controller = new AbortController();
    dispatch({ type: 'FETCH_START', payload: { id: location.id } });

    fetchWeather(location.latitude, location.longitude, controller.signal)
      .then((weather) => {
        dispatch({
          type: 'FETCH_SUCCESS',
          payload: { id: location.id, weather },
        });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Ошибка обновления погоды';
        dispatch({
          type: 'FETCH_ERROR',
          payload: { id: location.id, error: message },
        });
      });

    return () => controller.abort();
  }, [refetchNonce, location.id, location.latitude, location.longitude, dispatch]);

  return () => setRefetchNonce((n) => n + 1);
}

function SavedLocationStatus({ location }: { location: SavedLocation }) {
  if (location.status === 'loading') {
    return <span> Загрузка...</span>;
  }

  if (location.status === 'error') {
    return <span role="alert"> Ошибка: {location.error}</span>;
  }

  if (location.status === 'success' && location.weather) {
    return (
      <span>
        {' '}
        {formatTemperature(location.weather.tempC, location.units)}{' '}
        {describeWeatherCode(location.weather.code)}
      </span>
    );
  }

  return null;
}

function SavedLocationItem({ location, onRemove, dispatch }: ItemProps) {
  const refetch = useLocationRefetch(location, dispatch);

  return (
    <li>
      <span>{location.name}</span>
      <SavedLocationStatus location={location} />
      <button type="button" onClick={refetch} disabled={location.status === 'loading'}>
        Обновить
      </button>
      <button type="button" onClick={() => onRemove(location.id)}>
        Удалить
      </button>
    </li>
  );
}

interface ListProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  dispatch: (action: Action) => void;
}

export function SavedLocations({ locations, onRemove, dispatch }: ListProps) {
  if (locations.length === 0) {
    return <p>Сохранённых локаций пока нет.</p>;
  }

  return (
    <ul>
      {locations.map((loc) => (
        <SavedLocationItem key={loc.id} location={loc} onRemove={onRemove} dispatch={dispatch} />
      ))}
    </ul>
  );
}
