// components/Header/Header.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Header.css';

const Header = ({ variant = 'default' }) => {
  const location = useLocation();
  const { cartCount } = useCart();
  
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header-main">
      <div className="logo-container">
        <Link to="/">
          <img src="/static/main/img/Group 11.svg" alt="HR Logo" className="logo" />
          <span className="logo-text">HR</span>
        </Link>
      </div>
      
      <nav className="nav-menu">
        <Link to="/" className={`nav-btn ${isActive('/')}`}>
          Главная
        </Link>
        <Link to="/market" className={`nav-btn ${isActive('/market')}`}>
          Магазин
        </Link>
        <a href="mailto:lisovskijartem76@gmail.com" className="nav-btn">
          Помощь
        </a>
        <Link to="/profile" className={`nav-btn ${isActive('/profile')}`}>
          Личный кабинет
        </Link>
      </nav>
      
      {variant === 'default' && (
        <div className="cart-container">
          <div className="cart-count">{cartCount}</div>
          <button className="cart-btn">
            <i className="fas fa-shopping-cart"></i>
          </button>
          <div className="user-balance">
            <i className="fas fa-star"></i>
            <span>9999</span>
          </div>
        </div>
      )}
      
      {variant === 'profile' && (
        <div className="profile-container">
          <div className="notifications">
            <i className="fas fa-bell"></i>
            <span className="notification-count">3</span>
          </div>
          <button className="profile-btn">
            <div className="profile-avatar">AC</div>
            <span className="profile-name">Алексей</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;