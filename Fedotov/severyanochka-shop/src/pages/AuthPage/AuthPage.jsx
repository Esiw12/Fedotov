import React, { useState } from 'react';
import { validateEmail, validatePassword } from '../../utils/validation';
import { saveUser, getUserByEmail } from '../../utils/storage';
import './auth-page.css';

export default function AuthPage({ setCurrentUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    address: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateEmail(formData.email)) {
      setError('Некорректный email');
      return;
    }
    if (!validatePassword(formData.password)) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    if (isLogin) {
      const user = getUserByEmail(formData.email);
      if (!user || user.password !== formData.password) {
        setError('Неправильные учетные данные');
        return;
      }
      localStorage.setItem('currentUser', JSON.stringify({
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        address: user.address,
        bonusBalance: user.bonusBalance
      }));
      setCurrentUser(user);
    } else {
      if (getUserByEmail(formData.email)) {
        setError('Пользователь с таким email уже существует');
        return;
      }
      const newUser = {
        id: Date.now(),
        email: formData.email,
        password: formData.password,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        bonusBalance: 1000,
        createdAt: new Date()
      };
      saveUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify({
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        phone: newUser.phone,
        address: newUser.address,
        bonusBalance: newUser.bonusBalance
      }));
      setCurrentUser(newUser);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__container">
        <div className="auth-page__header">
          <h1 className="auth-page__title">🥰 Северяночка</h1>
          <p className="auth-page__subtitle">Интернет-магазин продуктов</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <h2 className="auth-form__title">{isLogin ? 'Вход' : 'Регистрация'}</h2>

          <div className="auth-form__group">
            <label className="auth-form__label">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="auth-form__input"
              required
            />
          </div>

          <div className="auth-form__group">
            <label className="auth-form__label">Пароль</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Минимум 6 символов"
              className="auth-form__input"
              required
            />
          </div>

          {!isLogin && (
            <>
              <div className="auth-form__group">
                <label className="auth-form__label">Имя</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ваше имя"
                  className="auth-form__input"
                  required
                />
              </div>

              <div className="auth-form__group">
                <label className="auth-form__label">Телефон</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 900 000-00-00"
                  className="auth-form__input"
                  required
                />
              </div>

              <div className="auth-form__group">
                <label className="auth-form__label">Адрес доставки</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Город, улица, дом"
                  className="auth-form__input"
                  required
                />
              </div>
            </>
          )}

          {error && <p className="auth-form__error">{error}</p>}

          <button type="submit" className="auth-form__submit">
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p className="auth-page__toggle">
          {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="auth-page__link"
          >
            {isLogin ? 'Регистрация' : 'Вход'}
          </button>
        </p>
      </div>
    </div>
  );
}