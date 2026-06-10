import React from "react";
import Navbar from "../components/Navbar";

function Cart({ cart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const placeOrder = () => {

    alert(
      "🎉 Order Placed Successfully!\n\nYour Food Will Arrive Soon 🚚"
    );

  };

  return (
    <div>

      <Navbar />

      <div className="page-banner">

        <h1>Your Cart 🛒</h1>

        <p>
          Selected Food Items
        </p>

      </div>

      <div className="cart-container">

        {
          cart.length === 0 ? (

            <h1 className="empty-cart">
              Cart Is Empty 😢
            </h1>

          ) : (

            cart.map((item, index) => (

              <div
                className="cart-item"
                key={index}
              >

                <div className="cart-left">

                  <img
                    src={item.image}
                    alt=""
                  />

                  <div>

                    <h2>
                      {item.name}
                    </h2>

                    <p>
                      ⭐ {item.rating}
                    </p>

                  </div>

                </div>

                <h2>
                  ₹ {item.price}
                </h2>

              </div>

            ))

          )
        }

        {
          cart.length > 0 && (

            <div className="total-box">

              <h1>
                Total Bill : ₹ {total}
              </h1>

              <button
                onClick={placeOrder}
              >
                Place Order
              </button>

            </div>

          )
        }

      </div>

    </div>
  );
}

export default Cart;