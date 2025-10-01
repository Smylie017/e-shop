// Cart.js
import React from "react";
import { useSelector } from "react-redux";
import "./Cart.css";

export default function Cart() {
  const cartItems = useSelector((state) => state.cartData);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  return (
    <div className="cart-container">
      {/* Left side: Cart Items */}
      <div className="cart-items">
        <h2>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h4>{item.name}</h4>
                <p>
                  {item.category} • {item.brand}
                </p>
                <p>Color: {item.color}</p>
                <p>Price: ₹{item.price.toLocaleString()}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right side: Order Summary */}
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-line">
          <span>Subtotal:</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="summary-line">
          <span>Tax (18%):</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        <div className="summary-line total">
          <span>Total:</span>
          <span>
            ₹{total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}
