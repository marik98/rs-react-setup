import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTrigger } from './components/ErrorTrigger';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';

export function App() {
  const { loading, error, result, search } = useWeatherSearch();
  const { savedLocations, dispatch, handleSave, handleRemove } = useSavedLocations();

  return (
    <ErrorBoundary>
      <main>
        <h1>Weather Dashboard</h1>
        <SearchBar loading={loading} onSearch={search} />

        {loading && <p>Загрузка...</p>}
        {error && <p role="alert">{error}</p>}
        {result && !loading && !error && <WeatherCard result={result} onSave={handleSave} />}

        <section>
          <h2>Сохранённые локации</h2>
          <SavedLocations locations={savedLocations} onRemove={handleRemove} dispatch={dispatch} />
        </section>

        <section>
          <h2>Проверка Error Boundary</h2>
          <ErrorTrigger />
        </section>
      </main>
    </ErrorBoundary>
  );
}

export default App;
