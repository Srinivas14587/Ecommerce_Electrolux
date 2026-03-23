import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Store
      </Link>

      <div className="nav-right">
        <span className="cart">
          Cart ({cart.length})
        </span>
      </div>
    </nav>
  );
};

export default Navbar;