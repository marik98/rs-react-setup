import { CartFlyout } from './components/CartFlyout';
import { ProductList } from './components/ProductList';
import { ThemeToggle } from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

export function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header>
          <h1>Mini Shop</h1>
          <ThemeToggle />
        </header>
        <main>
          <ProductList />
          <CartFlyout />
        </main>
      </div>
    </ThemeProvider>
  );
}
