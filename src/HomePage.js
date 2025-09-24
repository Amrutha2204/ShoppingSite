import React, { useState, useContext } from 'react';
import './HomePage.css';
import { Link, useNavigate } from 'react-router-dom';
import FlashSaleTimer from './FlashSaleTimer';
import { CartContext } from './context/CartContext';
import Footer from './Footer';
import Slideshow from './Slideshow'; 

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleSearch = () => {
  if (searchTerm.trim() !== "") {
    // Redirect to a search results page or filter products
    navigate(`/search/${searchTerm}`);
  }
};


  const products = [
    { id: 1, name: 'Bottle Art', price: 399, image: 'bottleart.jpeg' },
    { id: 2, name: 'Frames', price: 199, image: 'paintings.jpeg' },
    { id: 3, name: 'Paper Cuttings', price: 499, image: 'pcutting.jpeg' }
  ];

  const flashSaleItems = [
    { id: 101, name: 'Handmade Diary', price: 299, originalPrice: 499 },
    { id: 102, name: 'Custom Keychains', price: 99, originalPrice: 199 }
  ];

  return (
    <div className="home-container">
      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">MyShop</h2>
        <div className="hamburger" onClick={toggleMenu}>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
        <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <li><Link to="/home">Home</Link></li>
          <li className="dropdown">
            <button className="dropbtn">Products ▼</button>
            <div className="dropdown-content">
              <Link to="/products/paintings">Paintings</Link>
              <Link to="/products/bottle-art">Bottle Art</Link>
              <Link to="/products/paper-cutting">Paper Cutting</Link>
            </div>
          </li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
        {/* Search bar */}
  <div className="nav-search">
    <input
      type="text"
      placeholder="Search products..."
      onChange={(e) => setSearchTerm(e.target.value)}
      value={searchTerm}
    />
    <button onClick={handleSearch}>Search</button>
  </div>

      </nav>
      < Slideshow/>
      {/* Header */}
      <header className="home-header">
        <h1>Welcome to MyShop!</h1>
        <p>Your one-stop destination for amazing products.</p>
      </header>

      {/* Featured Products */}
      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <img src={`/images/${p.image}`} alt={p.name} />
              <h3>{p.name}</h3>
              <p>Rs. {p.price}</p>
              <button
                onClick={() => {
                  addToCart(p);
                  navigate('/cart');
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="flash-sale">
        <h2>Flash Sale - Limited Time Offer!</h2>
        <FlashSaleTimer targetDate={new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)} />
        <div className="flash-products">
          {flashSaleItems.map((item) => (
            <div className="flash-product" key={item.id}>
              <h3>{item.name}</h3>
              <p>
                <span className="old-price">Rs. {item.originalPrice}</span>{' '}
                <span className="new-price">Rs. {item.price}</span>
              </p>
              <button
                onClick={() => {
                  addToCart(item);
                  navigate('/cart');
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default HomePage;
