import React from 'react'

export default function Example1() {

  
  function handleClick(e) {
    alert(`This is Alert oooo..! ${e}` )
  }

  function handleChange(e) {
   console.log(e.target.value);
   
  }


  function handleKey(e) {
    console.log("Click the Key: ", e.key); 
  }


  return (
    <div>
      <input type="text" value={"Kunal"} onChange={handleChange} />


      <button onKeyDown={handleKey}>Key BTN</button>
      
      <button onClick={() => handleClick("Mayur")}> Click Me</button>
    </div>
  )
}
