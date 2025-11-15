import { useCartStore } from "./store/cart-store";
import "./Cart.css";

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <div className="cart-grid">
      <h2>Cart</h2>

      {cart.map((product) => (
        <div className="cart-item" key={product.id}>
          <span>{product.name}</span>
          <button
            className="remove-button"
            onClick={() => removeFromCart(product.id)}
          >
            Remove
          </button>
        </div>
      ))}
      {cart.length > 0 && <button onClick={clearCart}>Clear Cart</button>}
    </div>
  );
};

export default Cart;
