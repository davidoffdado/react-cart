import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {
  const { getCartCount } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h2>🛒 React Cart</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart ({getCartCount()})</Link>
      </div>
    </nav>
  );
}

export default Navbar;
