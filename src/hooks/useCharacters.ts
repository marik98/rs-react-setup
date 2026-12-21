import { useEffect, useState } from 'react';
import { fetchCharacters } from '../api/characters';
import type { CharactersResponse } from '../types';

interface CharactersResult {
  key: string;
  data: CharactersResponse | null;
  error: string | null;
}

export function useCharacters(page: number, search: string) {
  const key = `${page}:${search}`;
  const [result, setResult] = useState<CharactersResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    const requestKey = `${page}:${search}`;

    fetchCharacters(page, search)
      .then((data) => {
        if (!cancelled) {
          setResult({ key: requestKey, data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setResult({
            key: requestKey,
            data: null,
            error: err instanceof Error ? err.message : 'Unknown error',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, search]);

  if (result?.key === key) {
    return { data: result.data, loading: false, error: result.error };
  }

  return { data: null, loading: true, error: null };
}
