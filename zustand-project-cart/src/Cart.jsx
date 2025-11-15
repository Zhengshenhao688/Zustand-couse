import { useCartStore } from "./store/cart-store";

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <>
      <h2>Cart</h2>

      {cart.map((product) => (
        <div key={product.id}> 
          <span>{[product.name]}</span>
          <button onClick={() => removeFromCart(product.id)}>Remove</button>
        </div>
      ))}
      {cart.length > 0 && <button onClick={clearCart}>Clear Cart</button>}
    </>
  );
};

export default Cart;
