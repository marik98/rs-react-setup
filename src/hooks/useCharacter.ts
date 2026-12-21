import { useEffect, useState } from 'react';
import { fetchCharacter } from '../api/characters';
import type { Character } from '../types';

interface CharacterResult {
  id: string;
  data: Character | null;
  error: string | null;
}

export function useCharacter(id: string | undefined) {
  const [result, setResult] = useState<CharacterResult | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    fetchCharacter(id)
      .then((data) => {
        if (!cancelled) {
          setResult({ id, data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setResult({
            id,
            data: null,
            error: err instanceof Error ? err.message : 'Unknown error',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!id) {
    return { data: null, loading: false, error: null };
  }
  if (result?.id === id) {
    return { data: result.data, loading: false, error: result.error };
  }
  return { data: null, loading: true, error: null };
}
