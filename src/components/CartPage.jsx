import React, { useEffect, useState } from "react";
import "../styles/cart.css";

const CartPage = ({ setPage }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  return (
    <div>
      <h1>Your Cart</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Cost</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item, i) => (
            <tr key={i}>
              <td>{item.name}</td>
              <td>{item.cost}</td>
              <td>{item.quantity}</td>
              <td>₹{item.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => setPage("products")}>Back</button>
    </div>
  );
};

export default CartPage;
