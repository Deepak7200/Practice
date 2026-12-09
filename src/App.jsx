import { useState } from "react";

const AddItem = () => {
  const[items, setItems] = useState("");
  const[list, setList] = useState([]);

  const addItem = () => {
    if(items.trim()==="") return;
    setList([...list, {text:items, completed:false}]);
    setItems("");
  }

  const handleDelete = (index) =>{
    setList(list.filter((_,i) => i!==index));
  }

  const handleComplete = (selectedIndex) => {
    setList((prevList) =>
      prevList.map((item, index) => {
        if (index === selectedIndex) {
          return{
            item.completed = !item.completed;
          }
        }

        return item;
      })
    );
  };

  return (
    <>
      <input type="text" value={items} placeholder="Add items..." onChange={(e) => setItems(e.target.value)} />
      <button onClick={addItem}>+Add</button>
      <ul>
        {list.map((item,index) => (
          <div key={index} className="flex gap-12">
            <input type="checkbox" checked={item.completed} onClick={() => handleComplete(index)}/>
            <li className={item.completed ? "line-through text-gray-400" : ""}>{item.text}</li>
            <button onClick={() => handleDelete(index)} className="cursor-pointer text-red-500">
              Delete
            </button>
          </div>
        ))}
      </ul>
    </>

  )
}

export default AddItem;