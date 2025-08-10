import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import styles from './App.module.css';
import axios from 'axios';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AllProducts from './pages/AllProducts';
import Home from './pages/Home'; 
import About from './pages/About'; 
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import Login from './pages/Login';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products/')
      .then(response => {
        console.log("✅ Connected to backend", response.data);
        // setProducts(response.data);
      })
      .catch(error => {
        console.error("❌ Not connected to backend", error);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, quantity) => {
    const updatedCart = [...cart];
    updatedCart[index] = { ...updatedCart[index], quantity };
    setCart(updatedCart);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className={styles.appContainer}>
      <Navbar cartCount={cart.length} onToggleSidebar={toggleSidebar} onSearch={handleSearch} />

      <div className={styles.mainContent}>
        <Sidebar 
          onSearch={handleSearch}
          onCategoryFilter={handleCategoryFilter}
          isOpen={sidebarOpen}
          onToggle={toggleSidebar}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/products" 
            element={
              <AllProducts 
                onAddToCart={addToCart} 
                cart={cart}
                searchTerm={searchTerm}
                selectedCategory={selectedCategory}
              />
            } 
          />
          <Route 
            path="/cart" 
            element={
              <Cart 
                cart={cart}
                onRemoveFromCart={removeFromCart}
                onUpdateQuantity={updateQuantity}
              />
            } 
          />
          <Route path="/contact" element={<div className={styles.contactPage}><h1>Contact Us</h1><p>Get in touch with us at contact@ninjashop.com</p></div>} />
        </Routes>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
