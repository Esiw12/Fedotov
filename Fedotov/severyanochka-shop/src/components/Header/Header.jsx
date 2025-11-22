import React from 'react';
import logoImg from './logo_header.jpg';
import bannerImg from './ban.jpg';
import './header.css';

export default function Header({ user, onLogout, cartCount, onCartClick, onProfileClick, onLogoClick, searchQuery, onSearchChange }) {
  return (
    <header className="header">
      <div className="header__top">
        <img src={bannerImg} alt="Баннер" className="header__top-banner" />
      </div>
      <div className="header__main">
        <div className="header__logo" onClick={onLogoClick} style={{ cursor: 'pointer' }}>
          <img src={logoImg} alt="Северяночка" className="header__logo-img" />
          <span className="header__title">Северяночка</span>
        </div>
        
        <input 
          type="text" 
          placeholder="Найти товар" 
          className="header__search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        
        <div className="header__actions">
          <button className="header__btn" onClick={onCartClick}>
            🛒 {cartCount}
          </button>
          <button className="header__btn" onClick={onProfileClick}>
            👤 {user.name}
          </button>
          <button className="header__btn header__btn--logout" onClick={onLogout}>
            Выход
          </button>
        </div>
      </div>
    </header>
  );
}
