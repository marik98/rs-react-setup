import { useCartStore } from '../store/cartStore';
import { useProductsStore } from '../store/productsStore';
import type { Product } from '../types';

function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <li>
      <img src={product.image} alt={product.title} width={80} height={80} />
      <div>
        <h3>{product.title}</h3>
        <p>${product.price.toFixed(2)}</p>
        <button type="button" onClick={() => addItem(product)}>
          Add to cart
        </button>
      </div>
    </li>
  );
}

export function ProductList() {
  const products = useProductsStore((state) => state.products);
  return (
    <section>
      <h2>Products</h2>
      <ul>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
