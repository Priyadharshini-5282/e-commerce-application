import React from 'react';
import './Loading.css';

const Loading = ({ type = 'spinner', size = 'medium', message = '' }) => {
  // Different loading types
  const renderLoading = () => {
    switch (type) {
      case 'spinner':
        return <div className={`loading-spinner ${size}`}></div>;
      
      case 'dots':
        return (
          <div className={`loading-dots ${size}`}>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        );
      
      case 'pulse':
        return <div className={`loading-pulse ${size}`}></div>;
      
      case 'skeleton':
        return (
          <div className={`loading-skeleton ${size}`}>
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-line short"></div>
              <div className="skeleton-line medium"></div>
              <div className="skeleton-line long"></div>
            </div>
          </div>
        );
      
      case 'product-card':
        return (
          <div className="loading-product-card">
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-line"></div>
              <div className="skeleton-line short"></div>
              <div className="skeleton-line medium"></div>
              <div className="skeleton-button"></div>
            </div>
          </div>
        );
      
      case 'page':
        return (
          <div className="loading-page">
            <div className="page-header">
              <div className="skeleton-line title"></div>
              <div className="skeleton-line subtitle"></div>
            </div>
            <div className="page-content">
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
            </div>
          </div>
        );
      
      default:
        return <div className={`loading-spinner ${size}`}></div>;
    }
  };

  return (
    <div className="loading-container">
      <div className="loading-content">
        {renderLoading()}
        {message && <p className="loading-message">{message}</p>}
      </div>
    </div>
  );
};

// Specific loading components for different use cases
export const ProductGridLoading = ({ count = 6 }) => (
  <div className="products-grid-loading">
    {Array.from({ length: count }, (_, i) => (
      <Loading key={i} type="product-card" />
    ))}
  </div>
);

export const PageLoading = () => (
  <Loading type="page" />
);

export const ButtonLoading = () => (
  <div className="button-loading">
    <div className="loading-spinner small"></div>
    <span>Loading...</span>
  </div>
);

export const SearchResultsLoading = () => (
  <div className="search-results-loading">
    <div className="search-skeleton">
      <div className="skeleton-filter"></div>
      <div className="skeleton-products">
        {Array.from({ length: 8 }, (_, i) => (
          <Loading key={i} type="product-card" />
        ))}
      </div>
    </div>
  </div>
);

export default Loading;