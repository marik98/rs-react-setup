import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer, type Action } from '../reducer';
import type { SavedLocation } from '../types';
import type { SearchResult } from './useWeatherSearch';

export function useSavedLocations() {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'weather_saved_locations',
    [],
  );

  const dispatch = useCallback(
    (action: Action) => {
      setSavedLocations((prev) => savedLocationsReducer(prev, action));
    },
    [setSavedLocations],
  );

  const handleSave = useCallback(
    (item: SearchResult) => {
      const newLocation: SavedLocation = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: item.name,
        latitude: item.latitude,
        longitude: item.longitude,
        units: item.units,
        weather: item.weather,
        status: 'success',
      };
      dispatch({ type: 'ADD', payload: newLocation });
    },
    [dispatch],
  );

  const handleRemove = useCallback(
    (id: string) => {
      dispatch({ type: 'REMOVE', payload: { id } });
    },
    [dispatch],
  );

  return { savedLocations, dispatch, handleSave, handleRemove };
}
