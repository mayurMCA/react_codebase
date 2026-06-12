import React, { useState } from "react";
import { useCounter } from "../hooks/useCounter";

function Example1() {
  const { count, handleIncrement, handleDecrement , handleMulti} = useCounter(2, 2, 4);

  return (
    <div>
      <h2>This is Example 1 component</h2>
      <h2>Count : {count}</h2>

      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
       <button onClick={handleMulti}>Multiplay by 4</button>
    </div>
  );
}

export default Example1;
