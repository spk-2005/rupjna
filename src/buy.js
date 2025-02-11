import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './buy.css';

export default function Buy() {
  const storedName = sessionStorage.getItem('usname');

  return (
    <>
      <header className="navbar">
        <div className="logo">
          <h2>AgriShop</h2>
        </div>
        <div className="search-bar">
          <input type="search" placeholder="Search for products..." />
        </div>
        <div className="user-info">
          <span>Welcome, {storedName || 'Guest'}</span>
          <ion-icon name="notifications-outline"></ion-icon>
          <ion-icon name="cart-outline"></ion-icon>
        </div>
      </header>

      <section className="features">
        <div className="feature">
          <p>✔ Easy Returns</p>
        </div>
        <div className="feature">
          <p>✔ Cash On Delivery</p>
        </div>
        <div className="feature">
          <p>✔ Lowest Price Guarantee</p>
        </div>
      </section>

      <section className="categories">
        <h3>Shop by Category</h3>
        <ul>
          <li>
            <Link to="/buyying/Seeds">🌱 Seeds</Link>
          </li>
          <li>
            <Link to="/buyying/Fertilizers">🧪 Fertilizers</Link>
          </li>
          <li>
            <Link to="/buyying/Pesticides">🐜 Pesticides</Link>
          </li>
          <li>
            <Link to="/buyying/Herbicides">🌿 Herbicides</Link>
          </li>
          <li>
            <Link to="/buyying/OrganicFeed">🍃 Organic Feed</Link>
          </li>
          <li>
            <Link to="/buyying/Tools">🛠 Tools</Link>
          </li>
        </ul>
      </section>
    </>
  );
}
