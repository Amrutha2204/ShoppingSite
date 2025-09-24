import React, { useContext } from 'react';
import { CartContext } from './context/CartContext';
import './CartPage.css'; // Create styling file if needed

function CartPage() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index} className="cart-item">
              <img src={`/images/${item.image}`} alt={item.name} width="80" />
              <div>
                <h4>{item.name}</h4>
                <p>Rs. {item.price}</p>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CartPage;
