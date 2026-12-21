import { vi } from 'vitest';
import type { Character, CharactersResponse } from './types';

export const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.png',
  origin: { name: 'Earth' },
  location: { name: 'Citadel' },
};

export const morty: Character = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/morty.png',
  origin: { name: 'Earth' },
  location: { name: 'Earth' },
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status });
}

export function mockFetch() {
  const fetchMock = vi.fn((input: RequestInfo | URL): Promise<Response> => {
    const url = String(input);

    if (url.includes('/character/1')) return Promise.resolve(json(rick));
    if (url.includes('/character/2')) return Promise.resolve(json(morty));
    if (url.includes('/character/999')) {
      return Promise.resolve(new Response('Not found', { status: 404 }));
    }
    if (url.includes('name=unknown')) {
      return Promise.resolve(new Response('Not found', { status: 404 }));
    }
    if (url.includes('name=error')) {
      return Promise.resolve(new Response('Server error', { status: 500 }));
    }
    if (url.includes('name=morty')) {
      const body: CharactersResponse = {
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [morty],
      };
      return Promise.resolve(json(body));
    }

    const isPage2 = url.includes('page=2');
    const body: CharactersResponse = {
      info: { count: 2, pages: 2, next: null, prev: null },
      results: isPage2 ? [morty] : [rick],
    };
    return Promise.resolve(json(body));
  });

  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
