import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import Login from "./Login";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import ProductDetails from './ProductDetails';
import CartPage from './CartPage';
import Register from "./Register";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
