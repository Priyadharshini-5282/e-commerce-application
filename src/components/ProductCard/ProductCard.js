import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { state, dispatch } = useEcommerce();
  const [isWishlisted, setIsWishlisted] = useState(
    state.wishlist.some(item => item.id === product.id)
  );
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', payload: product });
    
    // Add bounce animation
    const button = e.target;
    button.classList.add('bounce');
    setTimeout(() => button.classList.remove('bounce'), 1000);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isWishlisted) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
    setIsWishlisted(!isWishlisted);
  };

  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <Link to={`/product/${product.id}`} className="product-card fade-in">
      <div className="product-image-container">
        <div className="product-image">
          {product.image}
        </div>
        
        <div className="product-badges">
          {product.discount > 0 && (
            <span className="discount-badge">{product.discount}% OFF</span>
          )}
          {product.fastDelivery && (
            <span className="delivery-badge">🚚 Fast Delivery</span>
          )}
          {!product.inStock && (
            <span className="stock-badge">Out of Stock</span>
          )}
        </div>

        <button 
          className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
          onClick={handleWishlistToggle}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-brand">{product.brand}</p>
        
        <div className="product-rating">
          <div className="stars">
            {'⭐'.repeat(Math.floor(product.rating))}
            <span style={{ opacity: 0.3 }}>
              {'⭐'.repeat(5 - Math.floor(product.rating))}
            </span>
          </div>
          <span className="rating-text">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        <div className="product-pricing">
          <div className="price-container">
            <span className="current-price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          {product.originalPrice > product.price && (
            <span className="discount-percentage">
              {discountPercentage}% off
            </span>
          )}
        </div>

        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart 🛒' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;