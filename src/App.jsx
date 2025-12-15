import React, { Fragment } from 'react';
import './App.css';

// Component ProductCard
const ProductCard = ({ name, price, isAvailable }) => {
  // Format harga ke format Rupiah
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <Fragment>
      <div className="product-card">
        <h3 className="product-name">{name}</h3>
        
        {isAvailable ? (
          <p className="product-price">
            {formatPrice(price)}
          </p>
        ) : (
          <p className="product-stock-out">
            Stok Habis
          </p>
        )}
        
        <div className={`product-badge ${
          isAvailable ? 'badge-available' : 'badge-unavailable'
        }`}>
          {isAvailable ? 'Tersedia' : 'Tidak Tersedia'}
        </div>
      </div>
    </Fragment>
  );
};

// Demo penggunaan dengan beberapa contoh produk
const App = () => {
  const products = [
    { name: 'Laptop Gaming', price: 15000000, isAvailable: true },
    { name: 'Mouse Wireless', price: 250000, isAvailable: false },
    { name: 'Keyboard Mechanical', price: 1500000, isAvailable: true },
    { name: 'Monitor 27 inch', price: 3500000, isAvailable: false }
  ];

  return (
    <div className="app-container">
      <h1 className="app-title">Daftar Produk</h1>
      <div className="products-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            isAvailable={product.isAvailable}
          />
        ))}
      </div>
    </div>
  );
};

export default App;