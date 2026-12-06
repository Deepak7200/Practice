import { useState } from "react";

const PasswordToggle = () => {
  const[visible,setVisible] = useState(true);

  return (
    <>
      <input className="bg-amber-700" type ={ visible ? "password" : "text" }/>

      <button onClick={() => setVisible(!visible)}>{visible?"Show":"Hide"}</button>
    </>

  )
}

export default PasswordToggle