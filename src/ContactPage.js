import React from "react";
import "./ContactPage.css";

function ContactPage() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>We would love to hear from you! Reach out to us anytime.</p>

      <div className="contact-info">
        <div className="contact-item">
          <h3>Email</h3>
          <a href="tejaswini.palakala@gmail.com">tejaswini.palaka@gmail.com</a>
        </div>
        <div className="contact-item">
          <h3>Phone</h3>
          <a href="tel:+91 8121661100">+91 8121661100</a>
        </div>
        <div className="contact-item">
          <h3>Instagram</h3>
          <a
            href="https://www.instagram.com/myshop"
            target="_blank"
            rel="noopener noreferrer"
          >
            customisedgifts
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
