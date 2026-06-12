import React from "react";
import { useCounter } from "../hooks/useCounter";

function Example2() {
  const { count, handleIncrement, handleDecrement, handleMulti} = useCounter(5, 4, 6);

  return (
    <div>
      <h2>This is Example 2 component</h2>
      <h2>Count : {count}</h2>

      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleMulti}>Multiplay by 6</button>

    </div>
  );
}

export default Example2;
