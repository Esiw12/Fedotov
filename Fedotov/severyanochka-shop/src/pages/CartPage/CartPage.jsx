import React from 'react';
import { saveOrder } from '../../utils/storage';
import './cart-page.css';

export default function CartPage({ cart, setCart, currentUser, setCurrentUser }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const bonusEarned = Math.floor(total * 0.01); 

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const order = {
      id: Date.now(),
      userId: currentUser.id,
      items: cart,
      total,
      bonusEarned,
      status: 'Новый',
      date: new Date()
    };
    
    saveOrder(order);

    const updatedUser = {
      ...currentUser,
      bonusBalance: currentUser.bonusBalance + bonusEarned
    };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    
    setCart([]);
    localStorage.removeItem('cart');
    alert(`Заказ успешно оформлен! 🎉\nВы получили ${bonusEarned} бонусных баллов`);
  };

  return (
    <div className="cart-page">
      <h1 className="cart-page__title">Корзина</h1>
      
       
      <div className="cart-page__bonus-card">
        <div className="bonus-card">
          <div className="bonus-card__header">
            <span>🎟️</span>
            <h3>Бонусная карта</h3>
          </div>
          <p className="bonus-card__balance">
            Текущий баланс: <strong>{currentUser.bonusBalance}</strong> ₽
          </p>
          <p className="bonus-card__info">
            {total > 0 && `Вы получите: +${bonusEarned} ₽`}
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <p className="cart-page__empty">Корзина пуста</p>
      ) : (
        <>
          <div className="cart-page__list">
            {cart.map((item, idx) => (
              <div key={idx} className="cart-page__item">
                <span className="cart-page__item-name">{item.name}</span>
                <span className="cart-page__item-price">{item.price} ₽</span>
              </div>
            ))}
          </div>
          <div className="cart-page__total">Итого: <strong>{total.toFixed(2)} ₽</strong></div>
          <button className="cart-page__checkout" onClick={handleCheckout}>
            Оформить заказ
          </button>
        </>
      )}
    </div>
  );
}