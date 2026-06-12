import React, { useRef, useState } from "react";

export default function UseRefranceComp() {
  // const [count, setCount] = useState(0);

  const refCount = useRef(0);

  console.log(refCount);

  function handleClick() {
    refCount.current++;
    console.log(refCount.current);
  }

  // function handleClick() {
  //   setCount(count + 1)
  // }

  // console.log("Butten Is Clicked...!");

  return (
    <>
      {/* <h2>Count : {count}</h2> */}
      <h2>Count : {refCount.current}</h2>

      <button onClick={handleClick}>Increment</button>
    </>
  );
}
