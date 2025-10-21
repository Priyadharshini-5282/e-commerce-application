import React, { useState, useMemo } from 'react';
import { useEcommerce } from '../../contexts/EcommerceContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Products.css';

const Products = () => {
  const { state, dispatch } = useEcommerce();
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Get unique brands
  const brands = useMemo(() => {
    return [...new Set(state.products.map(product => product.brand))];
  }, [state.products]);

  // Filter products based on search, category, price range, and brands
  const filteredProducts = useMemo(() => {
    let filtered = state.products;

    // Filter by search query
    if (state.searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (state.selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === state.selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Sort products
    switch (state.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        filtered.sort((a, b) => {
          const discountA = ((a.originalPrice - a.price) / a.originalPrice) * 100;
          const discountB = ((b.originalPrice - b.price) / b.originalPrice) * 100;
          return discountB - discountA;
        });
        break;
      default:
        // featured - no sorting
        break;
    }

    return filtered;
  }, [state.products, state.searchQuery, state.selectedCategory, state.sortBy, priceRange, selectedBrands]);

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 200000]);
    setSelectedBrands([]);
    dispatch({ type: 'SET_SORT_BY', payload: 'featured' });
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>
            {state.selectedCategory !== 'all' 
              ? `${state.selectedCategory.charAt(0).toUpperCase() + state.selectedCategory.slice(1)} Products`
              : state.searchQuery
              ? `Search Results for "${state.searchQuery}"`
              : 'All Products'
            }
          </h1>
          <p>{filteredProducts.length} products found</p>
        </div>

        <div className="products-layout">
          {/* Filters Sidebar */}
          <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="filters-header">
              <h3>Filters</h3>
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear All
              </button>
            </div>

            {/* Price Range Filter */}
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-range">
                <input
                  type="range"
                  min="0"
                  max="200000"
                  step="1000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  className="range-input"
                />
                <input
                  type="range"
                  min="0"
                  max="200000"
                  step="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="range-input"
                />
              </div>
              <div className="price-display">
                <span>₹{priceRange[0].toLocaleString()}</span>
                <span>₹{priceRange[1].toLocaleString()}</span>
              </div>
            </div>

            {/* Brands Filter */}
            <div className="filter-section">
              <h4>Brands</h4>
              <div className="brands-list">
                {brands.map(brand => (
                  <label key={brand} className="brand-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandToggle(brand)}
                    />
                    <span className="checkmark"></span>
                    {brand}
                  </label>
                ))}
              </div>
            </div>

            {/* Delivery Filter */}
            <div className="filter-section">
              <h4>Delivery</h4>
              <label className="delivery-checkbox">
                <input type="checkbox" />
                <span className="checkmark"></span>
                🚚 Fast Delivery
              </label>
            </div>

            {/* Availability Filter */}
            <div className="filter-section">
              <h4>Availability</h4>
              <label className="availability-checkbox">
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                In Stock Only
              </label>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            <div className="products-toolbar">
              <button 
                className="filters-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                ☰ Filters
              </button>

              <div className="sort-options">
                <label>Sort by:</label>
                <select
                  value={state.sortBy}
                  onChange={(e) => dispatch({ type: 'SET_SORT_BY', payload: e.target.value })}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                  <option value="discount">Best Discount</option>
                </select>
              </div>
            </div>

            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="no-products">
                  <div className="no-products-icon">🔍</div>
                  <h3>No products found</h3>
                  <p>Try adjusting your search or filters</p>
                  <button className="btn btn-primary" onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;