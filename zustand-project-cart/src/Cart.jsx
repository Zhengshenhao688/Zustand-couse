const Cart = ({ cart, setCart }) => {
  return (
    <>
      <h2>Cart</h2>
      {cart.map((product) => (
        <div key={product.id}>
          <span>{[product.name]}</span>
          <button
            onClick={() =>
              setCart(
                cart.filter((productItem) => productItem.id !== product.id)
              )
            }
          >
            Remove
          </button>
        </div>
      ))}
      {cart.length > 0 && (
        <button onClick={() => setCart([])}>Clear Cart</button>
      )}
    </>
  );
};

export default Cart;
