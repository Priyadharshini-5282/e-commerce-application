import React from 'react';
import { Link } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { state, dispatch } = useEcommerce();

  const moveAllToCart = () => {
    state.wishlist.forEach(product => {
      dispatch({ type: 'ADD_TO_CART', payload: product });
    });
  };

  const clearWishlist = () => {
    state.wishlist.forEach(product => {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
  };

  const moveToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
  };

  if (state.wishlist.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="empty-wishlist">
            <div className="empty-wishlist-icon">❤️</div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite items here to purchase them later</p>
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <div className="header-content">
            <h1>My Wishlist</h1>
            <p>{state.wishlist.length} {state.wishlist.length === 1 ? 'item' : 'items'} saved for later</p>
          </div>
          
          <div className="wishlist-actions">
            <button 
              className="btn btn-primary"
              onClick={moveAllToCart}
            >
              🛒 Add All to Cart
            </button>
            <button 
              className="btn btn-outline"
              onClick={clearWishlist}
            >
              🗑️ Clear Wishlist
            </button>
          </div>
        </div>

        <div className="wishlist-content">
          <div className="wishlist-grid">
            {state.wishlist.map(product => (
              <div key={product.id} className="wishlist-item">
                <ProductCard product={product} />
                <div className="wishlist-item-actions">
                  <button
                    className="move-to-cart-btn"
                    onClick={() => moveToCart(product)}
                  >
                    🛒 Move to Cart
                  </button>
                  <button
                    className="remove-wishlist-btn"
                    onClick={() => removeFromWishlist(product.id)}
                    title="Remove from wishlist"
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="wishlist-sidebar">
            <div className="wishlist-summary">
              <h3>Wishlist Summary</h3>
              <div className="summary-stats">
                <div className="stat-item">
                  <span className="stat-label">Total Items</span>
                  <span className="stat-value">{state.wishlist.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Total Value</span>
                  <span className="stat-value">
                    ₹{state.wishlist.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
                  </span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">You Save</span>
                  <span className="stat-value savings">
                    ₹{state.wishlist.reduce((sum, item) => sum + (item.originalPrice - item.price), 0).toLocaleString()}
                  </span>
                </div>
              </div>
              
              <button 
                className="btn btn-primary full-width"
                onClick={moveAllToCart}
              >
                Add All to Cart
              </button>
              
              <div className="wishlist-tips">
                <h4>💡 Wishlist Tips</h4>
                <ul>
                  <li>Get notified when prices drop</li>
                  <li>Share your wishlist with friends</li>
                  <li>Items stay saved until you remove them</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="wishlist-features">
          <h2>Why Use Wishlist?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Price Alerts</h3>
              <p>We'll notify you when prices drop on your wishlisted items</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Purchase</h3>
              <p>Buy wishlisted items faster with saved preferences</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Sync Across Devices</h3>
              <p>Access your wishlist from any device</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Share with Friends</h3>
              <p>Let friends and family know what you want</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;