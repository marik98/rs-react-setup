import { Navigate, Outlet, useLocation } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { SearchInput } from '../components/SearchInput';
import { Pagination } from '../components/Pagination';
import { CharacterList } from '../components/CharacterList';

export function CharactersCatalog() {
  const location = useLocation();
  const { page, search, isPageNormalized, queryString, normalizedSearch, updateSearch, goToPage } =
    useCatalogParams();

  const { data, loading, error } = useCharacters(page, search);

  if (!isPageNormalized) {
    return <Navigate to={{ pathname: location.pathname, search: normalizedSearch() }} replace />;
  }

  return (
    <div className="catalog">
      <section className="list-panel">
        <SearchInput value={search} onChange={updateSearch} />
        {loading && <p>Загрузка персонажей…</p>}
        {error && <p role="alert">{error}</p>}
        {data && (
          <>
            <CharacterList characters={data.results} queryString={queryString} />
            <Pagination currentPage={page} totalPages={data.info.pages} onPageChange={goToPage} />
          </>
        )}
      </section>
      <aside className="detail-panel">
        <Outlet />
      </aside>
    </div>
  );
}
