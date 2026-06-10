import React from "react";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

function Restaurants({ addToCart }) {

  const foods = [

    {
      name: "Chicken Pizza",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",
      rating: "4.8",
      price: 320
    },

    {
      name: "Ice Cream",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
      rating: "4.7",
      price: 150
    },

    {
      name: "Fried Chicken",
      image:
        "https://images.unsplash.com/photo-1562967914-608f82629710",
      rating: "4.9",
      price: 280
    }

  ];

  return (
    <div>

      <Navbar />

      <div className="page-banner">

        <h1>Restaurants 🍽️</h1>

      </div>

      <div className="food-container">

        {foods.map((item, index) => (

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

export default Restaurants;