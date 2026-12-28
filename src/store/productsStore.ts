import { create } from 'zustand';
import productsData from '../data/products.json';
import type { Product } from '../types';

interface ProductsState {
  products: Product[];
}

export const useProductsStore = create<ProductsState>(() => ({
  products: productsData as Product[],
}));
