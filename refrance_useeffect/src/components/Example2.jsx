import React, { useEffect, useState } from "react";

export default function Example2() {
  const [count, setCount] = useState(0);
  // const [isActive, setisActive] = useState(true);


  function handleClick() {
    setCount(count + 1);
  }
  
  // function handleChange() {
  //   setCount((active) => !active);
  // }


 useEffect(() => {
   console.log("Butten is Click..!");

 }, [count])
  

  

  return (
    <>
      {" "}
      <h2>This is Example of useEffect Hook</h2>
      <h2>Count : {count}</h2>
      {/* <h2>ACTIVE USER : {count ? "Prasent" : "Absent"}</h2> */}

      <button onClick={handleClick}>Increment</button>
      {/* <button onClick={handleChange}>Change is user</button> */}

    </>
  );
}
