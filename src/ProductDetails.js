// src/ProductDetails.js
import React from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams(); // Get product ID from URL

  // For now, mock data (later we'll fetch from backend)
  const products = [
    { id: 1, name: 'Bottle Art', price: 399, description: 'Beautiful handmade bottle art', image: '/images/bottleart.jpeg' },
    { id: 2, name: 'Frames', price: 199, description: 'Elegant photo frames', image: '/images/paintings.jpeg' },
    { id: 3, name: 'Paper Cuttings', price: 499, description: 'Creative paper cutting artwork', image: '/images/pcutting.jpeg' }
  ];

  const product = products.find(p => p.id === parseInt(id));

  return product ? (
    <div className="product-details">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} style={{ width: '300px' }} />
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p>{product.description}</p>
    </div>
  ) : (
    <p>Product not found</p>
  );
}

export default ProductDetails;
