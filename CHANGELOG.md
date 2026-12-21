# Decision log

## 2026-12-21

## Шаг 1 — Подготовка ветки и проверка старта

- Создана ветка `routing_marik98` от ветки `routing`.
- Установлены зависимости: `react-router`, `@testing-library/user-event`, `@vitest/coverage-v8`.
- Установлен браузер Chromium для Playwright.
- Проверен стартовый проект: `verify:harness`, `lint`, `test`, `e2e` — без ошибок.

## Шаг 2 — Выбор решений

- Роутер: React Router, декларативный режим (`BrowserRouter` + `Routes`).
  - Решение: простая настройка SPA, есть `Outlet`, `useSearchParams`, `useParams`, `useNavigate`.
- Схема URL: список и пагинация в query (`?page=1&search=rick`), деталь в path (`/characters/:id`) с сохранением query.
  - Решение: `?page=1` всегда присутствует в URL, параметры поиска/страницы не теряются при открытии и закрытии детали.
- E2E: одна спецификация `e2e/routing.spec.ts`, сеть мокается через `page.route`, локаторы по ролям.
  - Решение: детерминированные тесты и компактная структура для сценариев пагинации, детали, поиска и 404.

## Шаг 3 — Типы и API-клиент

- Созданы `src/types.ts` и `src/api/characters.ts`.
- Реализованы `fetchCharacters(page, search)` и `fetchCharacter(id)`.
- Ответ 404 от списка обрабатывается как пустой результат поиска.

## Шаг 4 — Хуки загрузки данных

- Созданы `src/hooks/useCharacters.ts` и `src/hooks/useCharacter.ts`.
- `useCharacters` загружает список по `page` и `search`, `useCharacter` — деталь по `id`.
- Добавлена защита от гонок запросов и вычисление состояния загрузки по ключу запроса.

## Шаг 5 — Макет, страницы и маршруты

- Созданы `Layout`, `CharactersCatalog`, `CharacterDetail`, `AboutPage`, `NotFoundPage`, `AppRoutes`.
- Настроен React Router: вложенный маршрут `:id` через `Outlet`, редирект с `/` на `/characters?page=1`, страница 404.
- Список, поиск и пагинация синхронизированы с URL; деталь сохраняет query при открытии и закрытии.
- Логика URL-параметров вынесена в `useCatalogParams`, а части списка — в `SearchInput`, `CharacterList`, `Pagination`, чтобы соблюсти лимит длины функции.

## Шаг 6 — Модульные тесты

- Удалён стартовый тест `src/App.test.tsx`.
- Добавлены `src/testUtils.ts`, `src/routing.test.tsx`, `src/hooks.test.tsx`.
- Покрыты пагинация, поиск со сбросом страницы, деталь через Outlet, 404, «О нас», ошибки API.
- Сеть замокана через `vi.stubGlobal('fetch', ...)`.

## Шаг 7 — E2E-тесты Playwright

- Удалён стартовый `e2e/example.spec.ts`.
- Создан `e2e/routing.spec.ts`: пагинация, открытие/закрытие детали через Outlet, поиск со сбросом страницы, 404.
- Сеть замокана через `page.route`, локаторы по ролям.

## Шаг 8 — SPA-fallback и деплой

- Добавлен `public/_redirects` для корректной работы прямых ссылок и перезагрузки страниц.
- Проект собран (`pnpm build`) и задеплоен на Netlify: https://ваша-ссылка.netlify.app
- Проверена прямая ссылка `/characters/1?page=1` после перезагрузки.
