import React, { useState } from 'react'

function Example2() {
  const [count, setCount] = useState(0);


  function handleClick() {
  setCount(count + 1)
  }

  return (
   <>

   <h2>This is {count}</h2>

   <button onClick={handleClick}>Increment</button>
   <button onClick={() => setCount(count - 1)}>Decrement</button>


   </>
  )
}

export default Example2