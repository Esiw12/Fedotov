import React from 'react';
import './product-card.css';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-card__image">
        {product.image}
      </div>
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__category">{product.category}</p>
      <div className="product-card__rating">⭐ {product.rating}</div>
      <div className="product-card__footer">
        <span className="product-card__price">{product.price} ₽</span>
        <button className="product-card__btn" onClick={() => onAddToCart(product)}>
          В корзину
        </button>
      </div>
    </div>
  );
}
