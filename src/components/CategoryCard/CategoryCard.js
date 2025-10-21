import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <Link 
      to={`/products?category=${category.id}`} 
      className="category-card fade-in"
      style={{ '--category-color': category.color }}
    >
      <div className="category-content">
        <div className="category-icon" style={{ background: category.color }}>
          {category.icon}
        </div>
        <div className="category-info">
          <h3 className="category-name">{category.name}</h3>
          <p className="category-description">Explore latest products</p>
          <span className="shop-now">Shop Now →</span>
        </div>
      </div>
      <div className="category-background"></div>
    </Link>
  );
};

export default CategoryCard;