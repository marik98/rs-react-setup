# Decision log

## 2026-12-14

- Создан файл `src/types.ts` согласно требованиям.
- Создан `src/reducer.ts`. Выбран `useReducer` для управления коллекцией локаций и статусами загрузки. Это позволяет избежать противоречивых состояний (например, одновременной загрузки и ошибки) и легко тестировать логику.
- Создан кастомный хук `useLocalStorage` для сохранения списка городов в браузере. Хук переиспользуемый и изолирует логику работы с `localStorage`.
- Создан `src/api.ts`: геокодинг и прогноз Open-Meteo. Запросы всегда идут в Celsius, конвертация в imperial выполняется при отображении, чтобы поле `tempC` оставалось честным.
- Создан хук `src/hooks/useWeatherSearch.ts`: первичный поиск выполняется в `useEffect` с `AbortController`; отменённые запросы не обновляют состояние.
- Реализован `ErrorBoundary` (классовый компонент) с логированием в `componentDidCatch` и кнопкой-триггером `ErrorTrigger`, бросающей ошибку в рендере.
- UI декомпозирован: `SearchBar` (контролируемые `useState` инпут и селект единиц), `WeatherCard` (презентационный), `SavedLocations` (индивидуальный перезапрос через `useEffect` + `AbortController`).
- Собран `App`: связка `useWeatherSearch`, `useLocalStorage` + `useReducer`, список сохранённых локаций и `ErrorBoundary` вокруг всего приложения.
- Написаны тесты Vitest + RTL: `reducer.test.ts`, `useLocalStorage.test.ts`, `api.test.ts`, `ErrorBoundary.test.tsx`, `App.test.tsx`. Внешние вызовы замоканы через `vi.stubGlobal("fetch")`. Тестируется пользовательское поведение, а не детали реализации.
- Написаны тесты Vitest + RTL: `src/reducer.test.ts`, `src/hooks/useLocalStorage.test.ts`, `src/api.test.ts`, `src/components/ErrorBoundary.test.tsx`, `src/App.test.tsx`. Внешние запросы замоканы через `vi.stubGlobal("fetch")`, покрыты поиск, ошибки, сохранение, перезапрос, удаление и переключение единиц измерения.
- Исправлены замечания линтера: в `useLocalStorage` убрано отрицательное условие, в `useWeatherSearch` синхронные `setState` перенесены в обработчик события, логика списка локаций вынесена в `useSavedLocations`, чтобы `App` укладывался в лимит длины функции.
