import React from 'react';
import { Link } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './Cart.css';

const Cart = () => {
  const { state, dispatch } = useEcommerce();

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id: productId, quantity: newQuantity }
    });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const total = subtotal + deliveryFee;

  if (state.cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Add some products to your cart to see them here</p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart ({totalItems} items)</h1>
          <Link to="/products" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {state.cart.map(item => (
              <div key={item.id} className="cart-item fade-in">
                <div className="item-image">
                  {item.image}
                </div>

                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-brand">{item.brand}</p>
                  <div className="item-price">
                    ₹{item.price.toLocaleString()}
                  </div>
                  {item.fastDelivery && (
                    <div className="delivery-badge">🚚 Free Delivery</div>
                  )}
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'free' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>

              {deliveryFee > 0 && (
                <div className="delivery-note">
                  Add ₹{(499 - subtotal).toLocaleString()} more for FREE delivery
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="summary-row total">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString()}</span>
              </div>

              <div className="savings">
                You save ₹{(state.cart.reduce((sum, item) => 
                  sum + ((item.originalPrice - item.price) * item.quantity), 0)).toLocaleString()}
              </div>

              <Link to="/checkout" className="checkout-btn btn btn-primary">
                Proceed to Checkout
              </Link>

              <div className="security-features">
                <div className="security-item">🔒 Secure Payment</div>
                <div className="security-item">↩️ Easy Returns</div>
                <div className="security-item">🏪 Genuine Products</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;