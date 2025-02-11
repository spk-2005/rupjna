import React from 'react';
import './sell.css';

export default function Sell() {
  const categories = [
    { name: '🌱 Seeds', price: '₹200 - ₹500' },
    { name: '🧪 Fertilizers', price: '₹300 - ₹1200' },
    { name: '🐜 Pesticides', price: '₹150 - ₹800' },
    { name: '🌿 Herbicides', price: '₹200 - ₹900' },
    { name: '🍃 Organic Feed', price: '₹400 - ₹1000' },
    { name: '🛠 Tools', price: '₹100 - ₹500' },
  ];

  return (
    <div>
      <header className="navbar">
        <div className="logo">
          <h2>AgriShop - Sell</h2>
        </div>
        <div className="search-bar">
          <input type="search" placeholder="Search for products..." />
        </div>
      </header>

      <section className="categories">
        <h3>Sell by Category</h3>
        <ul>
          {categories.map((category, index) => (
            <li key={index}>
              <span>{category.name}</span> - <strong>{category.price}</strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
