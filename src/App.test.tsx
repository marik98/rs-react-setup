import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { useCartStore } from './store/cartStore';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
    delete document.documentElement.dataset.theme;
  });

  it('renders heading and products', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /mini shop/iu })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /add to cart/iu }).length).toBeGreaterThan(0);
  });

  it('adds product to cart and updates summary', async () => {
    render(<App />);
    await userEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);
    expect(screen.getByText('Cart (1)')).toBeInTheDocument();
  });

  it('persists cart count across navigation', async () => {
    render(<App />);
    await userEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);
    await userEvent.click(screen.getByRole('button', { name: /about/iu }));
    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByText('Cart (1)')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /shop/iu }));
    expect(screen.getByText('Cart (1)')).toBeInTheDocument();
  });

  it('changes quantity and removes item', async () => {
    render(<App />);
    await userEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);
    const quantityInput = screen.getByLabelText(/quantity for/iu);
    fireEvent.change(quantityInput, { target: { value: '3' } });
    expect(screen.getByText('Cart (3)')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(screen.getByText('Cart (0)')).toBeInTheDocument();
  });

  it('toggles theme', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /toggle theme/iu }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
