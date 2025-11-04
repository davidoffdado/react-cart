import React from "react";
import "../styles/Cart.css";

function CartItem({ item, updateQuantity }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div className="details">
        <h4>{item.title}</h4>
        <p>${item.price}</p>
        <div className="quantity">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
