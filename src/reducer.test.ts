import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './reducer';
import type { SavedLocation } from './types';

const base: SavedLocation = {
  id: '1',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.5,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationsReducer', () => {
  it('adds a location', () => {
    const next = savedLocationsReducer([], { type: 'ADD', payload: base });
    expect(next).toHaveLength(1);
    expect(next[0].name).toBe('Minsk');
  });

  it('removes a location', () => {
    const next = savedLocationsReducer([base], {
      type: 'REMOVE',
      payload: { id: '1' },
    });
    expect(next).toHaveLength(0);
  });

  it('handles FETCH_START', () => {
    const state = [{ ...base, status: 'error' as const, error: 'fail' }];
    const next = savedLocationsReducer(state, {
      type: 'FETCH_START',
      payload: { id: '1' },
    });
    expect(next[0].status).toBe('loading');
    expect(next[0].error).toBeUndefined();
  });

  it('handles FETCH_SUCCESS', () => {
    const weather = { tempC: 15, code: 0, fetchedAt: 123 };
    const next = savedLocationsReducer([{ ...base, status: 'loading' }], {
      type: 'FETCH_SUCCESS',
      payload: { id: '1', weather },
    });
    expect(next[0].status).toBe('success');
    expect(next[0].weather).toEqual(weather);
  });

  it('handles FETCH_ERROR', () => {
    const next = savedLocationsReducer([{ ...base, status: 'loading' }], {
      type: 'FETCH_ERROR',
      payload: { id: '1', error: 'Network error' },
    });
    expect(next[0].status).toBe('error');
    expect(next[0].error).toBe('Network error');
  });
});
