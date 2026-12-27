import { beforeEach, describe, expect, it } from 'vitest';
import { selectItemCount, selectTotal, useCartStore } from './cartStore';
import type { Product } from '../types';

const productA: Product = {
  id: 1,
  title: 'A',
  price: 10,
  description: 'Item A',
  image: '',
};

const productB: Product = {
  id: 2,
  title: 'B',
  price: 5,
  description: 'Item B',
  image: '',
};

describe('cartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('adds a new item with quantity 1', () => {
    useCartStore.getState().addItem(productA);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('increments quantity for an existing item', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('removes an item by id', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().removeItem(1);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('updates quantity and removes item when quantity is 0 or less', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().setQuantity(1, 3);
    expect(useCartStore.getState().items[0].quantity).toBe(3);
    useCartStore.getState().setQuantity(1, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('clears the cart', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('computes count and total with selectors', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);
    useCartStore.getState().addItem(productB);
    const state = useCartStore.getState();
    expect(selectItemCount(state)).toBe(3);
    expect(selectTotal(state)).toBe(20);
  });
});
