import { useState } from 'react';
import { CartFlyout } from './components/CartFlyout';
import { ProductList } from './components/ProductList';
import { ThemeToggle } from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

type View = 'shop' | 'about';

export function App() {
  const [view, setView] = useState<View>('shop');

  return (
    <ThemeProvider>
      <div className="app">
        <header>
          <h1>Mini Shop</h1>
          <nav aria-label="Main navigation">
            <button
              type="button"
              onClick={() => setView('shop')}
              aria-current={view === 'shop' ? 'page' : undefined}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => setView('about')}
              aria-current={view === 'about' ? 'page' : undefined}
            >
              About
            </button>
          </nav>
          <ThemeToggle />
        </header>
        <main>
          {view === 'shop' ? (
            <ProductList />
          ) : (
            <section>
              <h2>About</h2>
              <p>Mini Shop demo for state management and context.</p>
            </section>
          )}
          <CartFlyout />
        </main>
      </div>
    </ThemeProvider>
  );
}
