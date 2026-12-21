import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="app">
      <header className="header">
        <h1>Каталог персонажей</h1>
        <nav className="nav">
          <NavLink to="/characters?page=1">Персонажи</NavLink>
          <NavLink to="/about">О нас</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
