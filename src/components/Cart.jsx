import React from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, total } = useCart();

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <span>x{item.qty}</span>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}