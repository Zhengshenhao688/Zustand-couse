// import { useState } from "react";
import "./App.css";
import Cart from "./Cart";
import ProductList from "./ProductList";
import { PRODUCTS } from "./product";

function App() {
  return (
    <div className="App">
      <h3>Welcome to the Store</h3>
      <div className="app-grid">
        <ProductList products={PRODUCTS} className="productList" />
        <Cart className="cart" />
      </div>
    </div>
  );
}

export default App;
