import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product.id, 1);
    
    // Reset visual state after short delay
    setTimeout(() => {
      setIsAdding(false);
    }, 600);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image_url} alt={product.name} className="product-image" loading="lazy" />
      </div>
      <div className="product-content">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            className={`btn ${isAdding ? 'btn-accent' : 'btn-primary'}`} 
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
