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
            <h1>My Wishlist ({state.wishlist.length} items)</h1>
            <p>Save your favorite items and buy them anytime</p>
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

        <div className="wishlist-grid">
          {state.wishlist.map(product => (
            <div key={product.id} className="wishlist-item-wrapper">
              <ProductCard product={product} />
              <button
                className="remove-wishlist-btn"
                onClick={() => dispatch({ 
                  type: 'REMOVE_FROM_WISHLIST', 
                  payload: product.id 
                })}
                title="Remove from wishlist"
              >
                ❌
              </button>
            </div>
          ))}
        </div>

        <div className="wishlist-footer">
          <div className="saved-for-later">
            <h3>💡 Wishlist Tips</h3>
            <div className="tips-grid">
              <div className="tip-card">
                <div className="tip-icon">🔔</div>
                <h4>Price Alerts</h4>
                <p>We'll notify you when prices drop on your wishlisted items</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">⚡</div>
                <h4>Quick Purchase</h4>
                <p>Buy wishlisted items faster with saved preferences</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">📱</div>
                <h4>Sync Across Devices</h4>
                <p>Access your wishlist from any device</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;