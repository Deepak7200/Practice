import { useState } from "react";

const AddItem = () => {
  const[input,setInput] = useState("");
  const[items,setItems] = useState([]);

  const addItem = () => {
    if(input.trim()==='') return;
    setItems([...items,input]);
    setInput('');
  }
  

  return (
    <>
      <div className="text-gray-300 text-2xl m-2">My Shopping List</div>
      <input type="text" value={input} placeholder="Enter an item..." onChange={(e) => setInput(e.target.value)} />
      <button className="bg-blue-400 m-2 p-1" onClick={addItem}>+Add</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
    </ul>
      
    </>

  )
}

export default AddItem;