import React from "react";
import Navbar from "../components/Navbar";

function Contact() {
  return (
    <div>

      <Navbar />

      <div className="page-banner">

        <h1>Contact Us 📞</h1>

      </div>

      <div className="contact-container">

        <div className="contact-box">
          <h2>Email 📧</h2>
          <p>foodie@gmail.com</p>
        </div>

        <div className="contact-box">
          <h2>Phone ☎️</h2>
          <p>+91 9876543210</p>
        </div>

        <div className="contact-box">
          <h2>Location 📍</h2>
          <p>Coimbatore</p>
        </div>

      </div>

    </div>
  );
}

export default Contact;