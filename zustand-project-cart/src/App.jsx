import { useState } from 'react'
import './App.css'
import Cart from "./Cart";
import ProductList from './ProductList';
import { PRODUCTS } from './product';

function App() {
  const [cart, setCart] = useState([])

  return (
     <div className='App'>
      <h3>Welcome to the Store</h3>
      <ProductList products={PRODUCTS} setCart={setCart} />
      <Cart setCart={setCart} cart={cart}/>
     </div>
  )
}

export default App;
