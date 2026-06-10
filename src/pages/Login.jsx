import React from "react";
import Navbar from "../components/Navbar";

function Login() {
  return (
    <div>

      <Navbar />

      <div className="login-page">

        <div className="login-box">

          <h1>Login 🔐</h1>

          <input type="text" placeholder="Enter Email" />

          <input type="password" placeholder="Enter Password" />

          <button>Login</button>

        </div>

      </div>

    </div>
  );
}

export default Login;