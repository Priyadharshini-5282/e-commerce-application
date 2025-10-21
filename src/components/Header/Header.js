import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './Header.css';

const Header = () => {
  const { state, dispatch } = useEcommerce();
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = state.wishlist.length;

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    navigate('/products');
    setShowSearch(false);
  };

  const handleCategorySelect = (category) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
    navigate('/products');
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-links">
              <Link to="/">Sell</Link>
              <Link to="/">Customer Care</Link>
              <Link to="/">Track Order</Link>
            </div>
            <div className="header-auth">
              <span>Welcome, {state.user.name}</span>
              <Link to="/profile">Profile</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <div className="header-main-content">
            <Link to="/" className="logo">
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">GenZ Clothing</span>
            </Link>

            <div className="search-container">
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  name="search"
                  placeholder="Search for products, brands and more..."
                  className="search-input"
                />
                <button type="submit" className="search-btn">
                  🔍
                </button>
              </form>
            </div>

            <div className="header-actions">
              <Link to="/wishlist" className="action-item">
                <span className="action-icon">❤️</span>
                <span className="action-text">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="action-badge">{wishlistCount}</span>
                )}
              </Link>

              <div 
                className="action-item cart-toggle"
                onMouseEnter={() => setShowCart(true)}
                onMouseLeave={() => setShowCart(false)}
              >
                <span className="action-icon">🛒</span>
                <span className="action-text">Cart</span>
                {cartItemsCount > 0 && (
                  <span className="action-badge">{cartItemsCount}</span>
                )}
                
                {showCart && state.cart.length > 0 && (
                  <div className="cart-preview">
                    <div className="cart-preview-header">
                      <h4>Recent Cart Items</h4>
                    </div>
                    <div className="cart-preview-items">
                      {state.cart.slice(0, 3).map(item => (
                        <div key={item.id} className="cart-preview-item">
                          <span className="item-image">{item.image}</span>
                          <div className="item-details">
                            <span className="item-name">{item.name}</span>
                            <span className="item-price">₹{item.price.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="cart-preview-footer">
                      <Link to="/cart" className="btn btn-primary">
                        View Cart
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/profile" className="action-item">
                <span className="action-icon">{state.user.avatar}</span>
                <span className="action-text">{state.user.name.split(' ')[0]}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container">
          <div className="nav-content">
            <div className="categories-dropdown">
              <button className="categories-btn">
                <span>☰</span>
                <span>Categories</span>
              </button>
              <div className="categories-menu">
                {state.categories.map(category => (
                  <button
                    key={category.id}
                    className="category-item"
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="nav-links">
              <Link to="/products">Home</Link>
              <Link to="/products?category=electronics">Electronics</Link>
              <Link to="/products?category=fashion">Fashion</Link>
              <Link to="/products?category=home">Home & Kitchen</Link>
              <Link to="/products?category=beauty">Beauty</Link>
              <Link to="/products?category=sports">Sports</Link>
              <Link to="/">Today's Deals</Link>
              <Link to="/">New Launches</Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;