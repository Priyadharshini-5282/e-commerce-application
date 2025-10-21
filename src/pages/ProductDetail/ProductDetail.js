import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useEcommerce();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = state.products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <div className="not-found-content">
            <h1>Product Not Found</h1>
            <p>The product you're looking for doesn't exist.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/products')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isWishlisted = state.wishlist.some(item => item.id === product.id);
  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: 'ADD_TO_CART', payload: product });
    }
    // Show success animation
    const button = document.querySelector('.add-to-cart-main');
    if (button) {
      button.classList.add('bounce');
      setTimeout(() => button.classList.remove('bounce'), 1000);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
  };

  const images = [product.image, product.image, product.image]; // Simulating multiple images

  return (
    <div className="product-detail">
      <div className="container">
        <div className="breadcrumb">
          <button onClick={() => navigate('/products')}>← Back to Products</button>
        </div>

        <div className="product-detail-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <div className="image-container">
                {images[selectedImage]}
              </div>
            </div>
            <div className="image-thumbnails">
              {images.map((image, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  {image}
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <p className="product-brand">by {product.brand}</p>
              
              <div className="product-rating">
                <div className="rating-stars">
                  {'⭐'.repeat(Math.floor(product.rating))}
                  <span style={{ opacity: 0.3 }}>
                    {'⭐'.repeat(5 - Math.floor(product.rating))}
                  </span>
                </div>
                <span className="rating-text">
                  {product.rating} out of 5
                </span>
                <span className="reviews-count">
                  ({product.reviews.toLocaleString()} reviews)
                </span>
              </div>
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
                <span className="discount-badge">
                  {discountPercentage}% OFF
                </span>
              )}
            </div>

            <div className="product-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <span className="feature-text">
                  {product.fastDelivery ? 'Free Fast Delivery' : 'Standard Delivery'}
                </span>
              </div>
              <div className="feature">
                <span className="feature-icon">↩️</span>
                <span className="feature-text">10 Days Return Policy</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🏪</span>
                <span className="feature-text">Genuine Product</span>
              </div>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className="add-to-cart-main btn btn-primary"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  🛒 Add to Cart
                </button>
                <button 
                  className="buy-now btn"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  ⚡ Buy Now
                </button>
                <button 
                  className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
                  onClick={handleWishlistToggle}
                >
                  {isWishlisted ? '❤️' : '🤍'}
                </button>
              </div>
            </div>

            {!product.inStock && (
              <div className="out-of-stock">
                <span>⚠️ Currently out of stock</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tab-headers">
            <button 
              className={`tab-header ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-header ${activeTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviews.toLocaleString()})
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="tab-panel">
                <h3>Product Description</h3>
                <p>{product.description}</p>
                <div className="description-features">
                  <h4>Key Features:</h4>
                  <ul>
                    <li>Premium quality materials</li>
                    <li>Manufacturer warranty included</li>
                    <li>Easy returns within 10 days</li>
                    <li>24/7 customer support</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="tab-panel">
                <h3>Technical Specifications</h3>
                <div className="specifications-grid">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="spec-item">
                      <span className="spec-label">{key}:</span>
                      <span className="spec-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="tab-panel">
                <h3>Customer Reviews</h3>
                <div className="reviews-summary">
                  <div className="overall-rating">
                    <div className="rating-score">{product.rating}</div>
                    <div className="rating-stars">
                      {'⭐'.repeat(Math.floor(product.rating))}
                    </div>
                    <div className="rating-count">
                      {product.reviews.toLocaleString()} reviews
                    </div>
                  </div>
                </div>
                
                <div className="sample-reviews">
                  <div className="review">
                    <div className="reviewer">Aditi Patel</div>
                    <div className="review-rating">⭐⭐⭐⭐⭐</div>
                    <div className="review-text">
                      "Amazing product! Exceeded my expectations. Fast delivery and great packaging."
                    </div>
                  </div>
                  <div className="review">
                    <div className="reviewer">Varun Kumar</div>
                    <div className="review-rating">⭐⭐⭐⭐</div>
                    <div className="review-text">
                      "Good quality product. Worth the price. Delivery was on time."
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;