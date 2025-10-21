import React, { useState } from 'react';
import { useEcommerce } from '../../contexts/EcommerceContext';
import './Profile.css';

const Profile = () => {
  const { state } = useEcommerce();
  const [activeTab, setActiveTab] = useState('overview');

  const user = state.user;
  const totalOrders = state.orders.length;
  const totalSpent = state.orders.reduce((sum, order) => sum + order.total, 0);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '👤' },
    { id: 'orders', name: 'My Orders', icon: '📦' },
    { id: 'addresses', name: 'Addresses', icon: '🏠' },
    { id: 'payments', name: 'Payments', icon: '💳' },
    { id: 'wishlist', name: 'Wishlist', icon: '❤️' }
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header-section">
          <div className="profile-avatar-large">
            {user.avatar}
          </div>
          <div className="profile-info-main">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <p className="profile-location">📍 {user.location}</p>
            <div className="profile-stats-main">
              <div className="profile-stat">
                <span className="stat-value">{totalOrders}</span>
                <span className="stat-label">Orders</span>
              </div>
              <div className="profile-stat">
                <span className="stat-value">₹{totalSpent.toLocaleString()}</span>
                <span className="stat-label">Total Spent</span>
              </div>
              <div className="profile-stat">
                <span className="stat-value">{state.wishlist.length}</span>
                <span className="stat-label">Wishlist</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-content-section">
          <div className="profile-sidebar">
            <div className="sidebar-tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  <span className="tab-name">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="profile-main-content">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="tab-content fade-in">
                <h2>Account Overview</h2>
                <div className="overview-grid">
                  <div className="overview-card">
                    <div className="overview-icon">📦</div>
                    <div className="overview-info">
                      <h3>Recent Orders</h3>
                      <p>Track your recent purchases and orders</p>
                    </div>
                    <div className="overview-action">
                      <button 
                        className="btn btn-outline"
                        onClick={() => setActiveTab('orders')}
                      >
                        View All
                      </button>
                    </div>
                  </div>

                  <div className="overview-card">
                    <div className="overview-icon">❤️</div>
                    <div className="overview-info">
                      <h3>Wishlist</h3>
                      <p>{state.wishlist.length} items in your wishlist</p>
                    </div>
                    <div className="overview-action">
                      <button 
                        className="btn btn-outline"
                        onClick={() => setActiveTab('wishlist')}
                      >
                        View Wishlist
                      </button>
                    </div>
                  </div>

                  <div className="overview-card">
                    <div className="overview-icon">🏠</div>
                    <div className="overview-info">
                      <h3>Saved Addresses</h3>
                      <p>Manage your delivery addresses</p>
                    </div>
                    <div className="overview-action">
                      <button 
                        className="btn btn-outline"
                        onClick={() => setActiveTab('addresses')}
                      >
                        Manage
                      </button>
                    </div>
                  </div>

                  <div className="overview-card">
                    <div className="overview-icon">💳</div>
                    <div className="overview-info">
                      <h3>Payment Methods</h3>
                      <p>Your saved payment options</p>
                    </div>
                    <div className="overview-action">
                      <button 
                        className="btn btn-outline"
                        onClick={() => setActiveTab('payments')}
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                </div>

                <div className="recent-activity">
                  <h3>Recent Activity</h3>
                  <div className="activity-list">
                    {state.orders.slice(0, 3).map(order => (
                      <div key={order.id} className="activity-item">
                        <div className="activity-icon">📦</div>
                        <div className="activity-details">
                          <div className="activity-title">Order Placed</div>
                          <div className="activity-description">
                            Order #{order.id} • ₹{order.total.toLocaleString()}
                          </div>
                          <div className="activity-time">
                            {new Date(order.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                    {state.orders.length === 0 && (
                      <div className="no-activity">
                        <p>No recent activity</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="tab-content fade-in">
                <h2>My Orders</h2>
                {state.orders.length > 0 ? (
                  <div className="orders-list">
                    {state.orders.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div className="order-info">
                            <h3>Order #{order.id}</h3>
                            <p className="order-date">
                              {new Date(order.date).toLocaleDateString('en-IN', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                          <div className="order-status">
                            <span className="status-badge confirmed">{order.status}</span>
                          </div>
                        </div>
                        
                        <div className="order-items-preview">
                          {order.items.slice(0, 2).map(item => (
                            <div key={item.id} className="order-item-preview">
                              <span className="item-image">{item.image}</span>
                              <span className="item-name">{item.name}</span>
                              <span className="item-quantity">x{item.quantity}</span>
                            </div>
                          ))}
                          {order.items.length > 2 && (
                            <div className="more-items">
                              +{order.items.length - 2} more items
                            </div>
                          )}
                        </div>

                        <div className="order-footer">
                          <div className="order-total">
                            Total: ₹{order.total.toLocaleString()}
                          </div>
                          <div className="order-actions">
                            <button className="btn btn-outline">View Details</button>
                            <button className="btn btn-primary">Reorder</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">📦</div>
                    <h3>No Orders Yet</h3>
                    <p>You haven't placed any orders yet</p>
                    <button className="btn btn-primary">Start Shopping</button>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="tab-content fade-in">
                <h2>My Wishlist</h2>
                {state.wishlist.length > 0 ? (
                  <div className="wishlist-items">
                    <p>You have {state.wishlist.length} items in your wishlist</p>
                    {/* Wishlist items would be rendered here */}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">❤️</div>
                    <h3>Wishlist Empty</h3>
                    <p>Save your favorite items here</p>
                    <button className="btn btn-primary">Explore Products</button>
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="tab-content fade-in">
                <h2>Saved Addresses</h2>
                <div className="addresses-list">
                  <div className="address-card-profile">
                    <div className="address-type-badge">Home</div>
                    <h4>Priya Sharma</h4>
                    <p>
                      123 Main Street, Andheri East<br />
                      Near Metro Station<br />
                      Mumbai, Maharashtra - 400001
                    </p>
                    <p className="address-phone">📱 9876543210</p>
                    <div className="address-actions">
                      <button className="btn btn-outline">Edit</button>
                      <button className="btn btn-outline">Remove</button>
                    </div>
                  </div>

                  <button className="add-new-address-card">
                    <div className="add-icon">+</div>
                    <h4>Add New Address</h4>
                    <p>Add a new delivery address</p>
                  </button>
                </div>
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === 'payments' && (
              <div className="tab-content fade-in">
                <h2>Payment Methods</h2>
                <div className="payment-methods-list">
                  <div className="payment-method-card">
                    <div className="payment-icon-large">💳</div>
                    <div className="payment-details">
                      <h4>Credit Card</h4>
                      <p>**** **** **** 1234</p>
                      <p>Expires 12/2025</p>
                    </div>
                    <div className="payment-actions">
                      <button className="btn btn-outline">Edit</button>
                      <button className="btn btn-outline">Remove</button>
                    </div>
                  </div>

                  <button className="add-new-payment-card">
                    <div className="add-icon">+</div>
                    <h4>Add New Payment Method</h4>
                    <p>Add a new card or payment option</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;