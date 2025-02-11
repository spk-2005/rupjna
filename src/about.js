import React from 'react';
import './about.css';

export default function About() {
  return (
    <section id='main-about-section'>
    <div id='about-section' style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>About Us</h1>

      <p style={{ lineHeight: '1.6', color: '#34495e', fontSize: '18px' }}>
        Welcome to our platform that connects farmers and consumers for a more sustainable and transparent agricultural ecosystem. We are dedicated to providing a seamless connection where farmers can access real-time prices for their produce and consumers can purchase fresh, organic products directly from trusted sources.
      </p>

      <h2 style={{ color: '#16a085' }}>Our Vision</h2>
      <p style={{ lineHeight: '1.6', color: '#34495e', fontSize: '18px' }}>
        Our vision is to revolutionize the agricultural market by bridging the gap between farmers and consumers. Through technology and innovation, we aim to create a platform that fosters sustainability, empowers farmers, and provides consumers with access to fresh, organic produce while ensuring fair pricing for all.
      </p>

      <h2 style={{ color: '#16a085' }}>Key Features</h2>
      <ul style={{ lineHeight: '1.8', color: '#34495e', fontSize: '18px' }}>
        <li>Real-Time Pricing: Farmers and consumers can access up-to-date pricing to ensure fair transactions.</li>
        <li>Direct Connection Between Farmers and Consumers: Eliminate intermediaries for a more transparent exchange of goods.</li>
        <li>Sustainable Practices: We recycle agricultural waste into organic pesticides, reducing environmental impact.</li>
        <li>Fresh Organic Produce: Access to high-quality, organic produce directly from farmers.</li>
        <li>Empowering Farmers: Providing tools and resources to help farmers grow their businesses and increase their income.</li>
      </ul>

      <h2 style={{ color: '#16a085' }}>Why Choose Us?</h2>
      <p style={{ lineHeight: '1.6', color: '#34495e', fontSize: '18px' }}>
        Our platform is dedicated to creating a win-win situation for both farmers and consumers. By connecting farmers with real-time pricing information and offering consumers a direct path to fresh, organic produce, we are making the agricultural market more sustainable and efficient. Plus, by converting waste into organic pesticides, we are contributing to a healthier environment.
      </p>

      <h2 style={{ color: '#16a085' }}>Join Us Today!</h2>
      <p style={{ lineHeight: '1.6', color: '#34495e', fontSize: '18px' }}>
        Be part of a sustainable and transparent agricultural movement. Join us in connecting farmers and consumers while supporting eco-friendly practices and fair pricing. Together, we can make a positive impact on both the environment and the economy.
      </p>
    </div></section>
  );
}
