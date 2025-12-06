// pages/Market/Market.js
import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import ProductCard from '../../components/ProductCard/ProductCard';
import Cart from '../../components/Cart/Cart';
import Footer from '../../components/Footer/Footer';
import { products } from '../../utils/constants';
import { useCart } from '../../context/CartContext';
import './Market.css';

const Market = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const { addToCart } = useCart();

  useEffect(() => {
    filterAndSortProducts();
  }, [selectedCategory, searchTerm, sortBy]);

  const filterAndSortProducts = () => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'new':
        filtered.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
        break;
      default:
        filtered.sort((a, b) => b.stats.sales - a.stats.sales);
    }

    setFilteredProducts(filtered);
  };

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    // Show notification
  };

  const categories = [
    { id: 'all', label: 'Все товары' },
    { id: 'clothing', label: 'Одежда' },
    { id: 'accessories', label: 'Аксессуары' },
    { id: 'limited', label: 'Лимитированные' },
    { id: 'sale', label: 'Распродажа' },
  ];

  return (
    <div className="market-page">
      <Header variant="default" />
      
      <main className="main-container">
        <div className="categories-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="shop-controls">
          <div className="search-container">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Поиск товаров..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="sort-container">
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">По популярности</option>
              <option value="price-low">Сначала дешевые</option>
              <option value="price-high">Сначала дорогие</option>
              <option value="new">Новинки</option>
            </select>
          </div>
        </div>

        <div className="shop-grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={() => handleQuickView(product)}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </div>
      </main>

      {isCartOpen && (
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      )}

      {isQuickViewOpen && selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
          onAddToCart={() => {
            handleAddToCart(selectedProduct);
            setIsQuickViewOpen(false);
          }}
        />
      )}

      <Footer variant="market" />
    </div>
  );
};

export default Market;