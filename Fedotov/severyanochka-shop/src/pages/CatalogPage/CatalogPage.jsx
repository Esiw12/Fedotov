import React from 'react';
import { PRODUCTS } from '../../constants/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import './catalog-page.css';

export default function CatalogPage({ cart, setCart, searchQuery }) {
  const handleAddToCart = (product) => {
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="catalog-page">
      <h1 className="catalog-page__title">
        {searchQuery ? `Результаты поиска: "${searchQuery}"` : 'Каталог товаров'}
      </h1>
      {filteredProducts.length === 0 ? (
        <p className="catalog-page__empty">Товары не найдены</p>
      ) : (
        <div className="catalog-page__grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}