import React from "react";

export default function OrderCard({name, price, quantity, onDecrease, onIncrease}) {
  return (
    <div className="order">
      <div>
        <h4>{name}</h4>
        <small>${price}</small>
      </div>

      <div className="order-quantity">
        <button onClick={onDecrease} disabled={quantity === 0} className="order-button">-</button>
        <h4>{quantity}</h4>
        <button onClick={onIncrease} className="order-button">+</button>
      </div>
    </div>
  );
}
