import React from "react";

function FoodCard({
  image,
  name,
  rating,
  price,
  addToCart
}) {

  const handleCart = () => {

    const item = {
      image,
      name,
      rating,
      price
    };

    addToCart(item);

    alert(name + " Added To Cart ✅");
  };

  return (
    <div className="food-card">

      <img src={image} alt="" />

      <div className="food-content">

        <h2>{name}</h2>

        <p>⭐ {rating}</p>

        <h3>₹ {price}</h3>

        <button onClick={handleCart}>
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default FoodCard;