import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h2>404 — Страница не найдена</h2>
      <p>Такого маршрута не существует.</p>
      <Link to="/characters?page=1">Вернуться в каталог</Link>
    </section>
  );
}
