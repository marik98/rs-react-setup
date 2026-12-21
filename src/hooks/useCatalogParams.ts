import { useSearchParams } from 'react-router';

export function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = searchParams.get('page');
  const parsedPage = Number(pageParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const search = searchParams.get('search') ?? '';
  const isPageNormalized = pageParam === String(page);
  const queryString = searchParams.toString();

  function normalizedSearch() {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(page));
    return `?${next.toString()}`;
  }

  function updateSearch(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }
    next.set('page', '1');
    setSearchParams(next, { replace: true });
  }

  function goToPage(nextPage: number) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  }

  return {
    page,
    search,
    isPageNormalized,
    queryString,
    normalizedSearch,
    updateSearch,
    goToPage,
  };
}
