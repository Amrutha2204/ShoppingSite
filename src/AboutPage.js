import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-container">
      <h2>About MyShop</h2>
      <p>
        Welcome to MyShop! We are passionate about bringing you the most creative and beautiful products. From handmade crafts to unique gifts, we have something for everyone.
      </p>

      <h3>Our Mission</h3>
      <p>
        To make online shopping a joyful experience by offering high-quality, thoughtfully designed products that spark happiness.
      </p>

      <h3>Our Story</h3>
      <p>
        Founded in 2025, MyShop started as a small side project and has grown into a thriving online store serving thousands of happy customers.
      </p>

      <h3>Meet the Team</h3>
      <ul>
        <li><strong>Tejaswini</strong> - Founder & Designer</li>
        <li><strong>Surender</strong> - Customer Experience Lead</li>
        <li><strong>Amrutha</strong> - Operations Manager</li>
      </ul>
    </div>
  );
}

export default AboutPage;
