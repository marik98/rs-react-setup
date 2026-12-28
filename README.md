# Mini Shop — State Management + Context (Task 3)

Учебное React-приложение «Мини-магазин» с каталогом товаров, корзиной и переключателем светлой/тёмной темы. Проект демонстрирует разделение глобального состояния между стором (Zustand) и React Context API.

## Ссылки

- Live demo (Netlify): https://grand-choux-2eb438.netlify.app
- Репозиторий: https://github.com/marik98/rs-react-setup
- Рабочая ветка: state-management_marik98 (PR в state-management)

## Возможности

- Каталог товаров из локального файла src/data/products.json.
- Добавление товаров в корзину, изменение количества, удаление позиций.
- Sticky-панель корзины (CartFlyout) с количеством товаров и общей суммой.
- Лёгкая навигация между экранами Shop и About; корзина сохраняется при переходе между экранами.
- Сохранение корзины в localStorage через middleware persist (ключ cart-storage).
- Переключение светлой/тёмной темы через React Context API с сохранением выбора в localStorage (ключ theme) и установкой атрибута data-theme на html.
- Юнит-тесты (Vitest + React Testing Library) и E2E-тесты (Playwright).

## Стек

- Vite + React + TypeScript
- Zustand (управление состоянием корзины и каталога)
- React Context API (тема)
- Oxlint + Oxfmt + Husky
- Vitest + React Testing Library
- Playwright

## Скрипты

- pnpm install — установка зависимостей
- pnpm dev — запуск dev-сервера
- pnpm build — production-сборка
- pnpm preview — предпросмотр production-сборки
- pnpm lint — проверка Oxlint
- pnpm format — проверка форматирования Oxfmt
- pnpm format:fix — автоформатирование
- pnpm test — юнит-тесты (Vitest)
- pnpm coverage — юнит-тесты с покрытием
- pnpm e2e — E2E-тесты (Playwright)

## Архитектура состояния

### Почему выбран Zustand

Zustand выбран как минималистичная библиотека управления состоянием с селективной подпиской (useCartStore(selectItemCount)). При изменении части состояния перерисовываются только компоненты, которые читают изменившийся срез (partial updates). В паре с Task 4 этот выбор соответствует TanStack Query (альтернативный путь — Redux Toolkit + RTK Query).

### Что лежит в сторе, а что в Context

**Тема — в React Context (ThemeContext).**
Тема — это сквозная UI-настройка (cross-cutting UI concern), которая меняется редко: пользователь нажал переключатель, и все потребители темы логически должны обновиться. Отсутствие селективной подписки у Context здесь не является проблемой, поэтому Context — подходящий инструмент для темы (а также i18n или других глобальных настроек интерфейса).

**Корзина — в Zustand-сторе (cartStore).**
Корзина меняется часто: добавление товара, изменение количества, удаление. Здесь важны частичные обновления и выборочные подписки через селекторы — например, счётчик и сумма пересчитываются через selectItemCount и selectTotal, не затрагивая остальные компоненты. Если бы корзина хранилась в Context, любое изменение её значения вызывало бы ререндер всех компонентов-потребителей контекста. Это ключевое различие: Context распространяет значение, но не умеет подписывать компоненты на отдельные срезы состояния.

### Сторы

- src/store/productsStore.ts — каталог товаров (products).
- src/store/cartStore.ts — корзина (items), действия addItem, removeItem, setQuantity, clear, селекторы selectItemCount, selectTotal и персистентность через persist.

### Context

- src/context/ThemeContext.tsx — ThemeProvider и хук useTheme. Установка document.documentElement.dataset.theme выполняется в useEffect (единственная допустимая DOM-операция для темы).

## Тестирование

- Юнит-тесты (Vitest + RTL):
  - src/store/cartStore.test.ts — добавление, увеличение количества, удаление, обнуление количества, очистка, селекторы.
  - src/context/ThemeContext.test.tsx — значение по умолчанию, восстановление из localStorage, переключение и атрибут data-theme, ошибка вне провайдера.
  - src/App.test.tsx — рендер, добавление в корзину, сохранение корзины при навигации, изменение количества, удаление, переключение темы.
  - Покрытие: 100% statements, 91.66% branches, 100% functions, 100% lines.
- E2E-тесты (Playwright): e2e/shop.spec.ts
  - добавление товара и увеличение количества;
  - изменение количества и удаление из корзины;
  - сохранение корзины при навигации между Shop / About и после перезагрузки;
  - переключение темы и её сохранение после перезагрузки.

## Деплой

Приложение собрано через pnpm build и задеплоено на Netlify:

- Live URL: https://grand-choux-2eb438.netlify.app

## Журнал решений

Все принятые решения и шаги по сессиям зафиксированы в CHANGELOG.md.
