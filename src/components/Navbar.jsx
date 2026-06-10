import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">

      <h1 className="logo">
        Foodie 🍔
      </h1>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/restaurants">Restaurants</Link>

        <Link to="/offers">Offers</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/login">Login</Link>

        <Link to="/contact">Contact</Link>

      </div>

    </div>
  );
}

export default Navbar;