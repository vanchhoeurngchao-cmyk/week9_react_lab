import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  function increase(index){
    const newOrders = [...orders];
    newOrders[index].quantity += 1;
    setOrders(newOrders);
  }

  function decrease(index){
    const newOrders = [...orders];
    newOrders[index].quantity -= 1;
    setOrders(newOrders);
  }

  function totalPrice(){
    let total = 0;
    for(let i=0; i<orders.length; i++){
      total += orders[i].price * orders[i].quantity;
    }

    return total;
  }

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, i) => (
          <OrderCard key={i} 
            name={order.name}
            price={order.price}
            quantity={order.quantity}
            onDecrease={() => decrease(i)}
            onIncrease={() => increase(i)}/>
        ))}
      </div>

      <CheckoutButton total={totalPrice()} />
    </>
  );
}
