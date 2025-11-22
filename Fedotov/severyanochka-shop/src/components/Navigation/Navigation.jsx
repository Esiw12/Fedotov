import React from 'react';
import { CATEGORIES } from '../../constants/categories';
import './navigation.css';

export default function Navigation({ setCurrentPage }) {
  return (
    <nav className="navigation">
      <div className="navigation__container">
        {CATEGORIES.map(cat => (
          <button key={cat} className="navigation__item">
            {cat}
          </button>
        ))}
      </div>
    </nav>
  );
}