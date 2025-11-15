import { useCartStore } from "./store/cart-store";

const ProductList = ({ products }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div>
      <h2>Products</h2>
      {products?.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
