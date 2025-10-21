import React from 'react';
import { Link } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import './Home.css';

const Home = () => {
  const { state } = useEcommerce();

  const featuredProducts = state.products.slice(0, 6);
  const trendingProducts = state.products.slice(2, 8);
  const categories = state.categories;

  return (
    <div className="home">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Great <span className="gradient-text">Shopping</span> 
                <br />Experience Awaits
              </h1>
              <p className="hero-description">
                Discover millions of products at amazing prices with fast delivery across India. 
                Shop from trusted brands and sellers.
              </p>
              <div className="hero-actions">
                <Link to="/products" className="btn btn-primary">
                  Shop Now 🛒
                </Link>
                <Link to="/products?category=electronics" className="btn btn-outline">
                  Latest Deals 🔥
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">10M+</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Products</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Cities</span>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="floating-cards">
                <div className="floating-card card-1">📱</div>
                <div className="floating-card card-2">💻</div>
                <div className="floating-card card-3">👟</div>
                <div className="floating-card card-4">👕</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Explore our wide range of product categories</p>
          </div>
          <div className="categories-grid">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Handpicked items just for you</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="section-footer">
            <Link to="/products" className="btn btn-outline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Deals */}
      <section className="trending-deals">
        <div className="container">
          <div className="section-header">
            <h2>Trending Deals</h2>
            <p>Don't miss out on these amazing offers</p>
          </div>
          <div className="products-grid">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Delivery</h3>
              <p>Free delivery on orders above ₹499 across India</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% secure payment processing with encryption</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>10-day easy return and exchange policy</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏪</div>
              <h3>Genuine Products</h3>
              <p>100% genuine products with manufacturer warranty</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;