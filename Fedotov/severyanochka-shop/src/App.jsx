import React, { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage/AuthPage';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import CartPage from './pages/CartPage/CartPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import './styles/app.css';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('currentUser');
    if (saved) setCurrentUser(JSON.parse(saved));
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setCurrentPage('catalog');
  };

  const handleLogoClick = () => {
    setCurrentPage('catalog');
    setSearchQuery('');
  };

  if (!currentUser) {
    return <AuthPage setCurrentUser={setCurrentUser} />;
  }

  return (
    <div className="app">
      <Header 
        user={currentUser} 
        onLogout={handleLogout}
        cartCount={cart.length}
        onCartClick={() => setCurrentPage('cart')}
        onProfileClick={() => setCurrentPage('profile')}
        onLogoClick={handleLogoClick}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <Navigation setCurrentPage={setCurrentPage} />
      
      <main className="app__main">
        {currentPage === 'catalog' && (
          <CatalogPage cart={cart} setCart={setCart} searchQuery={searchQuery} />
        )}
        {currentPage === 'cart' && (
          <CartPage cart={cart} setCart={setCart} currentUser={currentUser} setCurrentUser={setCurrentUser} />
        )}
        {currentPage === 'profile' && (
          <ProfilePage currentUser={currentUser} />
        )}
      </main>
    </div>
  );
}