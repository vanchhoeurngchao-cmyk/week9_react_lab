import { useState } from "react";

export default function StuffForm({addItem}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  function addName(e){
    setName(e.target.value);
  }

  function addPrice(e){
    setPrice(Number(e.target.value));
  }

  function submit(e){
    e.preventDefault();
    addItem({name: name, price: price});
    setName("");
    setPrice(0);
  }

  return (
    <form className="stuff-form">
      <p>Stuff name</p>
      <input type="search" value={name} onChange={addName} placeholder="Banana" />

      <p>Stuff price</p>
      <input type="search"value={price} onChange={addPrice} placeholder="15" />

      <button onClick={submit}>Add Stuff</button>
    </form>
  );
}
