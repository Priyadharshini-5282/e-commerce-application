import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './Checkout.css';

const Checkout = () => {
  const { state, dispatch } = useEcommerce();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState('address');
  const [selectedPayment, setSelectedPayment] = useState('');

  const [address] = useState({
    fullName: 'Priya Sharma',
    mobile: '9876543210',
    pincode: '400001',
    address: '123 Main Street, Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    landmark: 'Near Metro Station',
    addressType: 'home'
  });

  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const total = subtotal + deliveryFee;

  const paymentMethods = [
    {
      id: 'credit-card',
      name: 'Credit/Debit Card',
      icon: '💳',
      description: 'Pay using your credit or debit card'
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: '📱',
      description: 'Pay using UPI apps like Google Pay, PhonePe'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      description: 'Pay directly from your bank account'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      description: 'Pay when you receive your order'
    }
  ];

  const handlePlaceOrder = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    dispatch({ type: 'PLACE_ORDER' });
    
    // Show success animation
    const button = document.querySelector('.place-order-btn');
    if (button) {
      button.classList.add('bounce');
      setTimeout(() => {
        navigate('/profile?tab=orders');
      }, 1000);
    }
  };

  if (state.cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-cart-redirect">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to proceed to checkout</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/products')}
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <div className="checkout-steps">
            <div className={`step ${activeStep === 'address' ? 'active' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-info">
                <div className="step-title">Delivery Address</div>
                <div className="step-subtitle">Where to deliver</div>
              </div>
            </div>
            <div className={`step ${activeStep === 'payment' ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-info">
                <div className="step-title">Payment Method</div>
                <div className="step-subtitle">How to pay</div>
              </div>
            </div>
            <div className={`step ${activeStep === 'review' ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-info">
                <div className="step-title">Review Order</div>
                <div className="step-subtitle">Confirm details</div>
              </div>
            </div>
          </div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-main">
            {/* Address Section */}
            {activeStep === 'address' && (
              <div className="checkout-section fade-in">
                <h2>Delivery Address</h2>
                <div className="address-card">
                  <div className="address-header">
                    <h3>{address.fullName}</h3>
                    <span className="address-type">{address.addressType}</span>
                  </div>
                  <p className="address-text">
                    {address.address}, {address.landmark}<br />
                    {address.city}, {address.state} - {address.pincode}
                  </p>
                  <p className="address-mobile">📱 {address.mobile}</p>
                  <div className="address-actions">
                    <button className="btn btn-outline">Change Address</button>
                    <button 
                      className="btn btn-primary"
                      onClick={() => setActiveStep('payment')}
                    >
                      Deliver Here
                    </button>
                  </div>
                </div>

                <div className="add-new-address">
                  <button className="add-address-btn">
                    + Add New Address
                  </button>
                </div>
              </div>
            )}

            {/* Payment Section */}
            {activeStep === 'payment' && (
              <div className="checkout-section fade-in">
                <h2>Select Payment Method</h2>
                <div className="payment-methods">
                  {paymentMethods.map(method => (
                    <div
                      key={method.id}
                      className={`payment-method ${selectedPayment === method.id ? 'selected' : ''}`}
                      onClick={() => setSelectedPayment(method.id)}
                    >
                      <div className="payment-icon">{method.icon}</div>
                      <div className="payment-info">
                        <div className="payment-name">{method.name}</div>
                        <div className="payment-description">{method.description}</div>
                      </div>
                      <div className="payment-radio">
                        <div className="radio-dot"></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="section-actions">
                  <button 
                    className="btn btn-outline"
                    onClick={() => setActiveStep('address')}
                  >
                    ← Back
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => setActiveStep('review')}
                    disabled={!selectedPayment}
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            )}

            {/* Review Section */}
            {activeStep === 'review' && (
              <div className="checkout-section fade-in">
                <h2>Review Your Order</h2>
                
                <div className="order-summary">
                  <h3>Order Items ({totalItems})</h3>
                  <div className="order-items">
                    {state.cart.map(item => (
                      <div key={item.id} className="order-item">
                        <div className="item-image">{item.image}</div>
                        <div className="item-details">
                          <div className="item-name">{item.name}</div>
                          <div className="item-quantity">Qty: {item.quantity}</div>
                        </div>
                        <div className="item-price">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="delivery-address-review">
                  <h3>Delivery Address</h3>
                  <div className="address-review">
                    <strong>{address.fullName}</strong><br />
                    {address.address}, {address.landmark}<br />
                    {address.city}, {address.state} - {address.pincode}<br />
                    📱 {address.mobile}
                  </div>
                </div>

                <div className="payment-method-review">
                  <h3>Payment Method</h3>
                  <div className="payment-review">
                    {paymentMethods.find(m => m.id === selectedPayment)?.name}
                  </div>
                </div>

                <div className="section-actions">
                  <button 
                    className="btn btn-outline"
                    onClick={() => setActiveStep('payment')}
                  >
                    ← Back
                  </button>
                  <button 
                    className="btn btn-primary place-order-btn"
                    onClick={handlePlaceOrder}
                  >
                    ✅ Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="checkout-sidebar">
            <div className="order-summary-card">
              <h3>Order Summary</h3>
              
              <div className="order-items-preview">
                {state.cart.slice(0, 3).map(item => (
                  <div key={item.id} className="preview-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                    <span className="item-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                {state.cart.length > 3 && (
                  <div className="more-items">
                    +{state.cart.length - 3} more items
                  </div>
                )}
              </div>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="price-row">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'free' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="price-divider"></div>
                <div className="price-row total">
                  <span>Total Amount</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="savings-badge">
                You save ₹{(state.cart.reduce((sum, item) => 
                  sum + ((item.originalPrice - item.price) * item.quantity), 0)).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;