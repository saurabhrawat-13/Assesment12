import { useState, useEffect } from 'react'
import {BrowserRouter as Router,Routes,Route, useNavigate } from "react-router-dom";
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

function AppContent() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const closeCart = () => {
    navigate("/")
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      const formatted = data.map((item) => ({
        id:item.id,
        name:item.title,
        price:item.price,
        img:item.image,
        description: item.description,
        category: item.category,
      }));
      setProducts(formatted)
    })
    .catch((err) => console.error(err));

  }, []);
  

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => 
        item.id === product.id ? {...item, qty: item.qty + 1} : item );
      }
      return[...prev, {...product,qty: 1}];
    })
  };

  const removeFromCart = (id) => {
    setCart((prev) => 
    prev
    .map((item) => 
    item.id === id ? {...item, qty: item.qty - 1} : item
    )
    .filter((item) => item.qty > 0)
  );
  };


  return (
  <div className="min-h-screen bg-gray-50">
  <Header
    cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
  />
  <Routes>
    <Route path ="/"
    element={
      <ProductGrid
        products={products.filter((p) => 
       p.name.toLowerCase().includes(searchTerm.toLowerCase())
       )}
       addToCart={addToCart}
      />
    }/>

    <Route
      path="/product/:id"
      element={
        <ProductDetail products = {products} addToCart={addToCart}/> }
    />

    <Route 
      path="/cart"
      element={
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          closeCart={closeCart}
        />
      }
    />
      
   
  </Routes>
  </div>
  )
}

export default  function App() {
  return(
    <Router>
    <AppContent/>
    </Router>
  )
}
