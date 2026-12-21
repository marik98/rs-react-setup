import type { Character, CharactersResponse } from '../types';

const API_BASE = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(page: number, search: string): Promise<CharactersResponse> {
  const params = new URLSearchParams();
  params.set('page', String(page));
  if (search.trim()) {
    params.set('name', search.trim());
  }

  const response = await fetch(`${API_BASE}/?${params.toString()}`);

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  return (await response.json()) as CharactersResponse;
}

export async function fetchCharacter(id: string): Promise<Character> {
  const response = await fetch(`${API_BASE}/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.status}`);
  }

  return (await response.json()) as Character;
}
