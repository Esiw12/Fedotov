import React from 'react';
import { getOrders } from '../../utils/storage';
import './profile-page.css';

export default function ProfilePage({ currentUser }) {
  const orders = getOrders(currentUser.id);
  const totalBonusEarned = orders.reduce((sum, order) => sum + (order.bonusEarned || 0), 0);

  return (
    <div className="profile-page">
      <h1 className="profile-page__title">Мой профиль</h1>
      
      <div className="profile-page__card">
        <h2 className="profile-page__section-title">Данные</h2>
        <p className="profile-page__info">
          <strong>Имя:</strong> {currentUser.name}
        </p>
        <p className="profile-page__info">
          <strong>Email:</strong> {currentUser.email}
        </p>
        <p className="profile-page__info">
          <strong>Телефон:</strong> {currentUser.phone}
        </p>
        <p className="profile-page__info">
          <strong>Адрес:</strong> {currentUser.address}
        </p>
      </div>

      <div className="profile-page__card">
        <h2 className="profile-page__section-title">🎟️ Бонусная карта</h2>
        <p className="profile-page__bonus-balance">
          Текущий баланс: <strong>{currentUser.bonusBalance}</strong> ₽
        </p>
        <p className="profile-page__bonus-info">
          Всего заработано: {totalBonusEarned} ₽
        </p>
      </div>

      <div className="profile-page__card">
        <h2 className="profile-page__section-title">История заказов</h2>
        {orders.length === 0 ? (
          <p className="profile-page__empty">Нет заказов</p>
        ) : (
          <div className="profile-page__orders">
            {orders.map(order => (
              <div key={order.id} className="profile-page__order">
                <div className="profile-page__order-header">
                  <p><strong>Заказ #{order.id}</strong></p>
                  <p className="profile-page__order-status">{order.status}</p>
                </div>
                <p className="profile-page__order-total">Сумма: {order.total.toFixed(2)} ₽</p>
                {order.bonusEarned && (
                  <p className="profile-page__order-bonus">
                    Бонусы: +{order.bonusEarned} ₽
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}