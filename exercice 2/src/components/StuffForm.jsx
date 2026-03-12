import { useState } from "react";

export default function StuffForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  function addName(e){
    setName(e.target.value);
  }

  function addPrice(e){
    setPrice(Number(e.target.value));
  }

  return (
    <form className="stuff-form">
      <p>Stuff name</p>
      <input type="search" onChange={addName} placeholder="Banana" />

      <p>Stuff price</p>
      <input type="search" onChange={addPrice} placeholder="15" />

      <button onClick={(e) => e.preventDefault()}>Add Stuff</button>
    </form>
  );
}
