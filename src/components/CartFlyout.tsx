import { selectItemCount, selectTotal, useCartStore } from '../store/cartStore';

export function CartFlyout() {
  const items = useCartStore((state) => state.items);
  const count = useCartStore(selectItemCount);
  const total = useCartStore(selectTotal);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <aside aria-label="Cart">
      <h2>Cart ({count})</h2>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.product.id}>
              <span>{item.product.title}</span>
              <input
                type="number"
                min={0}
                value={item.quantity}
                aria-label={`Quantity for ${item.product.title}`}
                onChange={(event) => setQuantity(item.product.id, Number(event.target.value))}
              />
              <button type="button" onClick={() => removeItem(item.product.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>Total: ${total.toFixed(2)}</p>
    </aside>
  );
}
