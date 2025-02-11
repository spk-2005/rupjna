import React from 'react';
import { useParams } from 'react-router-dom';

import './buyying.css';
export default function Buyying() {
  const { category } = useParams(); // Get the category from the URL
  let products = [];

  switch (category) {
    case 'Seeds':
      products = [
        { name: 'Tomato Seeds', price: '₹200' },
        { name: 'Carrot Seeds', price: '₹150' },
      ];
      break;
    case 'Fertilizers':
      products = [
        { name: 'Organic Fertilizer', price: '₹500' },
        { name: 'Chemical Fertilizer', price: '₹800' },
      ];
      break;
    case 'Pesticides':
      products = [
        { name: 'Insecticide', price: '₹300' },
        { name: 'Fungicide', price: '₹400' },
      ];
      break;
    case 'Herbicides':
      products = [
        { name: 'Weed Killer', price: '₹600' },
        { name: 'Grass Killer', price: '₹700' },
      ];
      break;
    case 'OrganicFeed':
      products = [
        { name: 'Organic Chicken Feed', price: '₹400' },
        { name: 'Organic Cow Feed', price: '₹500' },
      ];
      break;
    case 'Tools':
      products = [
        { name: 'Shovel', price: '₹250' },
        { name: 'Hoe', price: '₹350' },
      ];
      break;
    default:
      products = [];
  }

  return (
    <div className='buyying-section'>
      <h3>Products in {category} Category</h3>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - <strong>{product.price}</strong>
            <button onClick={() => alert(`Purchased ${product.name}`)}>Buy Now</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
