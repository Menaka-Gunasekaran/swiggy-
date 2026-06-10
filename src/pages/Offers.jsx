import React from "react";
import Navbar from "../components/Navbar";

function Offers() {
  return (
    <div>

      <Navbar />

      <div className="page-banner">

        <h1>Special Offers 🔥</h1>

        <p>Best deals for today</p>

      </div>

      <div className="offers-container">

        <div className="offer-card">
          <h2>50% OFF 🎉</h2>
          <p>On First Order</p>
        </div>

        <div className="offer-card">
          <h2>Buy 1 Get 1 🍕</h2>
          <p>Special Pizza Offer</p>
        </div>

        <div className="offer-card">
          <h2>Free Delivery 🚚</h2>
          <p>Above ₹199</p>
        </div>

      </div>

    </div>
  );
}

export default Offers;