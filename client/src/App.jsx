import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProductCatalog from './components/ProductCatalog';
import CartSidebar from './components/CartSidebar';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <Navbar />
        <main>
          <ProductCatalog />
        </main>
        <CartSidebar />
      </div>
    </CartProvider>
  );
}

export default App;
