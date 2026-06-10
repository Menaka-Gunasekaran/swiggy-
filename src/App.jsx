import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Offers from "./pages/Offers";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Contact from "./pages/Contact";

function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {

    setCart([...cart, item]);

  };

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Home addToCart={addToCart} />
          }
        />

        <Route
          path="/restaurants"
          element={
            <Restaurants addToCart={addToCart} />
          }
        />

        <Route
          path="/offers"
          element={<Offers />}
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;