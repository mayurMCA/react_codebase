import { useState } from "react";

export function useCounter(initialCount, step, multi) {
  const [count, setcount] = useState(initialCount);

  function handleIncrement() {
    setcount(count + step);
  }

  function handleDecrement() {
    setcount(count - initialCount);
  }
   function handleMulti() {
    setcount(count * multi);
  }

return {count, handleIncrement, handleDecrement, handleMulti}

}


