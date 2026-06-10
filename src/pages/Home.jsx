import React, { useState } from "react";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

function Home({ addToCart }) {

  const [search, setSearch] = useState("");

  const foods = [

    {
      name: "Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      rating: "4.5",
      price: 120
    },

    {
      name: "Pizza",
      image:
        "https://images.unsplash.com/photo-1604382355076-af4b0eb60143",
      rating: "4.8",
      price: 250
    },

    {
      name: "French Fries",
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
      rating: "4.3",
      price: 99
    },

    {
      name: "Noodles",
      image:
        "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841",
      rating: "4.6",
      price: 180
    },

    {
      name: "Sandwich",
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
      rating: "4.4",
      price: 140
    },

    {
      name: "Cake",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      rating: "4.9",
      price: 220
    }

  ];

  const filteredFoods = foods.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <Navbar />

      {/* HERO */}

      <div className="hero">

        <div className="hero-content">

          <h1>Hungry? 🍔</h1>

          <p>Order your favorite food now</p>

          <div className="search-box">

            <input
              type="text"
              placeholder="Search food..."
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>

      </div>

      {/* FOODS */}

      <h1 className="section-title">
        Popular Foods 🔥
      </h1>

      <div className="food-container">

        {filteredFoods.map((item, index) => (

          <FoodCard
            key={index}
            image={item.image}
            name={item.name}
            rating={item.rating}
            price={item.price}
            addToCart={addToCart}
          />

        ))}

      </div>

    </div>
  );
}

export default Home;