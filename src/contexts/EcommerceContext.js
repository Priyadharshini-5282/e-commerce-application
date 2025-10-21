import React, { createContext, useContext, useReducer } from 'react';

const EcommerceContext = createContext();

const initialState = {
  user: {
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    location: 'Mumbai, Maharashtra',
    avatar: '👩'
  },
  products: [
    {
      id: 1,
      name: 'Samsung Galaxy S24 Ultra',
      price: 129999,
      originalPrice: 139999,
      image: '📱',
      category: 'electronics',
      brand: 'Samsung',
      rating: 4.5,
      reviews: 1247,
      inStock: true,
      fastDelivery: true,
      discount: 7,
      description: 'Latest Samsung flagship with S Pen, 200MP camera, and Snapdragon 8 Gen 3 processor.',
      specifications: {
        display: '6.8" Dynamic AMOLED',
        storage: '512GB',
        ram: '12GB',
        camera: '200MP + 50MP + 12MP'
      }
    },
    {
      id: 2,
      name: 'Apple MacBook Air M3',
      price: 114990,
      originalPrice: 129990,
      image: '💻',
      category: 'electronics',
      brand: 'Apple',
      rating: 4.8,
      reviews: 892,
      inStock: true,
      fastDelivery: true,
      discount: 12,
      description: 'Powerful M3 chip, 13.6-inch Liquid Retina display, up to 18 hours battery life.',
      specifications: {
        display: '13.6" Liquid Retina',
        storage: '256GB SSD',
        ram: '8GB',
        chip: 'Apple M3'
      }
    },
    {
      id: 3,
      name: 'Nike Air Max 270',
      price: 12995,
      originalPrice: 15995,
      image: '👟',
      category: 'fashion',
      brand: 'Nike',
      rating: 4.3,
      reviews: 2341,
      inStock: true,
      fastDelivery: false,
      discount: 19,
      description: 'Comfortable lifestyle shoes with Max Air cushioning for all-day comfort.',
      specifications: {
        material: 'Mesh and Synthetic',
        color: 'Black/White',
        size: 'Available 6-12'
      }
    },
    {
      id: 4,
      name: 'Amazon Echo Dot 5th Gen',
      price: 4499,
      originalPrice: 5999,
      image: '🔊',
      category: 'electronics',
      brand: 'Amazon',
      rating: 4.2,
      reviews: 1567,
      inStock: true,
      fastDelivery: true,
      discount: 25,
      description: 'Smart speaker with Alexa, improved audio quality, and temperature sensor.',
      specifications: {
        connectivity: 'Wi-Fi, Bluetooth',
        voice: 'Alexa',
        features: 'Temperature sensor'
      }
    },
    {
      id: 5,
      name: 'Levi\'s 511 Slim Jeans',
      price: 2999,
      originalPrice: 3999,
      image: '👖',
      category: 'fashion',
      brand: 'Levi\'s',
      rating: 4.1,
      reviews: 892,
      inStock: true,
      fastDelivery: true,
      discount: 25,
      description: 'Classic slim fit jeans in authentic denim with comfortable stretch.',
      specifications: {
        fit: 'Slim',
        material: '98% Cotton, 2% Elastane',
        wash: 'Dark Stone'
      }
    },
    {
      id: 6,
      name: 'Philips Air Fryer',
      price: 12999,
      originalPrice: 15999,
      image: '🍳',
      category: 'home',
      brand: 'Philips',
      rating: 4.6,
      reviews: 3124,
      inStock: true,
      fastDelivery: true,
      discount: 19,
      description: 'Healthy cooking with 75% less fat using rapid air technology.',
      specifications: {
        capacity: '4.1L',
        power: '2225W',
        features: 'Digital Display'
      }
    }
  ],
  categories: [
    { id: 'electronics', name: 'Electronics', icon: '📱', color: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)' },
    { id: 'fashion', name: 'Fashion', icon: '👕', color: 'linear-gradient(135deg, #4ECDC4, #88D3CE)' },
    { id: 'home', name: 'Home & Kitchen', icon: '🏠', color: 'linear-gradient(135deg, #45B7D1, #7BCDE5)' },
    { id: 'beauty', name: 'Beauty', icon: '💄', color: 'linear-gradient(135deg, #FFA07A, #FFB896)' },
    { id: 'sports', name: 'Sports', icon: '⚽', color: 'linear-gradient(135deg, #FFD166, #FFDC91)' },
    { id: 'books', name: 'Books', icon: '📚', color: 'linear-gradient(135deg, #A78BFA, #C4B5FD)' },
    { id: 'toys', name: 'Toys', icon: '🧸', color: 'linear-gradient(135deg, #F47174, #F8A0A2)' },
    { id: 'grocery', name: 'Grocery', icon: '🛒', color: 'linear-gradient(135deg, #06D6A0, #4CE4B8)' }
  ],
  cart: [],
  wishlist: [],
  orders: [],
  searchQuery: '',
  selectedCategory: 'all',
  sortBy: 'featured'
};

function ecommerceReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'ADD_TO_WISHLIST':
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload]
      };

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };

    case 'SET_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload
      };

    case 'SET_SORT_BY':
      return {
        ...state,
        sortBy: action.payload
      };

    case 'PLACE_ORDER':
      const newOrder = {
        id: Date.now(),
        items: state.cart,
        total: state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        date: new Date(),
        status: 'confirmed'
      };
      return {
        ...state,
        orders: [newOrder, ...state.orders],
        cart: []
      };

    default:
      return state;
  }
}

export function EcommerceProvider({ children }) {
  const [state, dispatch] = useReducer(ecommerceReducer, initialState);

  return (
    <EcommerceContext.Provider value={{ state, dispatch }}>
      {children}
    </EcommerceContext.Provider>
  );
}

export const useEcommerce = () => {
  const context = useContext(EcommerceContext);
  if (!context) {
    throw new Error('useEcommerce must be used within an EcommerceProvider');
  }
  return context;
};